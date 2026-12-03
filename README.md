# PULSE Core – Landingpage V2

Forbedret landingpage for fitnessarmbåndet **PULSE Core** (fiktivt produkt, 1.299 kr.).

Projektet er min eksamensopgave på 1. semester af Multimediedesigner-uddannelsen (E26) på Erhvervsakademi Aarhus og viser min faglige udvikling fra første version (V1) til anden version (V2) inden for UX/UI-design og frontendudvikling.

> **Case:** Landing Page  
> **Navn:** Louise Dalsgaard  
> **Uddannelse og semester:** Multimediedesigner, 1. semester  
> **Afleveringsdato:** 9. december 2026

## Links

| Ressource       | Link                                                                                                             |
| --------------- | ---------------------------------------------------------------------------------------------------------------- |
| Live side       | [GitHub Pages](https://loui797m-stack.github.io/landingpage_eksamens_version/)                                   |
| Kode            | [GitHub repository](https://github.com/loui797m-stack/landingpage_eksamens_version)                              |
| Figma designfil | [Design og proces](https://www.figma.com/design/IFekWoAM933zByboZcGGSB/Eksamen-1.-semester-e26?node-id=0-1)      |
| Figma prototype | [Klikbar prototype](https://www.figma.com/proto/IFekWoAM933zByboZcGGSB/Eksamen-1.-semester-e26?node-id=331-4247) |

## Udvikling fra V1 til V2

V1 blev udviklet som et gruppeprojekt tidligere på 1. semester. I forbindelse med eksamensprojektet har jeg taget udgangspunkt i det eksisterende produktkoncept og arbejdet videre med både den visuelle identitet, brugeroplevelsen og den tekniske implementering.

Min oprindelige intention var at videreudvikle den eksisterende kode. Under gennemgangen af V1 oplevede jeg dog, at gentagelser, uensartede klassenavne og mange individuelle stylingregler gjorde det vanskeligt at gennemskue kodens struktur.

Jeg valgte derfor at genopbygge koden frem for udelukkende at rette i den eksisterende løsning. Det gav mig mulighed for at arbejde mere systematisk og anvende den viden, jeg har tilegnet mig gennem semesteret.

## Tekniske til- og fravalg

### 1. Kodestruktur og navngivning

**V1 – Fravalg:**

- Uensartede klassenavne som `.s1`, `.PC` og `.UnderTekst1`.
- Gentagelser af CSS-regler.
- Mange individuelle stylingregler.

**V2 – Tilvalg:**

- Beskrivende klassenavne som `.hero_title`, `.sport_card` og `.app_button`.
- Opdeling af CSS og JavaScript i sektioner.
- Genanvendelige klasser som `.container`, `.section` og `.btn`.
- Kommentarer, der beskriver kodens funktion.

Formålet er at gøre koden lettere at læse, forstå og vedligeholde.

### 2. Designsystem og CSS-variabler

I V1 anvendte vi allerede CSS-variabler, men i V2 har jeg videreudviklet brugen af dem, så de i højere grad afspejler mit designsystem i Figma.

Jeg har samlet farver, typografi og afstande i `:root`.

Eksempler:

- `--accent: #FF4D00;`
- `--bg-primary: #0A0A0A;`
- `--font-display: 'Anton', sans-serif;`
- `--font-body: 'Inter', sans-serif;`
- `--space-1: 8px;`
- `--space-2: 16px;`
- `--space-3: 24px;`

Jeg anvender en spacing-skala baseret på 8 px for at skabe mere konsistente afstande på tværs af hjemmesiden.

Ved at anvende CSS-variabler kan jeg ændre gennemgående designværdier ét centralt sted frem for at rette dem individuelt.

### 3. Layout med CSS Grid og Flexbox

I V1 anvendte vi flere faste størrelser, negative margins og absolutte placeringer til at opbygge layoutet.

I V2 har jeg valgt at arbejde mere systematisk med CSS Grid og Flexbox.

**CSS Grid anvendes blandt andet til:**

- Nøgletal.
- Produktfunktioner.
- Aktivitetskort.
- App-sektionen.
- Produktspecifikationer.
- Footer.

**Flexbox anvendes blandt andet til:**

- Navigation.
- Knapper.
- Sportskort.
- Placering af indhold i kort.
- Købssektionen.

Jeg anvender Grid, når jeg har behov for en gennemgående kolonneinddeling, og Flexbox, når elementerne primært skal fordeles i én retning.

Jeg anvender fortsat `position: absolute` og negative margins enkelte steder, hvor det understøtter designet, eksempelvis ved overlappende sektioner og placering af tekst oven på billeder.

### 4. Responsivt design

V2 er opbygget med desktop som udgangspunkt og tilpasses mindre skærme ved hjælp af media queries.

Jeg anvender følgende breakpoints:

- 1024 px
- 768 px

Aktivitetskortene går eksempelvis fra fire kolonner på desktop til to kolonner på tablet og én kolonne på mobil.

Jeg har desuden valgt at anvende `clamp()` til flere tekststørrelser frem for udelukkende at anvende faste pixelværdier.

Eksempel fra aktivitetskortene:

`font-size: clamp(40px, 5vw, 100px);`

Her defineres en minimumsstørrelse på 40 px, en fleksibel størrelse på 5 % af viewportens bredde og en maksimumsstørrelse på 100 px.

Det giver en mere flydende typografi mellem de forskellige skærmstørrelser.

### 5. Semantisk HTML

I V2 har jeg haft større fokus på at vælge HTML-elementer ud fra deres betydning frem for deres visuelle udseende.

Jeg anvender blandt andet:

- `nav` til navigation.
- `section` til indholdets sektioner.
- `button` til interaktive handlinger.
- `ul` og `li` til lister.
- `dl`, `dt` og `dd` til produktspecifikationer.
- `time` til tidspunkter.
- `blockquote` til anmeldelser.

Formålet er at skabe en mere meningsfuld dokumentstruktur og understøtte tilgængelighed.

### 6. Fra statisk indhold til dynamiske interaktioner

I V1 var interaktionerne primært baseret på HTML og CSS.

I V2 har jeg tilvalgt JavaScript til at håndtere brugerens handlinger og opdatere indholdet dynamisk gennem DOM-manipulation.

Jeg anvender blandt andet `addEventListener()`, `querySelector()`, `querySelectorAll()`, `classList`, `dataset` og `textContent`.

Jeg har desuden valgt klikbaserede interaktioner frem for at være afhængig af hover, så funktionerne også kan anvendes på touchskærme og med tastatur.

## OOUX og datastruktur

Jeg har taget udgangspunkt i Object-Oriented UX (OOUX) ved at betragte PULSE Core som et objekt med tilhørende attributter.

Produktets data er samlet i JavaScript-objektet `pulseCore`.

Objektet indeholder:

- Produktnavn.
- Pris.
- Batteritid.
- Vandtæthed.
- Forbindelse.
- Vægt.
- Farvevarianter.

Farvevarianterne er opbygget som et array af objekter, hvor hvert farveobjekt indeholder et ID, navn, farvekode og en billedsti.

Jeg anvender `data-spec`-attributter i HTML til at forbinde produktspecifikationerne med produktobjektet i JavaScript.

Formålet er at samle produktdata centralt og mindske risikoen for modstridende oplysninger og unødvendige gentagelser.

Derudover anvender jeg:

- `appData` – et objekt med nested objects til appens fire visninger.
- `reviews` – et array af anmeldelsesobjekter.
- `pulseCore.farver` – et array af produktets farvevarianter.

## Funktioner

- **Navigation:** Sticky navigation med ankerlinks og automatisk markering af den aktive sektion ved scrolling.
- **Mobilmenu:** Åbnes og lukkes ved klik og lukkes automatisk, når brugeren vælger et menupunkt.
- **Nøgletal:** Tallene animeres fra 0 til deres slutværdi, når de bliver synlige.
- **Produktfunktioner:** Produktbilledet følger med ved scrolling på større skærme ved hjælp af `position: sticky`.
- **Restitution:** En animeret statuslinje visualiserer restitutionsscoren.
- **Sportsgrene:** Brugeren kan vælge mellem fire sportsgrene, hvor det aktive kort udvides og viser yderligere information.
- **PULSE Athletic App:** Brugeren kan skifte mellem puls, ugeoversigt, løb og søvn. Billede, alt-tekst, beskrivelse og funktioner opdateres dynamisk.
- **Produktspecifikationer:** Udvalgte produktinformationer hentes fra produktobjektet i JavaScript.
- **Farvevælger:** Brugeren kan skifte mellem Graphite Black, Titanium Grey og Forest Green.
- **Anmeldelser:** Brugeren kan bladre frem og tilbage mellem tre anmeldelser.
- **Købssektion:** Prisen hentes fra produktobjektet, og CTA'er leder brugeren mod køb.

## Animationer og mikrointeraktioner

Jeg har anvendt animationer og mikrointeraktioner til at understøtte sidens visuelle udtryk og give feedback på brugerens handlinger.

Jeg anvender:

- `@keyframes` til den rullende ticker.
- `transition` til glidende visuelle ændringer.
- `transform` til bevægelse, rotation og skalering.
- `IntersectionObserver` til at registrere, hvornår elementer bliver synlige.
- `setInterval()` og `clearInterval()` til optælling af nøgletal.

Optællingen og restitutionsanimationen er opbygget, så de kun aktiveres én gang.

Jeg har valgt CSS til selve de visuelle animationer, hvor det er muligt, og JavaScript til at styre, hvornår bestemte animationer aktiveres.

## Teknik

Projektet er udviklet i HTML, CSS og JavaScript.

**HTML**

- Semantisk HTML.
- Data-attributter.
- Ankerlinks.

**CSS**

- CSS Custom Properties.
- CSS Grid og Flexbox.
- Media queries.
- `clamp()` og `calc()`.
- `clip-path` og `polygon()`.
- `position: sticky`.
- `@keyframes`, `transition` og `transform`.

**JavaScript**

- Objekter og nested objects.
- Arrays og arrays af objekter.
- Variabler med `const` og `let`
- Funktioner og callback-funktioner.
- Betingelser med `if` og `else`.
- `forEach()`, `find()`, `push()` og `join()`.
- DOM-manipulation.
- Event listeners.
- `IntersectionObserver`.

## Afgrænsning

PULSE Core er et fiktivt produkt, og landingpagen er udviklet som et eksamensprojekt.

Løsningen er en frontendimplementering uden backend, database eller et funktionelt betalingssystem.

## Faglig refleksion

En væsentlig del af min udvikling fra V1 til V2 har været at gå fra primært at fokusere på, hvordan hjemmesiden ser ud, til også at fokusere på, hvordan koden er opbygget.

Jeg har arbejdet med at skabe en tydeligere sammenhæng mellem mit designsystem i Figma, HTML-strukturen, CSS-stylingen og JavaScript-interaktionerne.

Gennem projektet har jeg fået en større forståelse for genanvendelig kode, datastrukturer, responsivt design og sammenhængen mellem brugerens handlinger og ændringer i DOM'en.

Mit fokus har ikke udelukkende været at skabe en visuelt forbedret landingpage, men også at skabe en løsning, som jeg selv kan forstå, forklare og videreudvikle.
