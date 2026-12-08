

    let alleBoller;
    const searchBar = document.querySelector(".search input");
    const chromeResults = document.querySelector(".resultater");
    console.log(chromeResults);
    searchBar.addEventListener("input", function () {
        const lowerCase = searchBar.value.toLowerCase(); /* Vi laver inpts om til lowercase så vi kan fitlrere bedre*/
        const filtrering = alleBoller.filter(function (enBolle){
        return enBolle.navn.toLowerCase().includes(lowerCase) || enBolle.by.toLowerCase().includes(lowerCase) || enBolle.osteType.toLowerCase().includes(lowerCase);
        });

        console.log(filtrering);
        chromeResults.textContent = ""; /* oprydning af søge felt   */
        if (lowerCase === "") {
            return;
        }
        filtrering.forEach(function (enBolle){
            const visualisering = document.createElement("li");
            visualisering.textContent = enBolle.navn;
            chromeResults.append(visualisering);
        });
    });

    async function hentData (){
       const hentetData = await fetch("data/bmo_data.json");
        alleBoller = await hentetData.json();
        console.log(alleBoller);
    }
    hentData();
