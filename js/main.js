
/* ==========================================================
   PULSE Core V2 – main.js
   Rækkefølge: 1) produktdata  2) menu  3) count-up  4) faner
               5) farvevælger  6) køb-feedback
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
    { id: 'graphite', navn: 'Graphite Black', hex: '#1C1C1E' },
    { id: 'titanium', navn: 'Titanium Grey', hex: '#8E9196' },
    { id: 'forest', navn: 'Forest Green', hex: '#2F4A3A' },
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