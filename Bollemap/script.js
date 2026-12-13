// laver kortet og starter inde over kbh
const kort = L.map("kort").setView([55.688, 12.5566], 13);

// kortbilledet kommer fra openstreetmap
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap" }).addTo(kort);

// finder listen og anmeldelsen på siden
const liste = document.querySelector("#liste");
const anmeldelse = document.querySelector("#anmeldelse");

// vælger ikon ud fra karakteren ("5,7" skal have punktum før det er et tal)
function findBillede(sted) {
  const karakter = Number(sted.karakter.replace(",", "."));
  if (sted.farve === "#A52714") {
    return "lukket.png";
  } else if (karakter >= 5) {
    return "højt vurderet.png";
  } else if (karakter >= 4) {
    return "anbefalet.png";
  } else if (karakter >= 3) {
    return "ok.png";
  } else {
    return "ikke anbefalet.png";
  }
}

// viser anmeldelsen og zoomer ind når man klikker på et sted - Fik hjælp af AI med denne del
function visSted(sted) {
  document.querySelector("#stedNavn").textContent = sted.navn;
  document.querySelector("#stedKarakter").textContent = sted.karakter + " / 6";
  document.querySelector("#stedTekst").textContent = sted.beskrivelse.join(" ");
  liste.classList.add("skjult");
  anmeldelse.classList.remove("skjult");
  kort.setView([sted.lat, sted.lng], 16);
}

// tilbage knappen viser listen igen
document.querySelector("#luk").addEventListener("click", function () {
  anmeldelse.classList.add("skjult");
  liste.classList.remove("skjult");
});

// går igennem alle lag og alle steder - Fik hjælp af Claude AI med denne del 
for (let i = 0; i < lag.length; i++) {
  const overskrift = document.createElement("h3");  // lagets navn over stederne
  overskrift.textContent = lag[i].navn;
  liste.appendChild(overskrift);

  for (let j = 0; j < lag[i].steder.length; j++) {
    const sted = lag[i].steder[j];

    // nålen på kortet (iconAnchor er spidsen så den peger det rigtige sted) - Fik hjælp af AI med denne del
    const ikon = L.icon({ iconUrl: findBillede(sted), iconSize: [46, 56], iconAnchor: [27, 50] });
    const naal = L.marker([sted.lat, sted.lng], { icon: ikon }).addTo(kort);
    naal.addEventListener("click", function () {
      visSted(sted);
    });

    // knappen i listen
    const knap = document.createElement("button");
    knap.textContent = sted.navn + " (" + sted.karakter + ")";
    knap.addEventListener("click", function () {
      visSted(sted);
    });
    liste.appendChild(knap);
  }
}

// søgning, skjuler de steder der ikke passer
const soeg = document.querySelector("#soeg");
soeg.addEventListener("input", function () {
  const knapper = liste.querySelectorAll("button");
  for (let i = 0; i < knapper.length; i++) {
    if (knapper[i].textContent.toLowerCase().includes(soeg.value.toLowerCase())) {
      knapper[i].classList.remove("skjult");
    } else {
      knapper[i].classList.add("skjult");
    }
  }
});
