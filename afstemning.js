
// Vi tager fat i resultalt og afstemnings feltet i htmlen
const resultat1 = document.getElementById("resultat1");
const resultat2 = document.getElementById("resultat2");
const antalStemmer = document.getElementById("antalStemmer");

// her henter vi de steder fra HTML, vi senere  kobler stemmeknapperne til
const sted1 = document.getElementById("sted1");
const sted2 = document.getElementById("sted2");

// her henter vi specafikt knapperne (vi buger query her s[ vi nemmere kan finde ind til dem senere)
const knap1 = sted1.querySelector("button");
const knap2 = sted2.querySelector("button");


// Her henter vi titlerne på de 2 steder
const overskrift1 = sted1.querySelector("h2");
const overskrift2 = sted2.querySelector("h2");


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
                        } else {
                            alert("Din stemme kunne ikke gemmes.");
                        }
            })
        });
// Henter den nyeste afstemning fra backend, gemmer afstemningens ID og viser de to steder i HTML.
    });






/*
// slet hele vejen ned:

let stemmer1 = Number(localStorage.getItem("stemmer1")) || 0;
let stemmer2 = Number(localStorage.getItem("stemmer2")) || 0;
// jeg laver functionen der opdatere stemmerne

function opdateResultater() {
// for at kende til procent delen af hver stemme boks skal vi kende til det samlede antal af stemmer
    const sumstemmer = stemmer1 + stemmer2

    let procent1;
    let procent2;

// hvis ingen har stemt skal procent også v;re 0

    if (sumstemmer === 0) {
        procent1 = 0;
        procent2 = 0;
    } else {
        procent1 = (stemmer1 / sumstemmer) * 100;
        procent2 = (stemmer2 / sumstemmer) * 100;

    }
    // Nu tager jeg fat i html elementet og siger at det der vi vil have vores resultalter op i
    resultat1.textContent = procent1;

    resultat2.textContent = procent2;

    antalStemmer.textContent = sumstemmer;
}

// Vi vil gerne have 1 person = 1 vote, og at vores side gemmer svarende, derfor har vi undersøgt en metode
// som gøre dette muligt

const harStemt = localStorage.getItem("harStemt");

if (harStemt === "ja") {
    knap1.disabled = true;
    knap2.disabled = true;
} else {
    knap1.addEventListener("click",function() {
        localStorage.setItem("harStemt", "ja");
        knap1.disabled = true;
        knap2.disabled = true;
        stemmer1++
        localStorage.setItem("stemmer1", stemmer1);
        opdateResultater()
    });


    knap2.addEventListener("click", function (){
        localStorage.setItem("harStemt", "ja");
        knap1.disabled = true;
        knap2.disabled = true;
        stemmer2++
        localStorage.setItem("stemmer2", stemmer2);
        opdateResultater()
    });

}

// så hvis brugeren  ikke har trykket på knappen før så må de gerne trykke på knappen også vil koden køre


// Vi skal forsikre os om at hver gang der kommer nye steder vi kan afstemme om at folk kan gå ind og stemme igen:
 */

