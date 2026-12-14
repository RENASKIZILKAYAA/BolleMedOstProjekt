

    let alleBoller;
    const searchBar = document.querySelector(".search input");
    const chromeResults = document.querySelector(".resultater");
    console.log(chromeResults);
    searchBar.addEventListener("input", function () {

        const lowerCase = searchBar.value.toLowerCase(); /* Vi laver inputs om til lowercase så vi kan filtrere bedre */


        let filtrering = alleBoller.filter(function (enBolle) {
            return enBolle.navn.toLowerCase().includes(lowerCase) || enBolle.by.toLowerCase().includes(lowerCase) || enBolle.osteType.toLowerCase().includes(lowerCase);
        });


        console.log(filtrering);
        chromeResults.textContent = ""; /* oprydning af søge felt   */
        if (lowerCase === "") {
            return;
        }
        filtrering.slice(0,4).forEach(function (enBolle){
            const visualisering = document.createElement("li");
            const link = document.createElement("a");
            const navn = document.createElement("span");
            const sted = document.createElement("small");
            const score = document.createElement("b");
            navn.textContent = enBolle.navn;
            sted.textContent = enBolle.by;
            score.textContent = enBolle.bmoScore.toFixed(1).replace(".",",");
            link.href = "Bollebasen/bollebasen.html?search=" + enBolle.navn;
            link.append(navn);
            link.append(sted);
            link.append(score);
            visualisering.append(link);
            chromeResults.append(visualisering);
        });
        if (filtrering.length === 0) {
            return;
        }

        const alleRaekke = document.createElement("li");
        const alleLinks = document.createElement("a");
        alleLinks.textContent = "Se alle " + filtrering.length + " resultater →";
        alleLinks.href = "Bollebasen/bollebasen.html?search=" + searchBar.value;
        alleRaekke.append(alleLinks);
        chromeResults.append(alleRaekke);
    });

    async function hentData (){
       const hentetData = await fetch("data/bmo_data.json");
        alleBoller = await hentetData.json();
        console.log(alleBoller);
    }
    hentData();
