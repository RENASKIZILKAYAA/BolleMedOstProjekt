// Connecte til myql databasen, den som tæller votes.

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.error("MySQL connection failed:", err);
        return;
    }

    console.log("Connected to MySQL!");
});


// Her skal vi hente vores data fra backenden

app.get("/api/afstemning", (req, res) => {
    // nu laver jeg min forspøgelse till sql
    db.query("SELECT * FROM polls",(err, results) => {
        res.json(results);

    })

})

// Her skal vi have vores backend til at modtage vores stemmer fra frontend og sætte dem ind i SQL
app.post("/api/stemmen", (req, res) => {
    const { poll_id, valg, voter_id } = req.body;
    db.query(

        "INSERT INTO poll_votes (poll_id, valg, voter_id) " +
        "VALUES (?,?,?)", [poll_id,valg, voter_id],(err, result) => {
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
