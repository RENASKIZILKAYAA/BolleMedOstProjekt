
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


// vi laver en let til stemmerne som kan ændres hver gang nogen stemmer, men vi adder også localstroge så man altid kan se
// hvor mange stemmer vi er på når siden loader;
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





