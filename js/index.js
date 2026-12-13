

    let alleBoller;
    const searchBar = document.querySelector(".search input");
    const chromeResults = document.querySelector(".resultater");
    console.log(chromeResults);
    searchBar.addEventListener("input", function () {

        const lowerCase = searchBar.value.toLowerCase(); /* Vi laver inputs om til lowercase så vi kan filtrere bedre */

        function passer(ordliste) {
            return lowerCase.length >= 3 && ordliste.some(function (ord) {
                return ord.startsWith(lowerCase);
            });
        }

        let filtrering = alleBoller.filter(function (enBolle) {
            return enBolle.navn.toLowerCase().includes(lowerCase) || enBolle.by.toLowerCase().includes(lowerCase) || enBolle.osteType.toLowerCase().includes(lowerCase);
        });

        if (passer(["bedste", "best"])) {
            filtrering = alleBoller.filter(function (enBolle) {
                return enBolle.bmoScore >= 5;
            }).sort(function (a, b) {
                return a.navn.localeCompare(b.navn, "da");
            });
        }

        if (passer(["værste", "dårligste", "worst"])) {
            filtrering = alleBoller.filter(function (enBolle) {
                return enBolle.bmoScore < 3;
            }).sort(function (a, b) {
                return a.navn.localeCompare(b.navn, "da");
            });
        }

        if (passer(["billig", "billigste", "cheap"])) {
            filtrering = alleBoller.filter(function (enBolle) {
                return enBolle.prisBmo > 0 && enBolle.prisBmo <= 30;
            }).sort(function (a, b) {
                return a.prisBmo - b.prisBmo;
            });
        }

        if (passer(["dyr", "dyreste", "expensive"])) {
            filtrering = alleBoller.filter(function (enBolle) {
                return enBolle.prisBmo > 40;
            }).sort(function (a, b) {
                return b.prisBmo - a.prisBmo;
            });
        }

        if (passer(["pris", "price"])) {
            filtrering = alleBoller.filter(function (enBolle) {
                return enBolle.prisBmo > 0;
            }).sort(function (a, b) {
                return a.prisBmo - b.prisBmo;
            });
        }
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
            link.href = "bollebasen.html?search=" + enBolle.navn;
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
        alleLinks.href = "bollebasen.html?search=" + searchBar.value;
        alleRaekke.append(alleLinks);
        chromeResults.append(alleRaekke);
    });

    async function hentData (){
       const hentetData = await fetch("data/bmo_data.json");
        alleBoller = await hentetData.json();
        console.log(alleBoller);
    }
    hentData();
