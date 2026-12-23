/* ¡Vamos al Perú! — inhoud voor de samen-spellen */

/* Galgje en tekenen: Nederlandse woorden [woord, emoji] per categorie */
const NL_WORDS = {
  dieren: { name: "Dieren", w: [["lama", "🦙"], ["alpaca", "🦙"], ["condor", "🦅"], ["papegaai", "🦜"], ["aap", "🐒"], ["luiaard", "🦥"], ["kikker", "🐸"], ["slang", "🐍"], ["schildpad", "🐢"], ["pinguin", "🐧"], ["zeeleeuw", "🦭"], ["vlinder", "🦋"], ["kolibrie", "🐦"], ["cavia", "🐹"], ["krokodil", "🐊"], ["olifant", "🐘"], ["giraf", "🦒"], ["paard", "🐴"], ["konijn", "🐰"], ["egel", "🦔"], ["uil", "🦉"], ["walvis", "🐋"], ["dolfijn", "🐬"], ["octopus", "🐙"], ["spin", "🕷️"], ["mier", "🐜"], ["bij", "🐝"], ["koe", "🐄"], ["varken", "🐷"], ["schaap", "🐑"]] },
  eten: { name: "Eten & drinken", w: [["avocado", "🥑"], ["banaan", "🍌"], ["mango", "🥭"], ["ananas", "🍍"], ["aardappel", "🥔"], ["mais", "🌽"], ["tomaat", "🍅"], ["ui", "🧅"], ["knoflook", "🧄"], ["citroen", "🍋"], ["kokosnoot", "🥥"], ["chocolade", "🍫"], ["pannenkoek", "🥞"], ["pizza", "🍕"], ["soep", "🍲"], ["rijst", "🍚"], ["brood", "🍞"], ["kaas", "🧀"], ["ijsje", "🍦"], ["taart", "🎂"], ["koffie", "☕"], ["thee", "🍵"], ["bier", "🍺"], ["wijn", "🍷"], ["vis", "🐟"], ["kip", "🍗"], ["ei", "🥚"], ["honing", "🍯"], ["popcorn", "🍿"], ["druiven", "🍇"]] },
  reizen: { name: "Op reis", w: [["koffer", "🧳"], ["rugzak", "🎒"], ["paspoort", "🛂"], ["vliegtuig", "✈️"], ["trein", "🚆"], ["bus", "🚌"], ["taxi", "🚕"], ["boot", "⛵"], ["fiets", "🚲"], ["tent", "⛺"], ["hotel", "🏨"], ["kaart", "🗺️"], ["kompas", "🧭"], ["camera", "📷"], ["zonnebril", "🕶️"], ["zonnebrand", "🧴"], ["slippers", "🩴"], ["paraplu", "☂️"], ["hoed", "👒"], ["muts", "🧢"], ["sokken", "🧦"], ["tandenborstel", "🪥"], ["zaklamp", "🔦"], ["sleutel", "🔑"], ["geld", "💵"], ["ticket", "🎫"], ["wekker", "⏰"], ["telefoon", "📱"], ["oplader", "🔌"], ["ansichtkaart", "💌"]] },
  natuur: { name: "Natuur", w: [["berg", "⛰️"], ["vulkaan", "🌋"], ["woestijn", "🏜️"], ["strand", "🏖️"], ["oceaan", "🌊"], ["rivier", "🏞️"], ["waterval", "💦"], ["meer", "🛶"], ["jungle", "🌴"], ["boom", "🌳"], ["cactus", "🌵"], ["bloem", "🌸"], ["zon", "☀️"], ["maan", "🌙"], ["ster", "⭐"], ["wolk", "☁️"], ["regenboog", "🌈"], ["sneeuw", "❄️"], ["bliksem", "⚡"], ["vuur", "🔥"], ["steen", "🪨"], ["schelp", "🐚"], ["blad", "🍃"], ["paddenstoel", "🍄"], ["eiland", "🏝️"], ["grot", "🕳️"], ["gletsjer", "🧊"], ["zonsondergang", "🌅"], ["wind", "💨"], ["mist", "🌫️"]] },
  dingen: { name: "Dingen & doen", w: [["gitaar", "🎸"], ["trommel", "🥁"], ["fluit", "🪈"], ["ballon", "🎈"], ["cadeau", "🎁"], ["kaars", "🕯️"], ["bril", "👓"], ["horloge", "⌚"], ["schaar", "✂️"], ["potlood", "✏️"], ["boek", "📖"], ["bal", "⚽"], ["fietsen", "🚴"], ["zwemmen", "🏊"], ["dansen", "💃"], ["slapen", "😴"], ["lachen", "😂"], ["koken", "🍳"], ["lezen", "📚"], ["klimmen", "🧗"], ["wandelen", "🥾"], ["zingen", "🎤"], ["vissen", "🎣"], ["schilderen", "🎨"], ["fotograferen", "📸"], ["douchen", "🚿"], ["huilen", "😢"], ["winkelen", "🛍️"], ["kamperen", "🏕️"], ["surfen", "🏄"]] }
};

/* Spaans voor beginners [spaans, nederlands, emoji] — korte woorden die je echt nodig hebt */
const ES_BASIC = {
  makkelijk: [["sol", "zon", "☀️"], ["mar", "zee", "🌊"], ["pan", "brood", "🍞"], ["té", "thee", "🍵"], ["sal", "zout", "🧂"], ["agua", "water", "💧"], ["casa", "huis", "🏠"], ["gato", "kat", "🐱"], ["perro", "hond", "🐶"], ["vino", "wijn", "🍷"], ["café", "koffie", "☕"], ["leche", "melk", "🥛"], ["queso", "kaas", "🧀"], ["pollo", "kip", "🍗"], ["arroz", "rijst", "🍚"], ["fruta", "fruit", "🍎"], ["sopa", "soep", "🍲"], ["mapa", "kaart", "🗺️"], ["tren", "trein", "🚆"], ["bus", "bus", "🚌"], ["taxi", "taxi", "🚕"], ["hola", "hallo", "👋"], ["sí", "ja", "👍"], ["no", "nee", "👎"], ["uno", "een", "1️⃣"], ["dos", "twee", "2️⃣"], ["tres", "drie", "3️⃣"], ["luna", "maan", "🌙"], ["flor", "bloem", "🌸"], ["mesa", "tafel", "🍽️"], ["cama", "bed", "🛏️"], ["baño", "wc", "🚻"], ["llama", "lama", "🦙"], ["mono", "aap", "🐒"], ["río", "rivier", "🏞️"], ["lago", "meer", "🛶"], ["día", "dag", "📅"], ["hora", "uur", "⏰"], ["frío", "koud", "🥶"], ["calor", "warmte", "🥵"]],
  normaal: [["playa", "strand", "🏖️"], ["calle", "straat", "🛣️"], ["cuenta", "rekening", "🧾"], ["dinero", "geld", "💵"], ["tienda", "winkel", "🏪"], ["mercado", "markt", "🛒"], ["comida", "eten", "🍽️"], ["cerveza", "bier", "🍺"], ["huevo", "ei", "🥚"], ["papa", "aardappel", "🥔"], ["maíz", "maïs", "🌽"], ["carne", "vlees", "🥩"], ["pescado", "vis", "🐟"], ["helado", "ijsje", "🍦"], ["naranja", "sinaasappel", "🍊"], ["plátano", "banaan", "🍌"], ["montaña", "berg", "⛰️"], ["nieve", "sneeuw", "❄️"], ["lluvia", "regen", "🌧️"], ["viento", "wind", "💨"], ["árbol", "boom", "🌳"], ["pájaro", "vogel", "🐦"], ["caballo", "paard", "🐴"], ["mochila", "rugzak", "🎒"], ["maleta", "koffer", "🧳"], ["boleto", "kaartje", "🎫"], ["avión", "vliegtuig", "✈️"], ["barco", "boot", "⛵"], ["puerta", "deur", "🚪"], ["llave", "sleutel", "🔑"], ["toalla", "handdoek", "🛁"], ["iglesia", "kerk", "⛪"], ["médico", "dokter", "🧑‍⚕️"], ["farmacia", "apotheek", "💊"], ["amigo", "vriend", "🤝"], ["noche", "nacht", "🌃"], ["mañana", "morgen", "🌅"], ["hambre", "honger", "😋"], ["cansado", "moe", "😴"], ["caliente", "heet", "♨️"]],
  moeilijk: [["desayuno", "ontbijt", "🥐"], ["almuerzo", "lunch", "🥪"], ["cena", "avondeten", "🍝"], ["aguacate", "avocado", "🥑"], ["zanahoria", "wortel", "🥕"], ["cebolla", "ui", "🧅"], ["manzana", "appel", "🍎"], ["fresa", "aardbei", "🍓"], ["mariposa", "vlinder", "🦋"], ["tortuga", "schildpad", "🐢"], ["serpiente", "slang", "🐍"], ["volcán", "vulkaan", "🌋"], ["desierto", "woestijn", "🏜️"], ["cascada", "waterval", "💦"], ["estrella", "ster", "⭐"], ["paraguas", "paraplu", "☂️"], ["sombrero", "hoed", "👒"], ["zapatos", "schoenen", "👟"], ["camiseta", "T-shirt", "👕"], ["aeropuerto", "vliegveld", "🛫"], ["estación", "station", "🚉"], ["habitación", "kamer", "🛏️"], ["ducha", "douche", "🚿"], ["almohada", "kussen", "🛌"], ["izquierda", "links", "⬅️"], ["derecha", "rechts", "➡️"], ["cerca", "dichtbij", "📍"], ["lejos", "ver weg", "🔭"], ["barato", "goedkoop", "🏷️"], ["caro", "duur", "💰"], ["despacio", "langzaam", "🐌"], ["rápido", "snel", "⚡"], ["cuchara", "lepel", "🥄"], ["tenedor", "vork", "🍴"], ["botella", "fles", "🍾"], ["ventana", "raam", "🪟"], ["guitarra", "gitaar", "🎸"], ["fotografía", "foto", "📸"], ["sendero", "pad", "🥾"], ["puente", "brug", "🌉"]]
};

/* Hoofdsteden (Nederlandse namen). Alleen landen uit de vlaggen-edities, geen betwiste gevallen. */
const CAPITALS = { AR: "Buenos Aires", BO: "Sucre (regering in La Paz)", BR: "Brasília", CL: "Santiago", CO: "Bogotá", EC: "Quito", PE: "Lima", UY: "Montevideo", VE: "Caracas", MX: "Mexico-Stad", CU: "Havana", US: "Washington D.C.", CA: "Ottawa", JM: "Kingston", NL: "Amsterdam", BE: "Brussel", DE: "Berlijn", FR: "Parijs", GB: "Londen", IE: "Dublin", ES: "Madrid", PT: "Lissabon", IT: "Rome", CH: "Bern", AT: "Wenen", DK: "Kopenhagen", NO: "Oslo", SE: "Stockholm", FI: "Helsinki", PL: "Warschau", GR: "Athene", TR: "Ankara", RU: "Moskou", UA: "Kyiv", CZ: "Praag", HU: "Boedapest", HR: "Zagreb", IS: "Reykjavik", CN: "Peking", JP: "Tokio", KR: "Seoul", IN: "New Delhi", ID: "Jakarta", TH: "Bangkok", VN: "Hanoi", PH: "Manilla", AU: "Canberra", NZ: "Wellington", ZA: "Pretoria (ook Kaapstad en Bloemfontein)", EG: "Caïro", MA: "Rabat", NG: "Abuja", KE: "Nairobi", ET: "Addis Abeba", GH: "Accra", SA: "Riyad", IR: "Teheran", IQ: "Bagdad", AE: "Abu Dhabi", PK: "Islamabad", NP: "Kathmandu", SG: "Singapore", MY: "Kuala Lumpur",
  GY: "Georgetown", PY: "Asunción", SR: "Paramaribo", GT: "Guatemala-Stad", BZ: "Belmopan", HN: "Tegucigalpa", SV: "San Salvador", NI: "Managua", CR: "San José", PA: "Panama-Stad", DO: "Santo Domingo", HT: "Port-au-Prince", BS: "Nassau", BB: "Bridgetown", TT: "Port of Spain", AG: "Saint John's", DM: "Roseau", GD: "Saint George's", KN: "Basseterre", LC: "Castries", VC: "Kingstown",
  AL: "Tirana", AD: "Andorra la Vella", BY: "Minsk", BA: "Sarajevo", BG: "Sofia", CY: "Nicosia", EE: "Tallinn", LV: "Riga", LI: "Vaduz", LT: "Vilnius", LU: "Luxemburg", MT: "Valletta", MD: "Chisinau", MC: "Monaco", ME: "Podgorica", MK: "Skopje", RO: "Boekarest", SM: "San Marino", RS: "Belgrado", SK: "Bratislava", SI: "Ljubljana", GE: "Tbilisi", AM: "Jerevan", AZ: "Bakoe" };

/* Samen schatten: [vraag, antwoord, eenheid, weetje, soort] — soort "j" = jaartal */
const SCHAT = [
  ["Hoe hoog ligt Cusco?", 3400, "meter", "Cusco ligt op zo'n 3.400 meter. Neem de eerste dag rustig aan en drink coca-thee.", ""],
  ["Hoe hoog ligt Machu Picchu?", 2430, "meter", "Machu Picchu ligt lager dan Cusco, op ongeveer 2.430 meter.", ""],
  ["Hoe hoog is de Salkantay?", 6271, "meter", "De Salkantay is 6.271 meter hoog. Jullie pas ligt op zo'n 4.600 meter.", ""],
  ["Hoe hoog ligt het Titicacameer?", 3812, "meter", "Het Titicacameer ligt op ongeveer 3.812 meter: het hoogste bevaarbare meer ter wereld.", ""],
  ["Hoe hoog is de Huascarán, de hoogste berg van Peru?", 6768, "meter", "De Huascarán is 6.768 meter hoog.", ""],
  ["Hoe diep is de Colca Canyon?", 3270, "meter", "Met zo'n 3.270 meter is de Colca bijna twee keer zo diep als de Grand Canyon.", ""],
  ["Hoe hoog is de vulkaan El Misti bij Arequipa?", 5822, "meter", "El Misti is 5.822 meter hoog en nog steeds actief.", ""],
  ["Hoe hoog is de Mount Everest?", 8849, "meter", "De Everest is 8.849 meter hoog.", ""],
  ["Hoe hoog is de Aconcagua, de hoogste berg van Zuid-Amerika?", 6961, "meter", "De Aconcagua in Argentinië is 6.961 meter: de hoogste berg buiten Azië.", ""],
  ["Hoe hoog is de Eiffeltoren (met antenne)?", 330, "meter", "De Eiffeltoren is ongeveer 330 meter hoog.", ""],
  ["Hoe hoog is de Ángel-waterval in Venezuela?", 979, "meter", "Met 979 meter is dit de hoogste waterval ter wereld.", ""],
  ["Hoe lang is de Amazone?", 6400, "kilometer", "De Amazone is ongeveer 6.400 kilometer lang. Hij ontspringt in de Peruaanse Andes.", ""],
  ["Hoeveel kilometer is het in vogelvlucht van Amsterdam naar Lima?", 10500, "kilometer", "Het is zo'n 10.500 kilometer: ongeveer 13 uur vliegen.", ""],
  ["Hoeveel kilometer is het over de weg van Lima naar Cusco?", 1100, "kilometer", "Het is ongeveer 1.100 kilometer, met de bus zo'n 20 uur of langer.", ""],
  ["Hoe lang is de klassieke Inca Trail naar Machu Picchu?", 42, "kilometer", "De klassieke Inca Trail is ongeveer 42 kilometer, verdeeld over vier dagen.", ""],
  ["Hoe lang was het wegennet van de Inca's in totaal?", 30000, "kilometer", "Het Qhapaq Ñan was zo'n 30.000 kilometer lang en staat op de UNESCO-lijst.", ""],
  ["Hoeveel miljoen mensen wonen er in Peru?", 34, "miljoen", "Peru heeft ongeveer 34 miljoen inwoners.", ""],
  ["Hoeveel miljoen mensen wonen er in (groot) Lima?", 10, "miljoen", "In en rond Lima woont bijna een derde van alle Peruanen: zo'n 10 tot 11 miljoen mensen.", ""],
  ["Hoeveel miljoen mensen wonen er in Nederland?", 18, "miljoen", "Nederland heeft ongeveer 18 miljoen inwoners.", ""],
  ["Hoeveel keer past Nederland in Peru?", 31, "keer", "Peru is ongeveer 31 keer zo groot als Nederland.", ""],
  ["Hoeveel landen heeft Zuid-Amerika?", 12, "landen", "Zuid-Amerika heeft 12 onafhankelijke landen. Frans-Guyana hoort bij Frankrijk.", ""],
  ["Hoeveel soorten aardappelen zijn er in Peru?", 3000, "soorten", "Peru heeft rond de 3.000 aardappelsoorten: de aardappel komt oorspronkelijk uit de Andes.", ""],
  ["Hoeveel vogelsoorten leven er in Peru?", 1850, "soorten", "Peru heeft ongeveer 1.850 vogelsoorten, een van de meeste ter wereld.", ""],
  ["Hoeveel vogelsoorten leven er in Nationaal Park Manu?", 1000, "soorten", "In Manu leven ongeveer 1.000 vogelsoorten: zo'n 10% van alle vogelsoorten ter wereld.", ""],
  ["Hoe groot is Nationaal Park Manu?", 17000, "km²", "Manu is ongeveer 17.000 km²: bijna half zo groot als Nederland.", ""],
  ["Hoeveel miljoen cavia's (cuy) eten Peruanen per jaar?", 65, "miljoen", "Peruanen eten naar schatting zo'n 65 miljoen cavia's per jaar.", ""],
  ["Wat is de spanwijdte van een Andescondor?", 320, "cm", "Een condor heeft een spanwijdte tot ongeveer 3,2 meter.", ""],
  ["Hoeveel weegt een volwassen alpaca?", 65, "kilo", "Een alpaca weegt ongeveer 55 tot 75 kilo. Een lama is ongeveer twee keer zo zwaar.", ""],
  ["Hoe lang is de kolibrie van de Nazca-lijnen?", 93, "meter", "De kolibrie in de woestijn is ongeveer 93 meter lang. Je ziet hem pas goed vanuit de lucht.", ""],
  ["Hoeveel miljoen mensen spreken Quechua in Peru?", 4, "miljoen", "Zo'n 4 miljoen Peruanen spreken Quechua, de taal van de Inca's.", ""],
  ["In welk jaar werd Machu Picchu ongeveer gebouwd?", 1450, "", "Machu Picchu werd rond 1450 gebouwd, onder Inca-heerser Pachacútec.", "j"],
  ["In welk jaar maakte Hiram Bingham Machu Picchu wereldberoemd?", 1911, "", "In 1911 bracht Bingham Machu Picchu onder de aandacht. Boeren in de buurt kenden het al lang.", "j"],
  ["In welk jaar werd Peru onafhankelijk?", 1821, "", "Op 28 juli 1821 werd de onafhankelijkheid uitgeroepen. Dat is nog steeds de nationale feestdag.", "j"],
  ["In welk jaar trokken de Spanjaarden Cusco binnen?", 1533, "", "In 1533 trok Pizarro Cusco binnen. Twee jaar later stichtte hij Lima.", "j"],
  ["In welk jaar kwam Columbus in Amerika aan?", 1492, "", "In 1492 kwam Columbus aan in het Caribisch gebied.", "j"],
  ["In welk jaar zette de eerste mens voet op de maan?", 1969, "", "Neil Armstrong liep in juli 1969 op de maan.", "j"],
  ["In welk jaar viel de Berlijnse Muur?", 1989, "", "De Muur viel op 9 november 1989.", "j"],
  ["In welk jaar werd de VOC opgericht?", 1602, "", "De Verenigde Oost-Indische Compagnie werd in 1602 opgericht.", "j"],
  ["In welk jaar werd Machu Picchu een van de nieuwe zeven wereldwonderen?", 2007, "", "In 2007 werd Machu Picchu gekozen tot een van de nieuwe zeven wereldwonderen.", "j"],
  ["Hoeveel minuten duurt de trein van Ollantaytambo naar Aguas Calientes ongeveer?", 90, "minuten", "De trein doet er ongeveer anderhalf uur over en volgt de Urubamba door een smalle kloof.", ""]
];

/* Hoe goed ken je elkaar? {X} = de speler over wie de vraag gaat */
const KEN = [
  ["Wat zou {X} als eerste proeven op een Peruaanse markt?", ["Vers fruit", "Ceviche", "Cavia (cuy)", "Een empanada"]],
  ["Wat vindt {X} het spannendst aan deze reis?", ["De hoogte", "De jungle", "Het eten", "Spaans praten"]],
  ["Wat neemt {X} zeker te veel mee?", ["Kleding", "Snacks", "Opladers en kabels", "Medicijnen"]],
  ["Hoe reageert {X} op een vertraagde bus?", ["Rustig een boek pakken", "Meteen een snack", "Slapen", "Mopperen"]],
  ["Welk souvenir koopt {X} het eerst?", ["Een alpaca-trui", "Een lama-knuffel", "Koffie of chocola", "Een chullo-muts"]],
  ["Wat is het lievelingsontbijt van {X}?", ["Brood met beleg", "Eieren", "Yoghurt met fruit", "Alleen koffie"]],
  ["Wat doet {X} op een vrije middag?", ["Slapen", "Rondlopen en ontdekken", "Op een terras zitten", "Sporten"]],
  ["Welk dier wil {X} het liefst zien?", ["Een condor", "Een luiaard", "Een jaguar", "Een roze dolfijn"]],
  ["Wat zou {X} nooit eten?", ["Cavia", "Hart van een koe (anticucho)", "Insecten", "Rauwe vis"]],
  ["Hoe laat wil {X} het liefst opstaan op vakantie?", ["Voor 6 uur", "Rond 7 uur", "Rond 9 uur", "Zo laat mogelijk"]],
  ["Wat zegt {X} als eerste in het Spaans tegen een gids?", ["¡Hola!", "¿Cómo estás?", "Una foto, por favor", "No entiendo"]],
  ["Wat maakt {X} het meest chagrijnig?", ["Honger", "Kou", "Weinig slaap", "Wachten"]],
  ["Welke film of serie kijkt {X} het liefst onderweg?", ["Iets spannends", "Iets grappigs", "Een documentaire", "Niets, liever uit het raam kijken"]],
  ["Wat is de favoriete drank van {X} na een lange dag?", ["Bier", "Wijn", "Pisco sour", "Thee"]],
  ["Wat vergeet {X} het vaakst?", ["Zonnebrand", "Water", "Een jas", "De telefoon"]],
  ["Wat doet {X} als eerste in een nieuwe hotelkamer?", ["Op bed ploffen", "Wifi checken", "Uitpakken", "Naar het uitzicht kijken"]],
  ["Welke rol heeft {X} tijdens de reis?", ["De planner", "De fotograaf", "De snack-bewaker", "De navigator"]],
  ["Waar zou {X} het liefst een week extra blijven?", ["Cusco", "De jungle", "Bij het strand", "In de bergen"]],
  ["Wat is het grootste talent van {X} op reis?", ["Overal kunnen slapen", "De weg vinden", "Afdingen", "Iedereen aan het lachen maken"]],
  ["Hoeveel foto's maakt {X} per dag?", ["Minder dan 10", "10 tot 50", "50 tot 200", "Meer dan 200"]],
  ["Wat is de lievelingskleur van {X}?", ["Blauw", "Groen", "Rood of roze", "Zwart, wit of grijs"]],
  ["Welk seizoen vindt {X} het fijnst?", ["Lente", "Zomer", "Herfst", "Winter"]],
  ["Wat zou {X} kiezen als superkracht?", ["Vliegen", "Teleporteren", "Alle talen spreken", "Onzichtbaar worden"]],
  ["Wat eet {X} het liefst als avondeten?", ["Pasta", "Iets met rijst", "Een burger", "Iets vegetarisch"]],
  ["Welke van deze activiteiten kiest {X} als eerste?", ["Paragliden", "Mountainbiken", "Een kookworkshop", "Een massage"]],
  ["Hoe pakt {X} de koffer in?", ["Dagen van tevoren, met lijstje", "De avond ervoor", "Op het laatste moment", "Laat het de ander doen"]],
  ["Wat vindt {X} het mooiste moment van de dag?", ["Zonsopgang", "Ontbijt", "De middag", "Zonsondergang"]],
  ["Waar zou {X} het liefst wonen?", ["In een grote stad", "Aan zee", "In de bergen", "Op het platteland"]],
  ["Wat neemt {X} mee naar een onbewoond eiland?", ["Een mes", "Een boek", "Muziek", "De ander"]],
  ["Waar kijkt {X} het meest naar uit na de reis?", ["Het eigen bed", "Nederlands eten", "Vrienden en familie", "De foto's bekijken"]]
];

/* Reisfeitjes per bestemming: [vraag, juist, fout, fout, fout, weetje]. Sleutels = PLACES-id's. */
const REIS_Q = {
  lima: [
    ["Wie stichtte Lima in 1535?", "Francisco Pizarro", "Simón Bolívar", "Christoffel Columbus", "Atahualpa", "Pizarro noemde Lima de 'Ciudad de los Reyes': Stad van de Koningen."],
    ["Hoe heet het sap waarin ceviche marineert?", "Leche de tigre", "Chicha morada", "Pisco sour", "Inca Kola", "Leche de tigre, tijgermelk, drink je ook los als opkikker."],
    ["Aan welke oceaan ligt Lima?", "De Grote Oceaan", "De Atlantische Oceaan", "De Indische Oceaan", "De Caribische Zee", "Lima ligt aan de Grote of Stille Oceaan, met kliffen langs de kust."],
    ["In welke wijk van Lima ligt het Parque del Amor op de kliffen?", "Miraflores", "Barranco", "San Isidro", "Callao", "Miraflores is de wijk met parken op de kliffen en uitzicht op surfers."],
    ["Hoe heet de lage motregen en mist die vaak boven Lima hangt?", "Garúa", "Neblina dulce", "Friaje", "El Niño", "Het regent bijna nooit in Lima, maar de garúa maakt het vaak grijs."],
    ["Wat is Huaca Pucllana in Miraflores?", "Een piramide van leemstenen van vóór de Inca's", "Een Spaanse kathedraal", "Een moderne voetbalstadion", "Een vismarkt", "Huaca Pucllana werd zo'n 1.500 jaar geleden gebouwd, ruim vóór de Inca's."]
  ],
  huacachina: [
    ["Wat is Huacachina?", "Een oase met een lagune in de woestijn", "Een vulkaan", "Een eiland voor de kust", "Een Inca-ruïne", "Het oase-dorpje ligt tussen hoge zandduinen, vlak bij de stad Ica."],
    ["Welke sporten doe je op de duinen bij Huacachina?", "Sandboarden en buggy rijden", "Skiën en sleeën", "Raften en kajakken", "Surfen en zeilen", "Met een buggy de duinen op en met een plank naar beneden."],
    ["Waar staat de regio Ica om bekend?", "Pisco en wijn", "Koffie en cacao", "Zilver en goud", "Bananen", "Rond Ica liggen veel bodega's waar pisco wordt gestookt."],
    ["Welke legende hoort bij de lagune?", "Een prinses die een zeemeermin werd", "Een draak die het water bewaakt", "Een Inca-koning die er zijn goud verstopte", "Een condor die het meer maakte", "Volgens de legende verdween een prinses in de lagune en werd ze een zeemeermin."],
    ["Welke eilanden bij Paracas heten ook wel de 'Galápagos van de armen'?", "De Islas Ballestas", "De Islas Uros", "De Islas Malvinas", "De Islas Lobos", "Je ziet er zeeleeuwen, Humboldtpinguïns en duizenden vogels."],
    ["Welke pinguïn kun je bij Paracas zien?", "De Humboldtpinguïn", "De keizerspinguïn", "De koningspinguïn", "De adeliepinguïn", "De Humboldtpinguïn leeft langs de koude kust van Peru en Chili."]
  ],
  arequipa: [
    ["Waarom heet Arequipa 'La Ciudad Blanca'?", "De gebouwen zijn van wit vulkanisch gesteente", "Er ligt altijd sneeuw", "Alle huizen zijn wit geverfd", "Vanwege de zoutvlakten", "Het witte gesteente heet sillar en komt van de vulkanen rond de stad."],
    ["Welke vulkaan torent boven Arequipa uit?", "El Misti", "Cotopaxi", "Chimborazo", "Villarrica", "El Misti is 5.822 meter hoog en heeft een bijna perfecte kegelvorm."],
    ["Welk klooster in Arequipa is een stad in de stad?", "Santa Catalina", "San Francisco", "Santo Domingo", "La Merced", "Het Monasterio de Santa Catalina is zo groot dat het straatjes heeft."],
    ["Wie is 'Juanita' in Arequipa?", "Een Inca-meisje dat als ijsmummie werd gevonden", "De beschermheilige van de stad", "Een beroemde zangeres", "Een lama in de dierentuin", "Juanita werd in 1995 gevonden op de vulkaan Ampato."],
    ["Wat is queso helado uit Arequipa?", "Een soort ijs", "Gegrilde kaas", "Een kaassoep", "Een kaasbroodje", "Ondanks de naam 'bevroren kaas' zit er geen kaas in: het is romig ijs met kaneel."],
    ["Wat is rocoto relleno?", "Een gevulde pittige paprika", "Een zoete pannenkoek", "Een gefrituurde vis", "Een maïsdrankje", "De rocoto is een pittige rode peper, gevuld met gehakt en kaas."]
  ],
  colca: [
    ["Welke grote vogel zie je bij de Cruz del Cóndor?", "De Andescondor", "De harpij-arend", "De flamingo", "De pelikaan", "De condors vliegen 's ochtends mee op de warme lucht uit de canyon."],
    ["Hoe diep is de Colca Canyon vergeleken met de Grand Canyon?", "Bijna twee keer zo diep", "Even diep", "Half zo diep", "Tien keer zo diep", "De Colca is zo'n 3.270 meter diep."],
    ["Wat zie je langs de hellingen van de Colca-vallei?", "Eeuwenoude landbouwterrassen", "Wijngaarden", "Theeplantages", "Rijstvelden", "De terrassen werden al vóór de Inca's aangelegd, en worden nog steeds gebruikt."],
    ["Welk dier, familie van de lama, zie je onderweg naar de Colca in het wild?", "De vicuña", "De kameel", "De tapir", "Het hert", "De vicuña heeft de fijnste wol ter wereld en leeft in het wild op de hoogvlakte."],
    ["Waar kun je in Chivay lekker opwarmen?", "In warmwaterbronnen", "In een sauna in een grot", "Bij een vulkaankrater", "In een kas", "De warme bronnen van La Calera liggen vlak bij Chivay."],
    ["Hoe hoog ligt het uitzichtpunt Patapampa onderweg?", "Bijna 4.900 meter", "Ongeveer 2.000 meter", "Ongeveer 3.000 meter", "Meer dan 6.000 meter", "Bij Patapampa liggen veel steenmannetjes en zie je een rij vulkanen."]
  ],
  cusco: [
    ["Van welk rijk was Cusco de hoofdstad?", "Het Inca-rijk", "Het Azteken-rijk", "Het Maya-rijk", "Het Spaanse rijk", "Cusco was het centrum van een rijk dat zich uitstrekte van Ecuador tot Chili."],
    ["Wat betekent Qosqo, de Quechua-naam van Cusco?", "Navel", "Hart", "Zon", "Berg", "Cusco werd gezien als de navel van de wereld."],
    ["Wat bouwden de Spanjaarden bovenop de Qorikancha, de zonnetempel?", "Een klooster en kerk", "Een paleis", "Een markt", "Een fort", "Het klooster van Santo Domingo staat op de Inca-muren, die bij aardbevingen bleven staan."],
    ["Hoeveel hoeken heeft de beroemde steen in de Hatun Rumiyoc-straat?", "12", "8", "16", "24", "De steen past zonder cement precies tussen de andere stenen."],
    ["Welk Inca-feest wordt elk jaar op 24 juni in Cusco gevierd?", "Inti Raymi, het zonnefeest", "Carnaval", "Día de los Muertos", "Qoyllur Rit'i", "Inti Raymi viert de zonnewende met een groot spektakel bij Sacsayhuamán."],
    ["Hoe heet de grote Inca-vesting boven Cusco?", "Sacsayhuamán", "Ollantaytambo", "Choquequirao", "Kuélap", "De muren hebben stenen van meer dan 100 ton."]
  ],
  "manu-nevel": [
    ["Wat is de nationale vogel van Peru, die je in het nevelwoud kunt zien?", "De rotshaan (gallito de las rocas)", "De condor", "De kolibrie", "De toekan", "Het mannetje is fel oranjerood en danst om vrouwtjes te lokken."],
    ["Waarom is het uitzichtpunt Tres Cruces beroemd?", "De zonsopkomst boven de wolken van de jungle", "Een oude Inca-tempel", "Een waterval", "Een gouden kruis", "Bij goed weer zie je de zon opkomen boven een zee van wolken."],
    ["Welke bloemen groeien er veel in het nevelwoud?", "Orchideeën", "Tulpen", "Rozen", "Zonnebloemen", "Peru heeft duizenden soorten orchideeën, veel daarvan in het nevelwoud."],
    ["Welk feest viert Paucartambo elk jaar in juli?", "De Virgen del Carmen", "Inti Raymi", "Carnaval", "Kerstmis", "Met dansers in kleurrijke maskers wordt de beschermheilige gevierd."],
    ["Wat zijn de chullpa's van Ninamarca?", "Oude grafkamers in de vorm van torens", "Waterputten", "Graanschuren van de Spanjaarden", "Uitkijktorens van de Inca's", "In de ronde torens werden doden begraven, nog vóór de Inca's."],
    ["Waarom heet het een nevelwoud?", "De bomen staan bijna altijd in de wolken", "Het is er altijd donker", "Er hangt rook van vulkanen", "Het regent er nooit", "De wolken leveren vocht voor mossen, varens en orchideeën."]
  ],
  manu: [
    ["Sinds wanneer staat Manu op de UNESCO-werelderfgoedlijst?", "1987", "1950", "2001", "2015", "Manu is een van de rijkste natuurgebieden ter wereld."],
    ["Welke grote otter leeft in de rivieren van Manu?", "De reuzenotter", "De zeeotter", "De Europese otter", "De zwarte otter", "Reuzenotters worden bijna 2 meter lang en leven in familiegroepen."],
    ["Wat is een collpa?", "Een kleiwand waar papegaaien en ara's klei eten", "Een boomhut", "Een soort kano", "Een junglelodge", "De klei helpt de vogels om giftige stoffen uit hun eten te verwerken."],
    ["Welke rivier stroomt door het laagland van Manu?", "De Madre de Dios", "De Urubamba", "De Orinoco", "De Paraná", "De Madre de Dios stroomt uiteindelijk via Bolivia en Brazilië naar de Amazone."],
    ["Welk groot zoogdier met een korte slurf leeft in Manu?", "De tapir", "De olifant", "De neushoorn", "Het nijlpaard", "De tapir is het grootste landzoogdier van Zuid-Amerika."],
    ["Welke grote katachtige leeft in Manu?", "De jaguar", "De leeuw", "De tijger", "Het jachtluipaard", "Met geluk zie je een jaguar zonnen op een zandbank langs de rivier."]
  ],
  pisac: [
    ["Waar is Pisac vooral bekend om?", "Inca-ruïnes met terrassen en een markt", "Een vulkaan", "Een zoutmeer", "Een kathedraal", "Boven het dorp liggen indrukwekkende terrassen, beneden is de markt."],
    ["In welke vallei ligt Pisac?", "De Heilige Vallei", "De Colca-vallei", "De Kolibrie-vallei", "De Maanvallei", "De Heilige Vallei van de Inca's loopt van Pisac tot Ollantaytambo."],
    ["Welke rivier stroomt door de Heilige Vallei?", "De Urubamba", "De Amazone", "De Rímac", "De Madre de Dios", "Hoger stroomopwaarts heet de rivier Vilcanota."],
    ["Wat vind je in de rotswand tegenover de ruïnes van Pisac?", "Honderden oude graven", "Een grote waterval", "Rotstekeningen van lama's", "Een zilvermijn", "Het is een van de grootste begraafplaatsen van de Inca's."],
    ["Wat koop je typisch op de markt van Pisac?", "Weefsels en handwerk", "Elektronica", "Vers zeefruit", "Wijn", "Je vindt er alpacawol, keramiek en zilveren sieraden."],
    ["Waarvoor gebruikten de Inca's de terrassen?", "Landbouw op steile hellingen", "Om op te slapen", "Als tribune bij feesten", "Als verdedigingsmuur tegen water", "De terrassen houden water en warmte vast, zodat er hoog in de bergen gewassen groeien."]
  ],
  maras: [
    ["Wat zie je bij Moray?", "Grote ronde terrassen in een kuil", "Een rij vulkanen", "Een paleis van goud", "Een zoutmeer", "Mogelijk was Moray een proeftuin: onder en boven verschilt de temperatuur flink."],
    ["Wat wordt er gewonnen bij Maras?", "Zout", "Zilver", "Koffie", "Goud", "Duizenden zoutpannetjes worden gevuld met water uit een zoute bron."],
    ["Wie werkt in de zoutpannen van Maras?", "Lokale families, elk met eigen pannetjes", "Een staatsbedrijf", "Toeristen", "Monniken", "De pannetjes gaan van generatie op generatie over."],
    ["Sinds wanneer wordt er zout gewonnen bij Maras?", "Al van vóór de Inca's", "Sinds de jaren 70", "Sinds de Spanjaarden kwamen", "Sinds 2000", "Het zout wordt al eeuwenlang op dezelfde manier gewonnen."],
    ["Waarom denkt men dat Moray een proeftuin was?", "Op elke ring is het klimaat anders", "Er werden zaden gevonden van de hele wereld", "Er staat een Inca-handleiding in de stenen", "Het ligt naast een school", "Het temperatuurverschil tussen de onderste en bovenste ring kan oplopen tot ruim 10 graden."],
    ["Welke kleur heeft het zout van Maras vaak naast wit?", "Roze", "Blauw", "Groen", "Zwart", "Je kunt het roze zout uit Maras als souvenir kopen."]
  ],
  rainbow: [
    ["Waar komen de kleuren van Rainbow Mountain vandaan?", "Verschillende mineralen in het gesteente", "Verf van de lokale bevolking", "Bloemen die op de berg groeien", "Weerkaatsing van het licht", "IJzer geeft rood, koper groen en zwavel geel."],
    ["Hoe heet Rainbow Mountain in het Quechua?", "Vinicunca", "Machu Picchu", "Huayna Picchu", "Ausangate", "Vinicunca ligt op zo'n 5.000 meter hoogte."],
    ["Waarom is Rainbow Mountain pas sinds een paar jaar bekend?", "Er lag lang sneeuw en ijs op", "Het was verboden terrein", "De berg is pas ontstaan", "Er was geen weg naartoe", "Pas toen de sneeuw grotendeels verdween, werden de kleuren goed zichtbaar."],
    ["Welke hoge besneeuwde berg zie je vaak bij Rainbow Mountain?", "Ausangate", "Aconcagua", "Kilimanjaro", "Salkantay", "De Ausangate is ruim 6.300 meter hoog en heilig voor de lokale bevolking."],
    ["Welke vallei ligt naast Rainbow Mountain?", "De Red Valley", "De Heilige Vallei", "De Colca-vallei", "Death Valley", "De Red Valley is helemaal roodgekleurd door ijzerhoudend gesteente."],
    ["Wat helpt het meest tegen hoogteziekte?", "Langzaam lopen en veel water drinken", "Hard lopen", "Alcohol drinken", "Weinig eten en drinken", "Neem de tijd, drink water of coca-thee en ga omlaag als het niet gaat."]
  ],
  salkantay: [
    ["Hoe hoog is de Salkantay?", "Ongeveer 6.270 meter", "Ongeveer 4.000 meter", "Ongeveer 5.000 meter", "Ongeveer 8.000 meter", "De Salkantay is de op een na hoogste berg in de regio Cusco."],
    ["Wat betekent Salkantay ongeveer?", "Wilde berg", "Gouden berg", "Oude berg", "Rode berg", "De naam komt van het Quechua-woord voor wild of ontembaar."],
    ["Welke kleur heeft het Humantay-meer?", "Turquoise", "Rood", "Zwart", "Geel", "Het gletsjerwater geeft het meer zijn felle kleur."],
    ["Hoe hoog is de Salkantay-pas ongeveer?", "4.600 meter", "2.600 meter", "3.400 meter", "5.900 meter", "Het hoogste punt van de trek ligt rond de 4.600 meter."],
    ["Waar eindigt de Salkantay-trek?", "Bij Machu Picchu", "In Lima", "Bij het Titicacameer", "In Arequipa", "De trek is een populair alternatief voor de Inca Trail."],
    ["Wat verandert er onderweg tijdens de Salkantay-trek?", "Van gletsjers naar tropisch bos", "Van woestijn naar strand", "Van stad naar stad", "Niets: het blijft hoogvlakte", "In een paar dagen loop je door bijna alle klimaatzones van de Andes."]
  ],
  laplaya: [
    ["Welke warmwaterbronnen liggen bij Santa Teresa?", "Cocalmayo", "La Calera", "Aguas Termales de Baños", "Chacapi", "Na dagen lopen zijn de warme baden van Cocalmayo een feest."],
    ["Wat wordt er rond La Playa veel verbouwd?", "Koffie", "Wijn", "Tarwe", "Appels", "Op een koffieboerderij zie je hoe de bonen worden geplukt en gebrand."],
    ["Welke ruïne kijkt uit op Machu Picchu vanaf de andere kant?", "Llactapata", "Sacsayhuamán", "Pisac", "Moray", "Vanaf Llactapata zie je Machu Picchu van opzij liggen."],
    ["Hoe is het klimaat rond La Playa vergeleken met de pas?", "Veel warmer en vochtiger", "Veel kouder", "Precies hetzelfde", "Droog als een woestijn", "Je komt hier in de hoge jungle: de ceja de selva."],
    ["Welke vruchten zie je onderweg naar La Playa groeien?", "Bananen en avocado's", "Appels en peren", "Druiven", "Kersen", "Hier groeien tropische vruchten en koffie."],
    ["Peru is een van de grootste exporteurs van welke koffie?", "Biologische koffie", "Instantkoffie", "Koffiecapsules", "Kopi luwak", "Veel Peruaanse koffie wordt door kleine boeren biologisch verbouwd."]
  ],
  machupicchu: [
    ["Rond welk jaar werd Machu Picchu gebouwd?", "Rond 1450", "Rond 800", "Rond 1600", "Rond 1850", "Machu Picchu werd gebouwd onder Inca-heerser Pachacútec."],
    ["Wat betekent Machu Picchu?", "Oude berg", "Verloren stad", "Gouden tempel", "Huis van de zon", "Huayna Picchu, de berg ernaast, betekent 'jonge berg'."],
    ["Wie maakte Machu Picchu in 1911 wereldberoemd?", "Hiram Bingham", "Francisco Pizarro", "Alexander von Humboldt", "Charles Darwin", "Boeren uit de buurt kenden de plek al. Ze brachten Bingham ernaartoe."],
    ["Wat is de Intihuatana in Machu Picchu?", "Een gebeeldhouwde steen die met de zon te maken heeft", "Een waterval", "De poort naar de stad", "Een graf", "De naam betekent ongeveer 'plek waar de zon wordt vastgebonden'."],
    ["Hoe hielden de Inca's de stenen muren bij elkaar?", "Zonder cement: ze pasten precies", "Met leem", "Met cement van kalk", "Met ijzeren pinnen", "Daardoor bewegen de stenen mee bij aardbevingen."],
    ["Hoe heet het dorp onder Machu Picchu?", "Aguas Calientes", "Santa Teresa", "Ollantaytambo", "Chinchero", "Officieel heet het tegenwoordig Machu Picchu Pueblo."]
  ],
  urubamba: [
    ["Wat is bijzonder aan Ollantaytambo?", "Er wonen nog steeds mensen in het Inca-stratenplan", "Het is de hoogste stad ter wereld", "Het ligt aan zee", "Er staat een moderne wolkenkrabber", "De straatjes en waterkanaaltjes zijn nog uit de tijd van de Inca's."],
    ["Wat gebeurde er in 1536 bij Ollantaytambo?", "Manco Inca versloeg de Spanjaarden", "De Spanjaarden stichtten er een stad", "Machu Picchu werd ontdekt", "Peru werd onafhankelijk", "Manco Inca liet de vlakte onder water lopen, zodat de Spaanse paarden vastliepen."],
    ["Waar vertrekt de trein naar Machu Picchu vaak?", "In Ollantaytambo", "In Lima", "In Arequipa", "In Puno", "De trein volgt de rivier door een smalle kloof naar Aguas Calientes."],
    ["Waar stroomt de Urubamba uiteindelijk heen?", "Naar de Amazone", "Naar het Titicacameer", "Naar de Grote Oceaan", "Naar de Caribische Zee", "Via de Ucayali komt het water in de Amazone en uiteindelijk in de Atlantische Oceaan."],
    ["Wat zie je op de tempelheuvel van Ollantaytambo?", "Zes enorme rotsblokken naast elkaar", "Een gouden beeld", "Een kerktoren", "Een vuurtoren", "De zes monolieten zijn van roze graniet en werden van ver aangesleept."],
    ["Wat is chicha morada?", "Een drankje van paarse maïs", "Een bier van aardappels", "Een soort koffie", "Een cocktail met pisco", "Chicha morada is zoet, kruidig en zonder alcohol."]
  ]
};
const REIS_Q2 = {
  lima: [
    ["Wanneer eten Peruanen meestal ceviche?", "Tussen de middag", "Als ontbijt", "Laat in de avond", "Alleen op feestdagen", "Ceviche eet je bij de lunch, als de vis van die ochtend nog vers is."],
    ["Wat is lomo saltado?", "Roergebakken rundvlees met ui, tomaat en friet", "Een soep met kip en rijst", "Gegrilde cavia", "Een zoete maïspudding", "Een klassieker uit de Chinees-Peruaanse keuken."],
    ["Hoe heet de Chinees-Peruaanse keuken?", "Chifa", "Nikkei", "Criolla", "Andina", "Chinese immigranten brachten de wok mee naar Peru. Chifa-restaurants vind je overal."],
    ["Welke gele frisdrank is in Peru minstens zo populair als cola?", "Inca Kola", "Fanta Limón", "Kola Real", "Chicha morada", "Inca Kola smaakt een beetje naar kauwgom en wordt gemaakt met citroenverbena."],
    ["Welke wijk van Lima is de kunstenaarswijk met de Puente de los Suspiros?", "Barranco", "Miraflores", "San Isidro", "La Molina", "Over de 'brug der zuchten' loop je volgens de legende met ingehouden adem."]
  ],
  huacachina: [
    ["Naast welke stad ligt de oase Huacachina?", "Ica", "Nazca", "Pisco", "Arequipa", "Ica is de hoofdstad van de wijn- en piscoregio."],
    ["Welke cocktail maak je met pisco, limoen, eiwit en suiker?", "Pisco sour", "Mojito", "Caipirinha", "Margarita", "De pisco sour heeft in Peru zelfs een eigen feestdag in februari."],
    ["Wat is een bodega rond Ica?", "Een wijnhuis of piscostokerij", "Een busstation", "Een kerkje in de woestijn", "Een zandduin", "Bij veel bodega's mag je proeven, soms rechtstreeks uit grote kleipotten."],
    ["Waar liggen de Nazca-lijnen vanaf Huacachina gezien?", "Een paar uur rijden naar het zuiden", "Vlak naast de lagune", "Bij Lima", "In de jungle", "De lijnen zie je het best vanuit een klein vliegtuigje."],
    ["Waarom reizen veel mensen in Peru met de nachtbus?", "De afstanden zijn groot en je spaart een hotelnacht", "Overdag rijden er geen bussen", "Het is verplicht", "'s Nachts is het warmer", "Luxe nachtbussen hebben stoelen die bijna plat gaan, als een bed."]
  ],
  arequipa: [
    ["Welke drie vulkanen omringen Arequipa?", "El Misti, Chachani en Pichu Pichu", "Cotopaxi, Chimborazo en Tungurahua", "Villarrica, Osorno en Lanín", "Popocatépetl, Orizaba en Colima", "Op heldere dagen zie je ze alle drie vanaf de daken van de stad."],
    ["Welke Nobelprijswinnaar voor literatuur werd in Arequipa geboren?", "Mario Vargas Llosa", "Gabriel García Márquez", "Pablo Neruda", "Isabel Allende", "Vargas Llosa kreeg de Nobelprijs in 2010."],
    ["Wat is chupe de camarones?", "Een romige soep met rivierkreeftjes", "Een zoet broodje", "Een drankje van maïs", "Een salade met quinoa", "Een specialiteit uit Arequipa, vaak op vrijdag gegeten."],
    ["Hoe heet het centrale plein in bijna elke Peruaanse stad?", "Plaza de Armas", "Plaza Mayor", "Zócalo", "Plaza del Sol", "Op de Plaza de Armas van Arequipa staan witte arcaden van sillarsteen."],
    ["Hoe hoog ligt Arequipa ongeveer?", "2.300 meter", "800 meter", "3.800 meter", "4.500 meter", "Een mooie tussenstap om te wennen aan de hoogte voor de Colca en Cusco."]
  ],
  colca: [
    ["Hoe heet de groene oase onder in de Colca Canyon?", "Sangalle", "Huacachina", "Chivay", "Cabanaconde", "Met zwembaden en palmbomen, diep onder in de kloof."],
    ["Wanneer zie je de condors het best?", "In de ochtend", "Midden in de nacht", "Alleen bij regen", "Bij zonsondergang", "Als de zon de rotsen opwarmt, zweven de condors zonder te klapwieken omhoog."],
    ["Waar vallen de vrouwen in de Colca-vallei mee op?", "Rijk geborduurde hoeden en kleding", "Gezichtsverf", "Grote veren", "Zwarte sluiers", "Aan de hoed zie je uit welk dorp of welke groep iemand komt."],
    ["Wat eet een condor vooral?", "Dode dieren (aas)", "Vis", "Vruchten", "Insecten", "Condors ruimen kadavers op en zijn zo de opruimdienst van de Andes."],
    ["Hoe oud kan een condor worden?", "Meer dan 50 jaar", "Ongeveer 5 jaar", "Ongeveer 10 jaar", "Ongeveer 20 jaar", "Condors behoren tot de oudste vogels ter wereld."]
  ],
  cusco: [
    ["Welk dier vormt volgens de legende de plattegrond van Cusco?", "Een poema", "Een condor", "Een slang", "Een lama", "Sacsayhuamán zou de kop van de poema zijn."],
    ["Welke wijk met steile straatjes is de kunstenaarswijk van Cusco?", "San Blas", "Miraflores", "Barranco", "Santa Ana", "In San Blas zitten ateliers, kleine cafés en mooie uitzichten over de stad."],
    ["Op welke markt in Cusco drink je verse sappen en eet je lokaal?", "Mercado San Pedro", "Mercado Central de Lima", "Mercado de Pisac", "Mercado Modelo", "Bestel een jugo surtido: een mix van vers fruit."],
    ["Waarom drinken mensen in Cusco mate de coca?", "Het helpt bij de hoogte", "Het is een energiedrankje voor sporters", "Het is verplicht in hotels", "Het smaakt naar koffie", "Coca-thee is legaal en heel gewoon in Peru. Neem het niet mee naar huis."],
    ["Welke kleuren heeft de vlag van Cusco?", "De regenboog", "Rood en wit", "Blauw en geel", "Groen en goud", "De regenboogvlag staat voor het oude Inca-rijk Tawantinsuyu."]
  ],
  "manu-nevel": [
    ["Welke bergketen steek je over van Cusco naar het nevelwoud van Manu?", "De Andes", "De Rocky Mountains", "De Alpen", "De Himalaya", "Je daalt in één dag van ruim 3.800 meter naar het groene nevelwoud."],
    ["Wat zijn epifyten?", "Planten die op andere planten groeien", "Giftige paddenstoelen", "Vleesetende planten", "Bomen zonder bladeren", "Orchideeën, bromelia's en mossen groeien hoog in de bomen."],
    ["Welke kleine vogels zoemen vaak rond de bloemen bij de lodges?", "Kolibries", "Mussen", "Meeuwen", "Duiven", "Peru heeft meer dan 100 soorten kolibries."],
    ["Welk dier hoor je soms van ver brullen in het bos?", "De brulaap", "De leeuw", "De wolf", "De beer", "Het brullen van een brulaap is kilometers ver te horen."],
    ["Welke beer leeft in het nevelwoud van Peru?", "De brilbeer", "De ijsbeer", "De bruine beer", "De panda", "De brilbeer dankt zijn naam aan de lichte kringen rond zijn ogen."]
  ],
  manu: [
    ["Wat is het grootste knaagdier ter wereld, dat je langs de rivier kunt zien?", "De capibara", "De bever", "De cavia", "De agoeti", "Een capibara kan zo'n 60 kilo wegen."],
    ["Hoe reis je in Manu vooral van plek naar plek?", "Met een boot over de rivier", "Met de trein", "Met een jeep over asfalt", "Met een kabelbaan", "Diep in het park zijn er geen wegen."],
    ["Welke kleurrijke papegaaien komen af op de kleiklif?", "Ara's", "Kaketoes", "Grasparkieten", "Valkparkieten", "Rode, blauwe en groene ara's komen 's ochtends in grote groepen."],
    ["Hoe heet een hoefijzervormig meer in de jungle?", "Een cocha", "Een laguna seca", "Een salar", "Een quebrada", "In zo'n cocha leven vaak reuzenotters."],
    ["Waarom draag je in de jungle lange mouwen?", "Tegen muggen en zon", "Omdat het er koud is", "Omdat het verplicht is", "Tegen de wind", "Licht, lang en luchtig is het beste. Vergeet de muggenspray niet."]
  ],
  pisac: [
    ["Wat bakken ze in Pisac in lemen ovens?", "Empanadas", "Pizza", "Croissants", "Pannenkoeken", "Bij de ovens kijken soms ook cavia's mee: die houden het warm."],
    ["Welk gewas uit de Heilige Vallei staat bekend om zijn enorme korrels?", "Witte maïs", "Rijst", "Tarwe", "Koffie", "De reuzenmaïs van de vallei heet choclo en eet je met kaas."],
    ["Wat betekent inti in het Quechua?", "Zon", "Maan", "Water", "Berg", "Inti was de belangrijkste god van de Inca's."],
    ["Hoe hoog ligt het dorp Pisac ongeveer?", "3.000 meter", "1.000 meter", "4.200 meter", "5.000 meter", "Pisac ligt iets lager dan Cusco."],
    ["Wat is quinoa?", "Een voedzaam zaadje uit de Andes", "Een soort aardappel", "Een fruitsoort", "Een kaas van lamamelk", "Quinoa wordt al duizenden jaren verbouwd in de Andes."]
  ],
  maras: [
    ["Hoe komt het water in de zoutpannen van Maras?", "Uit een zoute bron in de berg", "Uit de zee", "Van regenwater", "Uit een meer", "Het water stroomt via kleine kanaaltjes van pan naar pan."],
    ["Hoe wordt het zout gewonnen?", "Het water verdampt en het zout wordt geschraapt", "Het zout wordt uit de grond gegraven", "Er wordt zout bijgestrooid", "Met een machine uit zeewater", "Dat werk wordt nog steeds met de hand gedaan."],
    ["Hoeveel zoutpannen zijn er ongeveer bij Maras?", "Duizenden", "Ongeveer 10", "Ongeveer 50", "Precies 100", "Samen vormen ze een wit lappendeken op de helling."],
    ["Welke activiteit doen veel mensen tussen Moray en Maras?", "Mountainbiken", "Duiken", "Skiën", "Surfen", "Een fietstocht langs de hoogvlakte met uitzicht op besneeuwde toppen."],
    ["Wat dacht men lang dat Moray was?", "Een soort landbouwlaboratorium", "Een amfitheater voor feesten", "Een meteorietkrater", "Een zwembad", "Of het echt een proeftuin was, weet niemand zeker."]
  ],
  rainbow: [
    ["Hoe hoog is het uitzichtpunt van Rainbow Mountain ongeveer?", "5.000 meter", "3.000 meter", "4.000 meter", "6.500 meter", "Neem de tijd: elke stap telt op deze hoogte."],
    ["Hoe laat vertrek je meestal uit Cusco naar Rainbow Mountain?", "Rond 4 uur 's nachts", "Rond 10 uur 's ochtends", "Rond het middaguur", "'s Avonds", "Zo ben je er voordat de wolken en de drukte komen."],
    ["Welke stof kleurt de rode lagen van de berg?", "IJzeroxide (roest)", "Koper", "Zwavel", "Kalk", "Hetzelfde spul dat een fiets laat roesten."],
    ["Wat kun je huren als het lopen te zwaar wordt?", "Een paard", "Een kameel", "Een scooter", "Een fiets", "Lokale families verhuren paarden voor een deel van de route."],
    ["Welke dieren zie je onderweg naar Rainbow Mountain grazen?", "Alpaca's en lama's", "Koeien en geiten", "Zebra's", "Kangoeroes", "Kijk naar de gekleurde lintjes in hun oren: zo herkennen boeren hun dieren."]
  ],
  salkantay: [
    ["Vanaf welk kamp loop je naar het Humantay-meer?", "Soraypampa", "Aguas Calientes", "Chivay", "Pisac", "Het is een steile klim van ongeveer een uur."],
    ["Wat is een apu?", "Een heilige berggeest", "Een berghut", "Een soort lama", "Een gids", "De Salkantay is een van de belangrijkste apus van de Inca's."],
    ["Wat is het belangrijkste in je bagage voor de nacht bij Soraypampa?", "Een warme slaapzak en lagen kleding", "Een zwembroek", "Een paraplu", "Een ventilator", "'s Nachts kan het daar flink vriezen."],
    ["Waarom leggen mensen steentjes op de Salkantay-pas?", "Als offer of wens aan de berg", "Als wegwijzer naar het toilet", "Om de weg te markeren voor fietsers", "Voor een wedstrijd", "Zo'n steenmannetje heet een apacheta."],
    ["Wat neem je tegen hoogteziekte mee op de trek?", "Water, coca-snoepjes en rust", "Energiedrank", "Alcohol", "Niets: dat hoeft niet", "Ga bij ernstige klachten altijd omlaag."]
  ],
  laplaya: [
    ["Wat is een cafetal?", "Een koffieplantage", "Een café in de stad", "Een theepot", "Een markt", "Op een cafetal zie je hoe koffie van bes tot kopje gaat."],
    ["Waar zit een koffieboon in?", "In een rode bes", "In een groene peul", "Onder de grond", "In een kokosnoot", "Een koffiebes heeft meestal twee bonen."],
    ["Welk dorp ligt dicht bij de warme bronnen van Cocalmayo?", "Santa Teresa", "Pisac", "Ollantaytambo", "Chivay", "Santa Teresa werd na een overstroming in 1998 opnieuw opgebouwd."],
    ["Hoe heet passievrucht in Peru?", "Maracuyá", "Fresa", "Piña", "Manzana", "Maracuyá-sap of een pisco sour met maracuyá: allebei een aanrader."],
    ["Hoe hoog ligt La Playa ongeveer?", "2.100 meter", "500 meter", "3.500 meter", "4.600 meter", "Zo'n 2.500 meter lager dan de pas van de dag ervoor."]
  ],
  machupicchu: [
    ["Welke steile berg zie je achter Machu Picchu op bijna elke foto?", "Huayna Picchu", "Salkantay", "Ausangate", "El Misti", "De Inca's bouwden zelfs op de top van Huayna Picchu tempels."],
    ["Hoe heet de poort aan het einde van de Inca Trail?", "Inti Punku, de Zonnepoort", "Puerta del Sol", "Hatun Rumiyoc", "Qorikancha", "Vanaf de Zonnepoort zie je Machu Picchu voor het eerst liggen."],
    ["Welke dieren grazen tussen de ruïnes van Machu Picchu?", "Lama's", "Koeien", "Paarden", "Schapen", "De lama's houden het gras kort en poseren graag voor foto's."],
    ["Hoe kom je van Aguas Calientes naar Machu Picchu als je niet loopt?", "Met de bus", "Met de trein", "Met een kabelbaan", "Met een helikopter", "De bus rijdt in ongeveer 25 minuten via haarspeldbochten naar boven."],
    ["Sinds wanneer staat Machu Picchu op de UNESCO-werelderfgoedlijst?", "1983", "1911", "1950", "2007", "In 2007 werd het daarnaast een van de nieuwe zeven wereldwonderen."]
  ],
  urubamba: [
    ["Welk dorp hoog boven de vallei staat bekend om zijn weefcoöperaties?", "Chinchero", "Aguas Calientes", "Paucartambo", "Chivay", "Vrouwen laten zien hoe ze wol wassen met wortels en verven met planten."],
    ["Waarmee verven de wevers rond Urubamba hun wol?", "Met planten, bloemen en zelfs insecten", "Met verf uit de winkel", "Met koffie", "Ze verven niet", "Het luisinsect cochenille geeft een prachtige rode kleur."],
    ["Welke treinmaatschappijen rijden door de vallei naar Machu Picchu?", "PeruRail en Inca Rail", "Renfe en SNCF", "Amtrak en Via Rail", "Tren Maya en Ferromex", "Sommige treinen hebben ramen in het dak, zodat je de bergtoppen ziet."],
    ["Welke dag is de markt van Chinchero het drukst?", "Zondag", "Maandag", "Woensdag", "Vrijdag", "Dan ruilen boeren nog producten zonder geld te gebruiken."],
    ["Waarom is de Heilige Vallei zo vruchtbaar?", "Rivierwater en een mild klimaat", "Er valt veel sneeuw", "Er is kunstmest uit Europa", "Er groeit alleen gras", "De Inca's verbouwden hier maïs voor het hele rijk."]
  ]
};
for (const k in REIS_Q2) REIS_Q[k] = (REIS_Q[k] || []).concat(REIS_Q2[k]);
