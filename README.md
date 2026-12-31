# ¡Vamos al Perú! – reisapp

Een speelse reisapp voor Peru. Je leert er in een paar maanden Spaans verstaan, als aanvulling op Duolingo, je hebt een spiekbrief voor onderweg en alle reisvoorbereiding staat op één plek.

- **Vandaag:** elke dag een missie van ongeveer 5 minuten, met één mini-les en 10 vragen. Afhankelijk van de week zitten daar luisterverhaaltjes, zinnen bouwen en spreken in. Een route van 18 stappen loopt van klanken tot Machu Picchu, Huacachina en een reisklaar-toets. De stappen worden automatisch verdeeld over de tijd tot je vertrek, ook als je later begint. Je spaart voor je streak, XP en 15 levels (van *Turista* tot *Sapa Inca*) en ziet hoeveel dagen het nog is tot vertrek.
- **Spelen:**
  - Rondes tegen de klok: Woordflits, Koppelen, Vervoeg-race, Getallen-race en Luister-race.
  - Zinnenbouwer en Spreek-studio.
  - 12 luisterverhaaltjes van gidsen, chauffeurs en verkopers.
  - De reisklaar-toets: 25 vragen, en bij 80% goed ben je reisklaar.
- **Leren:** overzichten om te stampen: werkwoorden met een kleur per persoon, ruim 100 topwoorden, getallen en tijd, grammatica, uitspraak en woordenlijsten per reissituatie.
- **Spiek:** een spiekbrief voor onderweg met een rekenhulp voor soles en euro (inclusief hoe je het bedrag in het Spaans zegt), favorieten en eigen woorden, noodnummers, zinnen per situatie (taxi, bus, hotel, restaurant, markt, trek, apotheek) en mini-grammatica. Tik op een zin om hem schermvullend aan iemand te laten zien.
- **Reis:**
  - Een dagschema dat je importeert of zelf aanvult.
  - Geboekte trips met datum, tijd en boekingsnummer.
  - Een checklist voor vertrek met deadlines.
  - Een paklijst per persoon.
  - Delen via een bestand.
- **Samen spelen op één telefoon** (onder Spelen), alles zonder internet:
  - Quiz-duel met ruim 500 vragen en weetjes in de edities Peru, Zuid-Amerika en Spaans & taal, plus eindeloze woordjesvragen. De app onthoudt welke vragen je al had.
  - Woorden uitleggen en Galgje-duel met een woordenbank van honderden woorden in acht categorieën.
  - Wie ben ik?: telefoon op je voorhoofd, de ander antwoordt met ja of nee in het Spaans. Met spiekvragen en 125 woorden in vijf categorieën.
  - Hoger of lager: hoogtes van bergen en plekken, jaartallen of Spaanse getallen (voorgelezen). Wie haalt de langste reeks?
  - Kaartquiz: tik landen of plekken aan op de kaart van Peru, Zuid-Amerika, Europa of de wereld. Hoe dichterbij, hoe meer punten. Op de wereldkaart zoom je eerst in met één tik.
  - Vlaggenquiz: 193 vlaggen in de edities Bekende landen, Amerika, Europa en Alle landen. Zeg het land hardop, tik op "Toon antwoord" en geef eerlijk aan of je het wist. Je hoort de Spaanse naam erbij.
  - Bingo met vijf kaarten (Peru-reis, Natuur & dieren, Bus & trein, Stad & markt, Eten & drinken) en dagopdrachten.
- **Onderweg** (onder Reis):
  - Een reiskaart van jullie route met weetjes per plek.
  - Een hoogteprofiel.
  - Een reisdagboek met foto's, dat je kunt downloaden als bestand.
  - Een proeflijst om gerechten en drankjes een cijfer te geven.
- **Reismodus:** vanaf de vertrekdatum toont het startscherm elke dag het programma, de boekingen en handige zinnen voor die dag. Onder **Ik** kun je dat alvast bekijken.
- **Ik** (via de ronde knop rechtsboven): twee profielen, je vertrekdatum, de keuze voor een stem en het tempo, en een back-up van alles.

De app heeft geen server en geen build-stap nodig: het is gewone HTML, CSS en JavaScript.

## Online zetten met GitHub Pages

1. Maak op [github.com](https://github.com) een nieuwe repository aan, bijvoorbeeld `spaans-peru`. Die mag openbaar zijn.
2. Klik op **Add file › Upload files** en sleep de **inhoud** van deze map erin: `index.html`, `sw.js`, `icon.png`, `manifest.webmanifest`, `README.md` en de mappen `css` en `js`. Klik daarna op **Commit changes**.
3. Ga naar **Settings › Pages**. Kies bij *Source* voor **Deploy from a branch**, kies de branch `main` met de map `/ (root)` en klik op **Save**.
4. Na een minuut of twee staat de app op `https://<jouw-gebruikersnaam>.github.io/spaans-peru/`.

**Op je iPhone:** open die link in Safari en kies **Deel › Zet op beginscherm**. De app staat dan met het lama-icoon tussen je andere apps.

## Goed om te weten

- **Privacy:** jullie reisschema, boekingen en vinkjes staan **niet** in deze code. Ze worden alleen bewaard op het apparaat waarop je ze invult of importeert. Wil je ze overzetten naar je partner of een ander apparaat? Ga dan naar **Reis › Delen**, kopieer of download ze daar, en importeer ze op het andere apparaat. Zet een geëxporteerd bestand niet in deze repository.
- **Offline:** open de app na het online zetten één keer met internet. Daarna werkt hij ook zonder verbinding, inclusief de spiekbrief. Met internet laadt hij altijd de nieuwste versie. Komt er een update terwijl de app open staat, dan verschijnt er een melding om te verversen.
- **iPhone:** zet de app eerst op je beginscherm en gebruik hem alleen via dat icoon. Op de iPhone heeft de beginscherm-app een eigen opslag, los van Safari. Importeer je reisschema dus daar.
- **Dagboekfoto's** worden verkleind en alleen op je telefoon bewaard. Ze zitten niet in de back-up: bewaar ze na de reis via **Reis › Dagboek › Download dagboek met foto's**.
- **Back-up:** de app vraagt de browser de gegevens niet zomaar te wissen. Maak toch af en toe een back-up onder **Ik**, zeker voor vertrek. De app herinnert je daar om de twee weken aan.

- **Voortgang** (XP, streak, wat je kent) wordt opgeslagen in de browser van het apparaat waarop je oefent. Je telefoon en je laptop houden daarom elk hun eigen voortgang bij.
- **Stem:** de app gebruikt de Spaanse stemmen van je apparaat en kiest automatisch de meest natuurlijke.
  - Op een computer klinken de stemmen in *Microsoft Edge* het meest menselijk. Daar zitten ook Peruaanse stemmen bij: *Camila* en *Alex*.
  - Op een iPhone ga je naar Instellingen › Toegankelijkheid › Gesproken materiaal › Stemmen › Spaans en download je *Paulina* (Premium of Verbeterd). Zet je telefoon ook niet op stil.
- **Spreken:** dit gebruikt de spraakherkenning van je browser. Het werkt in Safari op de iPhone en in Chrome en Edge, maar niet in de Claude-versie van de app, omdat de microfoon daar niet mag. Kun je even niet praten? Dan sla je de vraag over. Onder **Ik** zet je de spreekvragen in de missie uit.
- **Inhoud aanpassen:** alle inhoud staat in de `data`-bestanden in de map `js`. Daar kun je gewoon regels toevoegen, bijvoorbeeld een nieuwe quizvraag of een nieuwe editie. Verhoog daarna het versienummer in `sw.js`.

## Bestanden

| Bestand | Wat het doet |
| --- | --- |
| `index.html` | De pagina zelf |
| `css/style.css` | Kleuren en vormgeving |
| `js/data-reis.js` | Plekken met weetjes, kaart van Peru, bingo, dagopdrachten, proeflijst, quizvragen en woorden voor de spelletjes |
| `js/data-quiz.js` | Quizvragen met weetjes per editie (Peru, Zuid-Amerika, Spaans & taal) |
| `js/data-spel.js` | Woordenbank voor de spelletjes en de bingokaarten |
| `js/data.js` | Alle inhoud: woordenlijsten, werkwoorden, mini-lessen, luisterverhaaltjes, weekplan, levels, spiekbrief, checklist en paklijst |
| `js/data-mysterie.js` | De Mysteriekamer: zwarte verhalen, Moordoku-puzzels, verhoorzaken, luistermoorden en de vier grote zaken. Laadt pas als je de Mysteriekamer opent |
| `js/app.js` | Missies, spelletjes, overzichten, het reisgedeelte en opslag van je voortgang |
| `sw.js` | Zorgt dat de app offline werkt |
| `icon.png`, `manifest.webmanifest` | Icoon en instellingen voor het beginscherm |

## Samen spelen (versie 7)
Alle spellen voor twee zijn coöperatief: jullie spelen als team, verdienen samen sterren en er is geen winnaar. Een klok is overal optioneel.
- Reisquiz: vragen over de plek waar jullie die dag zijn (of over alle bestemmingen).
- Tekenen en raden, Hoe goed ken je elkaar?, Samen schatten.
- Galgje samen: Nederlands, Spaans voor beginners (3 niveaus) of alle Spaanse woorden, met hulpknoppen.
- Vlaggen & hoofdsteden, Kaartquiz, Hoger of lager (met levens), Wie ben ik?, Woorden uitleggen, Weetjesquiz en Bingo.
- Woordenlijsten om de woorden van de spellen vooraf te bekijken.
- Overal een terugknop; op Android werkt ook de terugknop van de telefoon.

## Grote woordenbank (versie 9)
`js/data-woorden.js` bevat ruim 3.100 Spaans-Nederlandse woorden in 25 categorieën, plus extra Nederlandse woorden. De spellen gebruiken die samen met de bestaande lijsten:
- Woorden uitleggen: ruim 3.300 woorden · Wie ben ik?: ruim 2.100 · Galgje en Tekenen in het Nederlands: ruim 2.100 · Spaans voor beginners: ruim 2.500.
- Hoger of lager: 348 hoogtes en jaartallen · Samen schatten: bijna 390 vragen · Hoe goed ken je elkaar?: 180 vragen.
- Reisquiz: 154 vragen, plus 'raad de plek'- en hoogtevragen en vragen uit je eigen schema.
- Weetjesquiz: nieuwe editie 'Hoogtes & jaartallen' met steeds nieuwe combinaties.
- Nieuwe woorden en vragen komen eerst: pas als alles een keer langs is geweest, begint het opnieuw.

## Mysteriekamer (versie 10)
Een donker blok bovenaan Spelen, met vijf spellen om samen op te lossen (ook in de auto):
- Grote zaken: vier moordzaken van ongeveer twee uur, in tien hoofdstukken, met onderzoek, tussenvragen, een notitieboek en een beschuldiging (wie, hoe, waarom). De app onthoudt waar jullie zijn.
- Luistermoorden: 100 korte zaken. De telefoon kan ze voorlezen met een Nederlandse stem, ook zonder internet.
- Zwarte verhalen: 198 raadsels in 9 reeksen en 3 niveaus, met hints.
- Moordoku: 50 logische puzzels (4×4, 5×5, 6×6). Elke puzzel is door de computer gecontroleerd: er is precies één oplossing.
- Verhoor: 30 zaken met een geheime rol voor de verdachte.
- Voorlezen gebruikt de stem van je telefoon. Op een iPhone klinkt een 'Verbeterde' Nederlandse stem het best (Instellingen › Toegankelijkheid › Gesproken materiaal › Stemmen).

## Nieuw in versie 11
- Luistermoorden in drie reeksen: 100 korte, 30 zware (± 3 minuten voorlezen, 4 à 5 verdachten, met denktijd) en 40 in eenvoudig Spaans (Spaanse stem, Nederlandse tekst eronder).
- Raadseltocht door Peru: per plek een opdracht ter plekke, een raadsel in het Spaans en een weetraadsel, met een doorlopend mysterie. Volgt de volgorde van jullie reisschema.
- Codekraker: twee escape rooms met codes om te kraken.
- Voor in de auto: Kies je eigen avontuur, Wat ben ik? in 5 hints en Hersenkrakers.
- Spelvoortgang overzetten (Ik › Spelvoortgang overzetten): een code die je naar de andere telefoon stuurt. De voortgang wordt samengevoegd, niet overschreven.

## Bronnen en licenties
- Vlaggen: [flag-icons](https://github.com/lipis/flag-icons) (MIT).
- Landnamen: [i18n-iso-countries](https://github.com/michaelwittig/node-i18n-iso-countries) (MIT).
- Kaarten: [world-atlas](https://github.com/topojson/world-atlas) op basis van Natural Earth (publiek domein).

## Nieuw in versie 12
- Alle 198 zwarte verhalen herschreven in echte Black Stories-stijl: een korte, raadselachtige zin op de voorkant en een lang verhaal op de achterkant, met plaats, personen en een samenloop van gebeurtenissen die eindigt bij de dood.
- Voorlezen: een grote knop onder de zin, en bij de oplossing een voorleesbalk (pauze, zin terug, snelheid) waarbij de zin die je hoort oplicht. In de leesmodus kan de voorlezer de oplossing ook laten voorlezen.

## Nieuw in versie 13: meerdere reizen
- **Mijn reizen** (via Reis › Mijn reizen of Ik): elke reis heeft een eigen schema, boekingen, checklist, paklijst, dagboek met foto's, proeflijst, bingo en spotkaart. De app kiest vanzelf de reis die nu bezig is of als eerste komt; na de terugkeer gaat een reis naar het archief en begint de aftelling naar de volgende. Met *Bekijk deze reis* open je een eerdere reis.
- Bestaande Peru-gegevens worden bij het eerste openen automatisch omgezet naar de reis "Peru". Er gaat niets verloren.
- **Reispakketten**: de inhoud per land (thema, taal, zinnen, plekken, weetjes, checklist, paklijst, bingo, noodnummers, tijdzone, valuta) staat in een JSON-bestand dat je importeert bij Mijn reizen. Peru is ingebouwd. Zie `reispakket-voorbeeld.json` voor het formaat. Persoonlijke gegevens horen niet in een pakket: die importeer je per reis onder Reis › Delen.
- **Taal per reis**: Spaans oefenen (missie, route, level) verschijnt alleen bij een reis met Spaans, tenzij je het onder Ik aanzet. Bij andere reizen toont de spiekbrief de zinnen uit het pakket, met uitspraak in die taal.
- **Noodkaart** (Reis › Nood): alarmnummers, BZ Contactcenter, verzekering, contact thuis, medische info en het adres van vandaag.
- **Twee klokken**: thuis en op de bestemming, met tijdsverschil en of bellen naar huis nu handig is.
- **Paklijst-sjablonen**: Basis, Warm, Koud, Trekking, Roadtrip, Stedentrip en eigen sjablonen, plus *Altijd mee* (bijv. GoPro) voor elke reis. Alles aanpasbaar.
- **Dagboek**: nieuw veld *Wat aten we?* en elke dag een andere schrijfvraag.
- **Nieuwe spellen**: *Weet je nog?* (quiz uit jullie eigen dagboek, over alle reizen) en *Spot het onderweg* (4×4-bingo per rit, met dingen uit het land).

### Formaat reispakket (kort)
`type` = `vamos-reispakket`, `id` (kleine letters/streepjes), `naam`, `land`, `vlag`, `titel`, `taal` (bijv. `en`), `taalcode` (bijv. `en-NZ`), `taalnaam`, `thema` {`kleur`, `kleur2`} (worden zo nodig donkerder gemaakt voor leesbaarheid), `tijdzone` (IANA, bijv. `Pacific/Auckland`), `valuta` {`code`, `teken`, `naam`, `koers`}, `alarm` [[naam, nummer]], `plekken` [{`id`, `n`, `lat`, `lon`, `zoek` (regex voor het schema), `weetjes` []}], `zinnen` [{`cat`, `rows` [[zin, vertaling, uitspraak]]}], `opdrachten` [], `eten` [{`cat`, `items` [[id, naam, uitleg]]}], `checklist` [{`cat`, `items` [{`id`, `t`, `w` (weken vooraf), `info`}]}], `paklijst` [{`cat`, `items` []}], `spot` [] (minstens 16 voor de spotkaart), `bingo` {sleutel: {`name`, `items` (minstens 24)}}, `quiz` {plek-id: [[vraag, goed, fout, fout, fout, uitleg]]}.
- `reispakket-oostenrijk.json`: reispakket voor skiën in Oostenrijk (Flachau): complete paklijst, checklist voor de auto, noodnummers, Oostenrijks-Duitse zinnen, eten, pistebingo en spotkaart. Met `"paklijstCompleet": true` start een nieuwe reis met alleen de paklijst uit het pakket (plus je vaste spullen).
- Versie 14: het reispakket Oostenrijk · skiën is ingebouwd (kies het bij Mijn reizen › Nieuwe reis, geen bestand nodig). Bij een Algemene reis vul je in de app zelf land, vlag, tijdzone, alarmnummer en themakleur in. Een nieuwe reis vraagt dus nooit een aanpassing van de app.

## Nieuw in versie 15
- **Boekplan** (Reis › Boekplan): de volgorde waarin jullie boeken, met wat het eerst uitverkoopt bovenaan. Per onderdeel vergelijk je aanbieders; de app streept weg wat niet betrouwbaar genoeg is (score, aantal en recentheid van reviews, creditcard, annuleren, vergunning) en wijst van de rest de goedkoopste aan. "Deze boeken we" zet de keuze bij Geboekt. De drempels zijn aan te passen. Voor Peru staat een plan klaar dat begint met de Salkantay-trek en de bergroute bij Machu Picchu.
- **Automodus** (Spelen of Vandaag): donker scherm, grotere tekst, grote knoppen naar de voorleesspellen en tips tegen wagenziekte.
- **Reisgegevens overzetten**: de overzetcode onder Ik neemt nu ook schema, boekingen, boekplan, dagboekteksten en paklijsten mee en voegt ze samen. Foto's gaan niet mee.
- **Terugblik**: een diavoorstelling uit het dagboek (Reis › Dagboek of Mijn reizen).
