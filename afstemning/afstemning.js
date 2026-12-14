// Vi tager fat i resultalt og afstemnings feltet i htmlen
const resultat1 = document.getElementById("resultat1");
const resultat2 = document.getElementById("resultat2");

// her henter vi de steder fra HTML, vi senere  kobler stemmeknapperne til
const sted1 = document.getElementById("sted1");
const sted2 = document.getElementById("sted2");

// her henter vi specafikt knapperne (vi buger query her s[ vi nemmere kan finde ind til dem senere)
const knap1 = sted1.querySelector("button");
const knap2 = sted2.querySelector("button");


// Her henter vi titlerne på de 2 steder
const overskrift1 = sted1.querySelector("h2");
const overskrift2 = sted2.querySelector("h2");

// Her henter
const afstemningContainer = document.querySelector(".afstemning-container");
const resultatContainer = document.querySelector(".afstemning-resultater");

// Her henter vi dataren fra vores backend. Vi har brugt AI til at hjælpe os med cookies delen af koden

fetch("http://localhost:3000/api/afstemning",{
    credentials: "include"
})
    .then(response => response.json())
    .then(data => {

        const pollId = data[0].id;
        overskrift1.textContent = data[0].sted1;
        knap1.addEventListener("click",function () {
            fetch("http://localhost:3000/api/stemmen",{
                // Her fra og ned har vi fået hjælp af AI
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    poll_id: pollId,
                    valg: data[0].sted1
                }),

            }).then(response => {
                    if (response.ok) {
                        alert("Tak for din stemme!");
                        window.location.reload();
                    } else {
                alert("Din stemme kunne ikke gemmes.");

            }
                })
        });
        overskrift2.textContent = data[0].sted2;
        knap2.addEventListener("click",function () {
            fetch("http://localhost:3000/api/stemmen",{
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    poll_id: pollId,
                    valg: data[0].sted2
                }),
            }).then(response => {
                        if (response.ok) {
                            alert("Tak for din stemme!");
                            window.location.reload();
                        } else {
                            alert("Din stemme kunne ikke gemmes.");
                        }
            })
            // Henter den nyeste afstemning fra backend, gemmer afstemningens ID og viser de to steder i HTML.

        });
        // HER KOMMER KODEN TIL AT V:RE
        fetch(`http://localhost:3000/api/harJegStemt/${pollId}`,
            {credentials: "include"})
            .then(response => response.json())
            .then(data => {
                if (data.harStemt===true){
                    fetch(`http://localhost:3000/api/resultater/${pollId}`)
                        .then(response => response.json())
                        .then(results => {
                            const stemmerSted1 = results.find(row => row.valg === overskrift1.textContent);
                            const stemmerSted2 = results.find(row => row.valg === overskrift2.textContent);

                            const antalSted1 = stemmerSted1 ? Number(stemmerSted1["COUNT(*)"]) : 0;
                            const antalSted2 = stemmerSted2 ? Number(stemmerSted2["COUNT(*)"]) : 0;

                            const samletAntal = antalSted1 + antalSted2;

                            const procent1 = samletAntal === 0 ? 0 : Math.round((antalSted1 / samletAntal) * 100);
                            const procent2 = samletAntal === 0 ? 0 : Math.round((antalSted2 / samletAntal) * 100);

                            resultat1.textContent = procent1;
                            resultat2.textContent = procent2;
                            document.getElementById("bar1").style.width = procent1 + "%";
                            document.getElementById("bar2").style.width = procent2 + "%";

                            resultatContainer.hidden = false;
                            afstemningContainer.hidden = true;
                        });
                } else {
                    resultatContainer.hidden = true;
                    afstemningContainer.hidden = false;
                }
            });

    });

