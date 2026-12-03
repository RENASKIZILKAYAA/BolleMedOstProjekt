
// arrayet med alle de fun facts vi vil sige:
const fact = [
    {
        title:"BMO  i ordbogen",
        tekst:"Danskerne har taget bolle med ost så seriøst, at forkortelsen BMO har fået sin egen plads i Den Danske Ordbog"
    },
    {
        title:"Corona skabte BMO-generationen",
        tekst:"Under nedlukningerne i 2020–2022 blev BMO en kæmpe trend. Danskerne stod i kø foran bagerier i længde vis. Siden da har traditionen holdt ved. "
    },
    {
        title:"En ost blev næsten offer for sin egen succes",
        tekst:"Gammel Knas blev så populær blandt danske bagerier, at efterspørgslen på den lagrede ost skabte problemer med at følge med produktionen.\n"
    },
    {
        title:"Verdens dyreste luksusost kommer fra et æsel",
        tekst:"Osten Pule fremstilles af mælk fra balkanske æsler i Serbien. Den kan koste omkring 1.000 euro pr. kilo. Det er en meget dyr bolle med ost!"
    },
    {
        title: " Bagerier bruger duften som lokkemad",
        tekst:"Duften af nybagte boller er så effektiv til at vække appetitten, at nogle bagerier bevidst leder ovnluften ud mod gaden. Det vidst hvad man kalder for produktiv marketing. \n"
    },
    {
        title:"Kaffe blev angiveligt opdaget af nogle overgearede geder",
        tekst:"Ifølge en etiopisk legende opdagede en gedehyrde ved navn Kaldi kaffebærrenes effekt, da hans geder begyndte at hoppe rundt efter at have spist dem."
    },
    {
        title:"Koffeinfri kaffe er lidt af en løgn",
        tekst:"En kop decaf indeholder stadig typisk 2–7 mg koffein. Så helt koffeinfri er den faktisk ikke! \n"
    },
    {
        title:"EU og de truede kanelsnegle",
        tekst:"I 2013 skabte EU's regler om kumarin i kanel debat i Danmark. Kumarin kan være skadeligt for leveren i store mængder, og danskerne ville ikke risikere at miste deres traditionelle kanelsnegle. Danmark fik særlige regler for traditionelt bagværk."
    },
    {
        title:"Croissanten er faktisk ikke fransk fra starten",
        tekst:"Croissantens forfader er det østrigske bagværk kipferl. En østrigsk bager tog traditionen med til Paris i 1800-tallet, hvor franskmændene udviklede den ikoniske croissant."
    },
    {
        title:"Verdens mærkeligste luksuskaffe kommer fra dyreafføring",
        tekst:"Kopi Luwak laves af kaffebønner, der har været gennem fordøjelsessystemet på et desmerdyr. Black Ivory laves på samme princip med elefanter. Nogle mennesker betaler hundredvis af dollars for kaffe, der bogstaveligt talt har været gennem et dyr. "
    }
]

// skal have fat i html elementet vi gerne vil skubbe vores facts ind i
 const facttitle = document.getElementById("factTitle")
const facttext = document.getElementById("factText")



// functionen der henter hver fact fra arrayet
function visfact (factindex) {
    facttitle.textContent = fact[factindex].title;
    facttext.textContent = fact[factindex].tekst;
}

let currentIndex = 0;
visfact(currentIndex);

// nu henter vi knappen så når vi trykker på den at den går videre

const bottonfact = document.getElementById("factCard")

bottonfact.addEventListener("click", function() {

    currentIndex++

    if (currentIndex>=fact.length) {
        currentIndex = 0;
    }
    visfact(currentIndex);

});

