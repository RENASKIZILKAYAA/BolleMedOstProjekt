// Connecte til myql databasen, den som tæller votes.

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const crypto = require("crypto");
const cookieParser = require("cookie-parser");

const app = express();

app.use(cors({
    origin: true,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Nu skal vi til at bygge den del hvor den person ikke kan stemme flere gange.
// Siden det her ikke er noget vi sådan rigtigt er blevet undervist i eller kender til
// Har vi undersøgt emnet og fået hjælp af AI til at opsætte denne del:

app.use((req, res, next) => {

    let voterId = req.cookies.voterId;

    if (!voterId) {
        voterId = crypto.randomUUID();

        res.cookie("voterId", voterId, {
            httpOnly: true,
            sameSite: "lax",
            secure: false,
            maxAge: 365 * 24 * 60 * 60 * 1000
        });
    }

    req.voterId = voterId;

    next();
});



const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.error(" connection Virker ikke", err);
        return;
    }

    console.log("Connected virker");
});


// Her skal vi hente vores data fra backenden

app.get("/api/afstemning", (req, res) => {
    // nu laver jeg min forspøgelse till sql
    db.query("SELECT * FROM polls ORDER BY id DESC LIMIT 1",(err, results) => {
        res.json(results);

    })

})

// For at kunne vise brugen hvor mange procent der har stemt på hvad skal vi først se om en bruger har stemt eller ej
// Derfor laver vi et get endpoint til voresback end

app.get("/api/harJegStemt/:afstemningsId", (req, res) => {

    const afstemningsId = req.params.afstemningsId;
    // Her opretter vi en variabel, der gemmer afstemningens ID fra url-parameteren.

    db.query("SELECT * FROM poll_votes WHERE poll_id = ? AND voter_id = ?", [afstemningsId, req.voterId],
        // Her kigger vi i vores database og ser om en række findes der inde.
        // Arrayt er nu lig med ? tegne og derfor vil browseren undersøge om disse nu findes i databasen.

        (err,results) => {
            const harStemt = results.length > 0;
            res.json({harStemt})
    }
    // Her der siger vi at brugren har stemt hvis resultates længde er støre end nul fordi hvis de har stemt
        // Har de fået tildelt et id, også spøger vi koden om at sende det tilbage i json

    )
});

// Nu skal vi hente de stemmer vi har fået, beregne dem og lave dem til en procentdel:

app.get("/api/resultater/:afstemningsId", (req, res) => {
    const afstemningsId = req.params.afstemningsId;
    db.query("SELECT valg, COUNT(*) FROM poll_votes WHERE poll_id = ?  GROUP BY valg", [afstemningsId],     (err, results) => {
        res.json(results);
    })
});

// Her skal vi have vores backend til at modtage vores stemmer fra frontend og sætte dem ind i SQL
app.post("/api/stemmen", (req, res) => {
    const { poll_id, valg} = req.body;
    db.query(

        "INSERT INTO poll_votes (poll_id, valg, voter_id) " +
        "VALUES (?,?,?)", [poll_id,valg, req.voterId],(err, result) => {
            if(err){
                console.log(err)
            } else{
                res.json({ message: "Stemmen er gemt" }
                );}

        });

});




const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
