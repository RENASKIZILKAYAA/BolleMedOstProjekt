// kortet starter inde over kbh
const kort = L.map("kort").setView([55.688, 12.5566], 13);

// selve kortbilledet er fra openstreetmap
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap"
}).addTo(kort);


// giver en kategori ud fra karakteren
function findKategori(sted) {
  // de lukkede steder er røde i kml filen (#A52714)
  if (sted.farve === "#A52714") {
    return "Lukket";
  }

  // karakteren står med komma så den skal laves om før vi kan regne med den
  const karakter = Number(sted.karakter.replace(",", "."));

  if (karakter >= 5) {
    return "Højt vurderet";
  } else if (karakter >= 4) {
    return "Anbefalet";
  } else if (karakter >= 3) {
    return "Okay";
  } else {
    return "Ikke anbefalet";
  }
}

// hvilket ikon hver kategori skal have
function findBillede(kategori) {
  if (kategori === "Højt vurderet") {
    return "højt vurderet.png";
  } else if (kategori === "Anbefalet") {
    return "anbefalet.png";
  } else if (kategori === "Okay") {
    return "bolle.png";
  } else if (kategori === "Ikke anbefalet") {
    return "ikke anbefalet.png";
  } else {
    return "bageri.png";
  }
}


const liste = document.querySelector("#liste");
const anmeldelse = document.querySelector("#anmeldelse");
const forklaring = document.querySelector(".forklaring");

// kører når man klikker på et sted (på kortet eller i listen)
function visSted(sted, lagNavn) {
  const kategori = findKategori(sted);

  document.querySelector("#stedLag").textContent = lagNavn;
  document.querySelector("#stedNavn").textContent = sted.navn;
  document.querySelector("#stedBydel").textContent = sted.bydel;
  document.querySelector("#stedKategori").textContent = kategori;
  document.querySelector("#stedIkon").src = findBillede(kategori);
  document.querySelector("#stedKarakter").textContent = sted.karakter;
  document.querySelector("#findVej").href = "https://www.google.com/maps/dir/?api=1&destination=" + sted.lat + "," + sted.lng;

  // Fik hjælp af Claude AI til at lave denne del
  const dele = ["Bolle", "Ost", "Smør", "Kaffe", "Sødt"];
  const point = [sted.bolle, sted.ost, sted.smoer, sted.kaffe, sted.soedt];
  let soejler = "";

  for (let i = 0; i < dele.length; i++) {
    // nogle anmeldelser har ikke alle delkarakterer, så dem viser vi ikke
    if (point[i] !== "") {
      const bredde = Number(point[i].replace(",", ".")) / 6 * 100;
      soejler += '<div class="del-raekke"><span>' + dele[i] + '</span><div class="bag-soejle"><div class="soejle" style="width: ' + bredde + '%"></div></div><span>' + point[i] + '</span></div>';
    }
  }
  document.querySelector("#delkarakterer").innerHTML = soejler;

  // Fik hjælp af Claude AI til at lave denne del
  let tekst = "";
  for (let i = 0; i < sted.beskrivelse.length; i++) {
    tekst += "<p>" + sted.beskrivelse[i] + "</p>";
  }
  document.querySelector("#stedTekst").innerHTML = tekst;

  // skjul listen og vis anmeldelsen i stedet
  anmeldelse.classList.remove("skjult");
  liste.classList.add("skjult");
  forklaring.classList.add("skjult");

  // zoom ind på stedet
  kort.setView([sted.lat, sted.lng], 16);
}

// tilbage til listen
document.querySelector("#luk").addEventListener("click", function () {
  anmeldelse.classList.add("skjult");
  liste.classList.remove("skjult");

  // forklaringen skal ikke komme frem hvis man er i gang med at søge
  if (soegefelt.value === "") {
    forklaring.classList.remove("skjult");
  }
});


// tællere til toppen af siden
let antalSteder = 0;
let antalHoejt = 0;
let bedsteSted = null;
let bedsteLag = "";
let bedsteKarakter = 0;

for (let i = 0; i < lag.length; i++) {
  const etLag = lag[i];

  // hvert lag får sin egen gruppe så man kan slå den til og fra
  const gruppe = L.layerGroup().addTo(kort);

  // Fik hjælp af ChatGPT til denne del
  const overskrift = document.createElement("label");
  overskrift.classList.add("lag-overskrift");
  overskrift.innerHTML = '<input type="checkbox" checked><span>' + etLag.navn + '</span><span class="lag-antal">' + etLag.steder.length + ' steder</span>';
  liste.appendChild(overskrift);

  const flueben = overskrift.querySelector("input");
  flueben.addEventListener("change", function () {
    if (flueben.checked) {
      gruppe.addTo(kort);
    } else {
      kort.removeLayer(gruppe);
    }
  });

  const ol = document.createElement("ol");
  liste.appendChild(ol);

  for (let j = 0; j < etLag.steder.length; j++) {
    const sted = etLag.steder[j];
    const kategori = findKategori(sted);
    const billede = findBillede(kategori);

    antalSteder++;

    if (kategori === "Højt vurderet") {
      antalHoejt++;
    }

    // gem stedet hvis det er bedre end det bedste indtil nu
    const karakter = Number(sted.karakter.replace(",", "."));

    if (karakter > bedsteKarakter) {
      bedsteKarakter = karakter;
      bedsteSted = sted;
      bedsteLag = etLag.navn;
    }

    // ikonet på kortet
    const ikon = L.icon({ iconUrl: billede, iconSize: [40, 47], iconAnchor: [20, 42] });
    const naal = L.marker([sted.lat, sted.lng], { icon: ikon }).addTo(gruppe);
    naal.bindTooltip(sted.navn + " - " + kategori + " " + sted.karakter + "/6");

    naal.addEventListener("click", function () {
      visSted(sted, etLag.navn);
    });

    // og samme sted i listen
    const li = document.createElement("li");
    li.innerHTML = '<button><img class="liste-ikon" src="' + billede + '"><div class="tekst"><span class="navn">' + sted.navn + '</span><span class="bydel">' + sted.bydel + '</span></div><span class="karakter">' + sted.karakter + '</span></button>';
    ol.appendChild(li);

    li.addEventListener("click", function () {
      visSted(sted, etLag.navn);
    });
  }
}

// skriv tallene i toppen
document.querySelector("#antal").textContent = antalSteder;
document.querySelector("#antalTop").textContent = antalHoejt;
document.querySelector("#bedsteNavn").textContent = bedsteSted.navn;

document.querySelector("#bedste").addEventListener("click", function () {
  visSted(bedsteSted, bedsteLag);
});


// søgning
const soegefelt = document.querySelector("#soeg");
let foersteFund = null;

// filtrerer listen mens man skriver
soegefelt.addEventListener("input", function () {
  const soegeord = soegefelt.value.toLowerCase();
  const alleSteder = document.querySelectorAll("#liste li");
  foersteFund = null;

  anmeldelse.classList.add("skjult");
  liste.classList.remove("skjult");

  if (soegeord === "") {
    forklaring.classList.remove("skjult");
  } else {
    forklaring.classList.add("skjult");
  }

  for (let i = 0; i < alleSteder.length; i++) {
    const navn = alleSteder[i].querySelector(".navn").textContent.toLowerCase();

    if (navn.includes(soegeord)) {
      alleSteder[i].classList.remove("skjult");

      // første sted der passer bliver åbnet hvis man trykker enter
      if (foersteFund === null) {
        foersteFund = alleSteder[i];
      }
    } else {
      alleSteder[i].classList.add("skjult");
    }
  }
});

// når man trykker søg eller enter
function soeg() {
  if (foersteFund === null) {
    alert("Vi kunne ikke finde et bageri der hedder " + soegefelt.value);
  } else {
    foersteFund.click();
  }
}

document.querySelector("#soegKnap").addEventListener("click", function () {
  soeg();
});

soegefelt.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    soeg();
  }
});