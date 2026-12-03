
/* ==========================================================
   PULSE Core V2 – main.js

   1. Produktdata og specifikationer
   2. Navigation og mobilmenu
   3. Count-up animation
   4. Restitution – statuslinje
   5. Valg af sportsgren
   6. PULSE Athletic App
   ========================================================== */

/* 1) PRODUKTDATA (OOUX: et objekt, en sandhed)
   Tal og navne står kun ét sted, så siden ikke kan sige 99 % ét sted og 98 % et andet.
   Elementer med data-spec="" i HTML får deres tekst herfra. */
const pulseCore = {
  navn: 'PULSE Core',
  pris: '1.299 kr.',
  batteri: 'Op til 10 dage',
  vandtaethed: '5 ATM',
  forbindelse: 'Bluetooth 5.3',
  vaegt: '47 gram',
 farver: [
  {
    id: 'graphite',
    navn: 'Graphite Black',
    hex: '#1C1C1E',
    billede: 'img/graphiteBlack.png'
  },
  {
    id: 'titanium',
    navn: 'Titanium Grey',
    hex: '#8E9196',
    billede: 'img/titaniumGrey.png'
  },
  {
    id: 'forest',
    navn: 'Forest Green',
    hex: '#2F4A3A',
    billede: 'img/forestGreen.png'
  }
],
};

// Find alle HTML-elementer, der har data-spec.
var specElementer = document.querySelectorAll('[data-spec]');

// Gå igennem hvert element, vi fandt.
specElementer.forEach(function (element) {

  // Find ud af, hvilken produktinformation elementet skal vise.
  // Fx betyder data-spec="batteri", at vi skal hente batteritiden.
  var navnPaaData = element.dataset.spec;

  // Hent informationen fra vores produktdata.
  var vaerdi = pulseCore[navnPaaData];

  // Hvis informationen er tekst, sættes den ind på hjemmesiden.
  if (typeof vaerdi === 'string') {
    element.textContent = vaerdi;
  }

  // Farverne er en liste, så vi samler navnene til én tekst.
  if (navnPaaData === 'farver') {

    var farveNavne = [];

    // Hent navnet på hver farve fra listen.
    pulseCore.farver.forEach(function (farve) {
      farveNavne.push(farve.navn);
    });

    // Sæt farvenavnene sammen med en prik imellem.
    element.textContent = farveNavne.join(' · ');
  }
});

/* ----------------------------------------------------------
   2. MENU

   Koden sørger for:
   - at markere det menupunkt, der passer til sektionen på skærmen
   - at åbne og lukke menuen på mobil
   ---------------------------------------------------------- */


// Find menulinks, der fører til en sektion på siden.
// Vi springer køb-knappen over, fordi den har klassen "btn".
var navLinks = document.querySelectorAll(
  '.nav_links a[href^="#"]:not(.btn)'
);


// Hold øje med, hvilken sektion brugeren er kommet til.
var sectionObserver = new IntersectionObserver(
  function (entries) {

    // Gå igennem de sektioner, der er blevet undersøgt.
    entries.forEach(function (entry) {

      // Hvis sektionen ikke er synlig, skal vi ikke gøre noget.
      if (!entry.isIntersecting) {
        return;
      }

      // Gå igennem alle menulinks.
      navLinks.forEach(function (link) {

        // Find adressen på menulinket.
        var linkAdresse = link.getAttribute('href');

        // Find adressen på den sektion, der er synlig.
        var sektionAdresse = '#' + entry.target.id;

        // Hvis linket passer til den synlige sektion,
        // får det klassen "is-active".
        if (linkAdresse === sektionAdresse) {
          link.classList.add('is-active');
        } else {
          // Fjern klassen fra de andre menulinks.
          link.classList.remove('is-active');
        }
      });
    });
  },

  // Bestemmer, hvornår en sektion tæller som synlig.
  {
    rootMargin: '-40% 0px -55% 0px'
  }
);


// Find den sektion, hvert menulink fører til.
// Bed observeren om at holde øje med sektionen.
navLinks.forEach(function (link) {

  var adresse = link.getAttribute('href');
  var sektion = document.querySelector(adresse);

  // Hvis sektionen findes, begynder vi at holde øje med den.
  if (sektion) {
    sectionObserver.observe(sektion);
  }
});


// Find knappen, der åbner og lukker mobilmenuen.
var toggle = document.querySelector('.nav_toggle');

// Find selve menuen.
var menu = document.getElementById('menu');


// Når brugeren klikker på menu-knappen:
toggle.addEventListener('click', function () {

  // Undersøg, om menuen allerede er åben.
  var menuErAaben = toggle.getAttribute('aria-expanded') === 'true';

  // Hvis menuen er åben, skal den lukkes.
  // Hvis menuen er lukket, skal den åbnes.
  var menuSkalAabnes = !menuErAaben;

  // Fortæl skærmlæsere, om menuen er åben eller lukket.
  toggle.setAttribute('aria-expanded', String(menuSkalAabnes));

  // Vis eller skjul menuen ved at tilføje eller fjerne klassen.
  menu.classList.toggle('is-open', menuSkalAabnes);
});


// Luk mobilmenuen, når brugeren vælger et menupunkt.
menu.addEventListener('click', function (event) {

  // Undersøg, om brugeren har klikket på et link.
  var klikPaaLink = event.target.closest('a');

  if (klikPaaLink) {

    // Skjul menuen.
    menu.classList.remove('is-open');

    // Fortæl skærmlæsere, at menuen nu er lukket.
    toggle.setAttribute('aria-expanded', 'false');
  }
});

 /*------- 3. op-tæller Animation ------- */

// Find alle tal, der skal animeres
const counters = document.querySelectorAll('[data-target]');//Finder alle elementer med data-target.

// Funktion, der tæller et tal op
function countUp(element) {
  const target = Number(element.dataset.target); 
  let count = 0;

  const timer = setInterval(function () { //Gentager en funktion med et bestemt tidsinterval.
    count++; //Lægger 1 til tallet.
    element.textContent = count; //Ændrer teksten i HTML-elementet.

    // Stop, når målet er nået
    if (count >= target) {
      clearInterval(timer); //Stopper gentagelsen.
    }
  }, 1500 / target); //tallene skal blive færdige nogenlunde samtidig, selvom de tæller op til forskellige værdier.
}
// Holder øje med, hvornår nøgletallene bliver synlige
const counterObserver = new IntersectionObserver(
  function (entries) {

    entries.forEach(function (entry) {

      if (entry.isIntersecting) {

        countUp(entry.target);

        // Animationen skal kun køre én gang
        counterObserver.unobserve(entry.target);
      }

    });

  },
  { threshold: 0.2 }
);

// Hold øje med hvert tal
counters.forEach(function (counter) {
  counterObserver.observe(counter);
});


/*------- 4. RESTITUTION - STATUSLINJE ------- */

// Find statuslinjen
const recoveryBar = document.querySelector('.recovery_bar');

// Hold øje med, hvornår linjen bliver synlig
const recoveryObserver = new IntersectionObserver(
  function (entries) {

    entries.forEach(function (entry) {

      if (entry.isIntersecting) {
        recoveryBar.classList.add('is-visible');

        // Animationen skal kun køre én gang
        recoveryObserver.unobserve(recoveryBar);
      }

    });

  }
);

if (recoveryBar) {
  recoveryObserver.observe(recoveryBar);
}

/*------- 5. VALG AF SPORTSGREN ------- */

// Find alle sportskort
const sportCards = document.querySelectorAll('.sport_card'); //Finder alle sportskort.

// Gennemgå hvert sportskort
sportCards.forEach(function (card) { //Gennemgår kortene ét ad gangen.

  const button = card.querySelector('.sport_title');

  button.addEventListener('click', function () { //Lytter efter et klik.

    // Gør alle sportskort inaktive
    sportCards.forEach(function (item) {
      item.classList.remove('is-active'); //Fjerner en CSS-klasse.
      item.querySelector('.sport_title')
        .setAttribute('aria-expanded', 'false');
    });

    // Gør det valgte sportskort aktivt
    card.classList.add('is-active'); //Tilføjer en CSS-klasse.
    button.setAttribute('aria-expanded', 'true');//Opdaterer en HTML-attribut.

  });
}); 

/*Jeg har valgt klik på overskrifterne frem for hover, 
så interaktionen også kan fungere på touchskærme og med tastatur.*/

/* ------- 6. PULSE ATHLETIC APP ------- */

// Data til appens fire visninger
const appData = {

  puls: { //Nested object
    image: 'img/puls.png',
    alt: 'PULSE Athletic app med pulsoversigt',
    description: 'Følg din puls døgnet rundt, se præcise tendenser og få fuldt overblik over din træning direkte på telefonen. Appen synkroniserer automatisk med dit PULSE Core ur, så du altid har præcis indsigt i dit helbred og din ydeevne.',
    features: [
      'Præcis pulsmåling og HRV-analyse',
      'Automatisk synkronisering med PULSE Core'
    ]
  },

  uge: {
    image: 'img/uge.png',
    alt: 'PULSE Athletic app med ugeoversigt',
    description: 'Få overblik over ugens aktiviteter og følg din udvikling over tid.',
    features: [
      'Samlet overblik over ugens træning',
      'Følg din personlige udvikling'
    ]
  },

  loeb: {
    image: 'img/loeb.png',
    alt: 'PULSE Athletic app med løbedata',
    description: 'Følg din løberute, distance og tempo direkte i appen.',
    features: [
      'Præcis GPS-registrering',
      'Overblik over distance og tempo'
    ]
  },

  soevn: {
    image: 'img/soevn.png',
    alt: 'PULSE Athletic app med søvndata',
    description: 'Få indsigt i din søvn og restitution, så du kan forstå din krops behov.',
    features: [
      'Dybdegående søvnanalyse',
      'Overblik over din restitution'
    ]
  }

};

// Find elementerne i HTML
const appButtons = document.querySelectorAll('.app_button');
const appImage = document.querySelector('#app_image');
const appDescription = document.querySelector('#app_description');
const appFeatures = document.querySelectorAll('#app_feature_list li');

// Gennemgå alle appens knapper
appButtons.forEach(function (button) {

  button.addEventListener('click', function () {

    // Find data til den valgte appvisning
    const selected = button.dataset.app; //Henter værdien fra knappens data-app-attribut. Hvis du klikker på Løb, bliver værdien loeb.
    const data = appData[selected]; //Finder det objekt, der passer til brugerens valg.

    // Skift telefonbillede og alt-tekst
    appImage.src = data.image; //Ændrer billedets src-attribut i HTML, så browseren viser et andet billede.
    appImage.alt = data.alt;

    // Skift beskrivelse
    appDescription.textContent = data.description;

    // Skift de to funktioner
    appFeatures[0].textContent = data.features[0]; //Henter første og anden værdi fra vores array
    appFeatures[1].textContent = data.features[1];

    // Fjern aktiv tilstand fra alle knapper
    appButtons.forEach(function (item) {
      item.classList.remove('is-active');
      item.setAttribute('aria-pressed', 'false');
    });

    // Gør den valgte knap aktiv
    button.classList.add('is-active');
    button.setAttribute('aria-pressed', 'true'); //setAttribute() er en JavaScript-metode, der bruges til at tilføje eller ændre en HTML-attribut på et element i DOM'en.

  });

});

/* ------- FARVEVÆLGER --------- */

// Henter alle tre farveknapper fra DOM som en NodeList
const colorButtons = document.querySelectorAll('.color_button');

// Henter produktbilledet og overskriften via deres id
const colorImage = document.querySelector('#color_image');
const colorName = document.querySelector('#color_name');

// Gennemgår alle tre farveknapper med forEach
// Parameteren button repræsenterer den aktuelle knap
colorButtons.forEach(function (button) {

  // Tilføjer en event listener til hver knap
  // Funktionen nedenfor udføres først ved et klik
  button.addEventListener('click', function () {

    // Henter værdien fra knappens data-color-attribut
    // Værdien gemmes som en string
    const selectedColor = button.dataset.color;

    // Gennemgår arrayet farver i objektet pulseCore
    // Parameteren farve repræsenterer det aktuelle farveobjekt
    const color = pulseCore.farver.find(function (farve) {

      // Sammenligner objektets id med den valgte farves id
      // find stopper ved første match og returnerer objektet
      return farve.id === selectedColor;
    });

    // Ændrer billedets filsti til den valgte farves billede
    colorImage.src = color.billede;

    // Sammensætter to strings til billedets alternative tekst
    colorImage.alt = 'PULSE Core i ' + color.navn;

    // Ændrer overskriftens tekst til den valgte farves navn
    colorName.textContent = color.navn;

    // Indre forEach gennemgår alle tre knapper igen
    // Parameteren btn repræsenterer den aktuelle knap
    colorButtons.forEach(function (btn) {

      // Fjerner den aktive CSS-klasse fra alle knapper
      btn.classList.remove('is-active');

      // Nulstiller knappernes tilstand for tilgængelighed
      btn.setAttribute('aria-pressed', 'false');

    });

    // Tilføjer den aktive CSS-klasse til den klikkede knap
    // CSS sørger for, at teksten bliver orange
    button.classList.add('is-active');

  });

});

/* ------- ANMELDELSER --------- */

// Array med tre anmeldelsesobjekter
const reviews = [
  {
    citat: 'Det første armbånd, hvor pulstallene stemmer med mit brystbælte under styrketræning.',
    afsender: 'Stine, 24, svømmer'
  },
  {
    citat: 'Jeg oplader det kun én gang om ugen. Det er derfor, jeg bærer det hver dag.',
    afsender: 'Jonas, 23, løber'
  },
  {
    citat: 'En kæmpe anbefaling! Det er den perfekte kombination af funktionalitet, godt design og en pris, der er til at betale på SU.',
    afsender: 'Mads, 27, crossfitter'
  }
];

// Holder styr på den aktuelle anmeldelses indeks
let currentReview = 0; //Med const ville vi ikke kunne tildele variablen en ny værdi.

// Henter elementer fra HTML DOM
const reviewQuote = document.querySelector('#review_quote');
const reviewAuthor = document.querySelector('#review_author');
const reviewCounter = document.querySelector('#review_counter');
const reviewPrev = document.querySelector('#review_prev');
const reviewNext = document.querySelector('#review_next');

// Funktion til at opdatere anmeldelsen
function updateReview() { //Deklarerer en navngiven funktion.

  // Henter anmeldelsesobjektet ud fra det aktuelle indeks
  const review = reviews[currentReview]; //Henter et objekt fra arrayet ved hjælp af et variabelt indeks.

  // Opdaterer citatet
  reviewQuote.textContent = '“' + review.citat + '”';

  // Opdaterer afsenderen
  reviewAuthor.textContent = review.afsender;

  // Opdaterer tælleren
  reviewCounter.textContent =
    '0' + (currentReview + 1) + '/0' + reviews.length; //Returnerer antallet af elementer i arrayet.
            //Lægger 1 til indekset.
}
// Lytter efter klik på næste-knappen
reviewNext.addEventListener('click', function () {

  // Går videre til næste indeks
  currentReview = currentReview + 1; //Ændrer variablens værdi ved at lægge 1 til.

  // Starter forfra, hvis vi når slutningen af arrayet
  if (currentReview >= reviews.length) {
    currentReview = 0;
  }

  // Kalder funktionen og opdaterer HTML
  updateReview();

});
// Lytter efter klik på forrige-knappen
reviewPrev.addEventListener('click', function () {

  // Går tilbage til forrige indeks
  currentReview = currentReview - 1; //Trækker 1 fra variablens værdi.

  // Går til sidste anmeldelse, hvis indekset bliver negativt
  if (currentReview < 0) { //Udfører kun koden indeni, hvis betingelsen er sand.
    currentReview = reviews.length - 1;//Indekset på det sidste element.
  }

  // Kalder funktionen og opdaterer HTML
  updateReview();

});

// Viser den første anmeldelse ved indlæsning
updateReview();

/* ------- KØBSSEKTION --------- */

// Henter priselementet fra DOM
const purchasePrice = document.querySelector('#purchase_price');

// Viser prisen fra produktobjektet
purchasePrice.textContent = pulseCore.pris;

//Hvis vi senere ændrer prisen i produktobjektet, bliver den viste pris automatisk opdateret, næste gang siden indlæses.