let alleBoller;

const grid = document.querySelector(".bon-grid");
const params = new URLSearchParams(window.location.search);
const soegeord = (params.get("search") || "").toLowerCase();
console.log(soegeord);

async function hentData() {
    const hent = await fetch("../data/bmo_data.json");
    alleBoller = await hent.json();
    const filtrering = alleBoller.filter(function (enBolle){
        return enBolle.navn.toLowerCase().includes(soegeord) || enBolle.by.toLowerCase().includes(soegeord) || enBolle.osteType.toLowerCase().includes(soegeord);
    });
    visBoller(filtrering);

}
function visBoller(liste){
    liste.forEach(function (enBolle){
        const nummer = String(alleBoller.indexOf(enBolle) + 1).padStart(3, "0");

        const kort = document.createElement("img");
        const kortLink = document.createElement("a");
        kortLink.href = enBolle.link;
        kortLink.target = "_blank";
        kort.src = "../img/bon/" + nummer + ".webp";
        kortLink.append(kort);
        const lag = document.createElement("span");
        lag.className = "lag";
        lag.textContent = "Åbn på Instagram ↗";
        kortLink.append(lag);
        grid.append(kortLink);
    });



}


hentData();
