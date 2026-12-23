/* Inhoud voor onderweg: plekken met weetjes, bingo, dagopdrachten, proeflijst, quiz en spelwoorden.
   Dit is algemene informatie over Peru; jullie eigen route staat alleen in het importbestand op je telefoon. */

/* Plekken: k = woorden waarop een dag in het schema herkend wordt, alt = hoogte (afgerond) */
const PLACES = [
  { id:"lima", n:"Lima", lat:-12.05, lon:-77.04, k:/\blima\b/i, f:[
    "Lima werd in 1535 gesticht door de Spaanse conquistador Francisco Pizarro, als 'Stad van de Koningen'.",
    "Ceviche geldt als nationaal gerecht. Het restje marinade heet leche de tigre: tijgermelk.",
    "Lima ligt aan de oceaan, maar het regent er bijna nooit: de stad ligt in een kustwoestijn." ] },
  { id:"huacachina", n:"Huacachina", lat:-14.087, lon:-75.763, k:/huacachina|\bica\b/i, f:[
    "Huacachina is een echte oase: een lagune met palmbomen midden tussen enorme zandduinen.",
    "Volgens een legende is de lagune ontstaan uit de tranen van een prinses die door een jager werd verrast.",
    "De streek rond Ica is het hart van de Peruaanse wijn- en piscoproductie. Pisco is een brandewijn van druiven." ] },
  { id:"arequipa", n:"Arequipa", lat:-16.409, lon:-71.537, k:/arequipa/i, f:[
    "Arequipa heet 'de witte stad' omdat veel gebouwen zijn gemaakt van sillar: witte steen van vulkanische as.",
    "Boven de stad staat de vulkaan El Misti, bijna 5.800 meter hoog.",
    "Het Santa Catalina-klooster uit 1579 is een stad binnen de stad, met eigen straatjes en pleinen.",
    "Typisch Arequipa: rocoto relleno (gevulde pittige peper) en queso helado, dat ondanks de naam geen kaas is maar ijs." ] },
  { id:"colca", n:"Colca Canyon", lat:-15.62, lon:-71.97, k:/colca|sangalle|cabanaconde|chivay|patapampa/i, f:[
    "De Colca Canyon is op sommige plekken ruim twee keer zo diep als de Grand Canyon.",
    "De Andescondor heeft een spanwijdte van ruim drie meter. Hij laat zich 's ochtends meevoeren op warme lucht.",
    "De terrassen in de canyon zijn al gebouwd vóór de Inca's en worden nog steeds gebruikt.",
    "De vicuña, familie van de lama, staat op het wapen van Peru. Zijn wol is een van de fijnste ter wereld." ] },
  { id:"cusco", n:"Cusco", lat:-13.532, lon:-71.967, k:/cusco/i, f:[
    "Cusco was de hoofdstad van het Incarijk. De naam komt uit het Quechua en wordt vaak vertaald als 'navel van de wereld'.",
    "In de Calle Hatun Rumiyoc zit een Inca-steen met twaalf hoeken, perfect passend zonder cement.",
    "Het klooster Santo Domingo is gebouwd bovenop de Qorikancha, de gouden zonnetempel van de Inca's.",
    "Quechua, de taal van de Inca's, wordt nog door miljoenen mensen in de Andes gesproken." ] },
  { id:"manu-nevel", n:"Manu-nevelwoud", lat:-13.05, lon:-71.55, k:/nevelwoud|paucartambo|ninamarca/i, f:[
    "De haan-van-de-rotsen is de nationale vogel van Peru. De felrode mannetjes 'dansen' samen om indruk te maken op de vrouwtjes.",
    "Bij Ninamarca staan chullpas: ronde grafkamers van een volk dat hier vóór de Inca's leefde.",
    "In het nevelwoud groeien honderden soorten orchideeën, en kolibries zijn er vaste gasten." ] },
  { id:"manu", n:"Manu-jungle", lat:-12.87, lon:-71.35, k:/manu|jungle|atalaya|madre de dios/i, f:[
    "Manu is sinds 1973 een nationaal park en sinds 1987 werelderfgoed. Het is een van de soortenrijkste plekken op aarde.",
    "Ara's eten klei bij de kleiklif (collpa). Waarschijnlijk halen ze er zout uit, of neutraliseert de klei gif uit hun voedsel.",
    "Jonge hoatzins hebben klauwtjes aan hun vleugels, waarmee ze terug de boom in klimmen als ze in het water vallen.",
    "De capibara is het grootste knaagdier ter wereld en zwemt uitstekend." ] },
  { id:"pisac", n:"Pisac", lat:-13.42, lon:-71.85, k:/pisac|paraglid/i, f:[
    "Boven Pisac liggen Inca-terrassen en een citadel met tempels, wachttorens en de grootste Inca-begraafplaats.",
    "De markt van Pisac is beroemd om weefwerk, keramiek en honderden soorten aardappels en maïs.",
    "Peru heeft meer dan drieduizend soorten aardappels." ] },
  { id:"maras", n:"Moray & Maras", lat:-13.33, lon:-72.2, k:/maras|moray|heilige vallei|skylodge/i, f:[
    "De ronde terrassen van Moray waren waarschijnlijk een landbouwproefstation: tussen boven en onder scheelt het flink in temperatuur.",
    "In de zoutpannen van Maras wordt al sinds vóór de Inca's zout gewonnen uit een zoute bron. Families beheren er elk hun eigen bekkens." ] },
  { id:"rainbow", n:"Rainbow Mountain", lat:-13.87, lon:-71.3, k:/rainbow|vinicunca|red valley|palccoyo/i, f:[
    "De kleuren van Vinicunca komen van mineralen in de lagen: ijzer geeft rood, andere mineralen geel en groen.",
    "De berg is pas sinds zo'n tien jaar bekend bij reizigers, nadat het ijs en de sneeuw erop smolten.",
    "Vanaf de top zie je de Ausangate, een heilige berg (apu) van ruim 6.300 meter." ] },
  { id:"salkantay", n:"Salkantay", lat:-13.37, lon:-72.57, k:/salkantay|soraypampa|humantay|chaullay/i, f:[
    "De Salkantay is met 6.271 meter de hoogste berg van de Vilcabamba-keten. De naam wordt vertaald als 'wilde berg'.",
    "Het Humantay-meer krijgt zijn turquoise kleur van gletsjerwater vol fijn steenmeel.",
    "Voor de Inca's was de Salkantay een apu: een heilige berg die over het land en het water waakt." ] },
  { id:"laplaya", n:"La Playa", lat:-13.17, lon:-72.62, k:/la playa|cocalmayo|koffie/i, f:[
    "Rond La Playa groeit koffie op de hellingen van het nevelwoud; veel boeren drogen de bonen nog zelf.",
    "Lager op de route verandert de vegetatie snel: van gletsjers naar bananen en passievruchten in één dag." ] },
  { id:"machupicchu", n:"Machu Picchu", lat:-13.163, lon:-72.545, k:/machu picchu|aguas calientes|llactapata|huayna/i, f:[
    "Machu Picchu werd rond 1450 gebouwd in opdracht van keizer Pachacútec en na zo'n honderd jaar weer verlaten.",
    "In 1911 maakte de Amerikaan Hiram Bingham Machu Picchu wereldberoemd. De Spanjaarden hebben de stad nooit gevonden.",
    "Machu Picchu betekent 'oude berg' en Huayna Picchu 'jonge berg'.",
    "De officiële naam van Aguas Calientes is Machupicchu Pueblo." ] },
  { id:"urubamba", n:"Urubamba", lat:-13.305, lon:-72.116, k:/urubamba|willka|ollantaytambo|huchuy/i, f:[
    "In de Heilige Vallei groeit de reuzenmaïs van Urubamba, met korrels zo groot als een duimnagel.",
    "Ollantaytambo is een levend Inca-dorp: de mensen wonen er nog in straten met het oorspronkelijke stratenplan.",
    "Huchuy Qosqo betekent 'klein Cusco' en is alleen te voet bereikbaar." ] }
];

/* Peru-bingo: 24 dingen om onderweg te spotten (het midden is gratis) */
const BINGO = ["Een condor","Een vicuña","Lama of alpaca geaaid","Cuy op het menu","Inca Kola gedronken","Pisco sour","Haan-van-de-rotsen","Een ara","Een capibara","Een kolibrie",
  "Sneeuw op een pas","Een regenboog","Zonsondergang op een duin","Hond loopt mee op de trek","Markt met tientallen soorten aardappels","Een mototaxi","Iemand in klederdracht met een lama",
  "De steen met twaalf hoeken","Zoutpannen van Maras","Een wolaap","Chicha morada","Mate de coca gedronken","Een Inca-muur zonder cement","Bananen en koffie in het nevelwoud"];

/* Dagopdrachten: Spaans in het echt */
const TASKS = [
  "Bestel je ontbijt of koffie helemaal in het Spaans.","Vraag iemand de weg en volg het antwoord.","Leer een woord Quechua van een gids of verkoper.",
  "Ding af op de markt en krijg minstens één sol korting.","Vraag een gids hoe een plant of dier in het Spaans heet.","Zeg 'Más despacio, por favor' als iemand te snel praat.",
  "Bedank iemand met een hele zin: 'Muchas gracias por todo'.","Vraag de prijs van iets en reken hem in je hoofd om naar euro's.","Maak een praatje van drie zinnen met een local.",
  "Vraag in een restaurant wat ze aanraden: '¿Qué me recomienda?'","Lees een bord of menu hardop en vertaal het voor elkaar.","Zeg tegen de chauffeur waar je eruit wilt: 'Aquí, por favor'.",
  "Vraag een gids: '¿Cuánto falta?' en verstaan het antwoord.","Bestel voor jullie allebei, zonder Engels.","Vraag iemand waar hij of zij vandaan komt.",
  "Vertel in het Spaans waar jullie vandaan komen en hoe lang jullie in Peru zijn.","Schrijf vanavond drie nieuwe woorden in 'Mijn woorden'.","Vraag in het hotel hoe laat het ontbijt is.",
  "Zeg iets aardigs over het eten: '¡Qué rico!'","Vraag of je een foto mag maken: '¿Puedo tomar una foto?'" ];

/* Proeflijst */
const FOODS = [
  { cat:"Gerechten", items:[
    ["ceviche","Ceviche","Rauwe vis gemarineerd in limoensap met rode ui en chili."],
    ["lomo","Lomo saltado","Roergebakken biefstuk met ui en tomaat, met friet én rijst."],
    ["ajigallina","Ají de gallina","Kip in een romige saus van gele peper."],
    ["causa","Causa","Koude laagjes aardappelpuree met gele peper en een vulling."],
    ["huancaina","Papa a la huancaína","Aardappel met een romige kaas-pepersaus."],
    ["anticuchos","Anticuchos","Gegrilde spiesjes van runderhart, vaak van een straatkraampje."],
    ["cuy","Cuy","Cavia, gebakken of geroosterd: een feestgerecht in de Andes."],
    ["alpaca","Alpaca","Mager vlees, vaak als steak of in een stoofpot."],
    ["trucha","Trucha","Forel uit de bergmeren en -rivieren."],
    ["pachamanca","Pachamanca","Vlees en groenten gegaard onder hete stenen in de grond."],
    ["juane","Juane","Rijst met kip, gegaard in een blad: uit de Amazone."] ]},
  { cat:"Specialiteiten van Arequipa", items:[
    ["rocoto","Rocoto relleno","Gevulde, pittige rocoto-peper uit de oven."],
    ["adobo","Adobo arequipeño","Varkensvlees gestoofd in chicha: een zondagsontbijt."],
    ["chupe","Chupe de camarones","Stevige soep met rivierkreeftjes."],
    ["quesohelado","Queso helado","IJs met kaneel. Ondanks de naam zit er geen kaas in."] ]},
  { cat:"Snacks en zoet", items:[
    ["picarones","Picarones","Gefrituurde ringen van zoete aardappel en pompoen met stroop."],
    ["choclo","Choclo con queso","Grote Andesmaïs met een plak verse kaas."],
    ["tamal","Tamal of humita","Maïsdeeg gestoomd in een maïsblad."],
    ["lucuma","Lúcuma-ijs","IJs van de lúcuma, een vrucht die smaakt naar karamel."] ]},
  { cat:"Drinken", items:[
    ["piscosour","Pisco sour","Pisco met limoen, suiker en opgeklopt eiwit."],
    ["chilcano","Chilcano","Pisco met ginger ale en limoen."],
    ["ica","Wijn en pisco uit Ica","Proeven bij een bodega vlak bij de duinen."],
    ["chichamorada","Chicha morada","Zoete drank van paarse maïs, zonder alcohol."],
    ["chichajora","Chicha de jora","Licht gegiste maïsdrank, vaak huisgemaakt."],
    ["incakola","Inca Kola","Felgele frisdrank die naar kauwgom smaakt."],
    ["mate","Mate de coca","Thee van cocablaadjes, helpt bij de hoogte."],
    ["cusquena","Cusqueña","Bier uit Cusco."],
    ["emoliente","Emoliente","Warme kruidendrank van een straatkarretje."] ]}
];

/* Peru-quiz: [vraag, [antwoorden], index juist] */
const QUIZ = [
  ["Wat is de hoofdstad van Peru?",["Lima","Cusco","Arequipa","Quito"],0],
  ["Met welke munt betaal je in Peru?",["De sol","De peso","De real","De boliviano"],0],
  ["Wie liet Machu Picchu bouwen?",["Keizer Pachacútec","Francisco Pizarro","Hiram Bingham","Keizer Atahualpa"],0],
  ["In welk jaar maakte Hiram Bingham Machu Picchu wereldberoemd?",["1911","1811","1955","1650"],0],
  ["Wat is de nationale vogel van Peru?",["De haan-van-de-rotsen","De condor","De ara","De kolibrie"],0],
  ["Welk dier staat op het wapen van Peru?",["De vicuña","De lama","De condor","De poema"],0],
  ["Welke taal spraken de Inca's?",["Quechua","Aymara","Spaans","Guaraní"],0],
  ["Waarvan is Arequipa grotendeels gebouwd?",["Witte vulkanische steen","Rode baksteen","Hout","Marmer"],0],
  ["Welke vulkaan torent boven Arequipa uit?",["El Misti","Cotopaxi","Salkantay","Ausangate"],0],
  ["Wat eten ara's bij een kleiklif?",["Klei","Vissen","Insecten","Zand"],0],
  ["Wat is cuy?",["Cavia","Konijn","Kip","Alpaca"],0],
  ["Uit welke streek komt pisco van oorsprong?",["Ica","Cusco","Manu","Puno"],0],
  ["Wat is het grootste knaagdier ter wereld?",["De capibara","De bever","De agoeti","De cavia"],0],
  ["Hoe groot is de spanwijdte van een Andescondor ongeveer?",["Ruim 3 meter","1 meter","5 meter","2 meter"],0],
  ["Wat is bijzonder aan de beste Inca-muren?",["De stenen passen precies, zonder cement","Ze zijn van goud","Ze zijn rond","Ze zijn beschilderd"],0],
  ["Wat is queso helado?",["IJs met kaneel","Gesmolten kaas","Kaas met honing","Een soort yoghurt"],0],
  ["Wat betekent Huayna Picchu?",["Jonge berg","Oude berg","Heilige berg","Zonneberg"],0],
  ["Wat wordt er in Maras gewonnen?",["Zout","Goud","Zilver","Koper"],0],
  ["Waarvoor dienden de ronde terrassen van Moray waarschijnlijk?",["Landbouwproeven","Een theater","Een sterrenwacht","Begraafplaats"],0],
  ["Wat betekent Huchuy Qosqo?",["Klein Cusco","Oud Cusco","Hoog Cusco","Gouden Cusco"],0],
  ["Wat is de officiële naam van Aguas Calientes?",["Machupicchu Pueblo","Ollantaytambo","Santa Teresa","Inca Pueblo"],0],
  ["Welke kleur heeft Inca Kola?",["Geel","Paars","Rood","Bruin"],0],
  ["Wat is ceviche?",["Rauwe vis in limoensap","Gebakken vis","Vissoep","Gedroogde vis"],0],
  ["Hoeveel soorten aardappels heeft Peru ongeveer?",["Meer dan 3.000","Ongeveer 30","Ongeveer 300","Precies 100"],0],
  ["Waar komen de kleuren van Rainbow Mountain vandaan?",["Mineralen in de lagen","Verf","Bloemen","Mos"],0],
  ["Hoe hoog is de Salkantay?",["6.271 meter","4.630 meter","5.036 meter","8.000 meter"],0],
  ["Wanneer werd Lima gesticht?",["1535","1435","1735","1911"],0],
  ["Hoe heet het turquoise gletsjermeer bij de Salkantay?",["Humantay","Titicaca","Huacachina","Sangalle"],0],
  ["Wat drink je tegen de hoogte?",["Mate de coca","Pisco sour","Inca Kola","Chicha de jora"],0],
  ["Sinds wanneer is Manu een nationaal park?",["1973","1911","2007","1535"],0],
  ["Wat betekent 'Cusco' volgens de overlevering?",["Navel van de wereld","Gouden stad","Hoge vallei","Zon"],0],
  ["Wat is bijzonder aan jonge hoatzins?",["Klauwtjes aan hun vleugels","Ze kunnen niet zwemmen","Ze zijn blauw","Ze leven onder de grond"],0]
];

/* Galgje: Spaanse woorden met een Nederlandse hint */
const HANG = [["montaña","berg"],["volcán","vulkaan"],["cascada","waterval"],["mochila","rugzak"],["maleta","koffer"],["pasaporte","paspoort"],["desayuno","ontbijt"],
  ["mercado","markt"],["guacamayo","ara"],["perezoso","luiaard"],["colibrí","kolibrie"],["desierto","woestijn"],["laguna","lagune"],["glaciar","gletsjer"],
  ["sendero","pad"],["campamento","kampplaats"],["linterna","zaklamp"],["almuerzo","lunch"],["autobús","bus"],["ciudad","stad"],["iglesia","kerk"],
  ["piedra","steen"],["templo","tempel"],["imperio","rijk"],["aventura","avontuur"],["mariposa","vlinder"],["estrella","ster"],["lluvia","regen"],
  ["viento","wind"],["vicuña","vicuña"],["cóndor","condor"],["caimán","kaaiman"],["tortuga","schildpad"],["cerveza","bier"],["frazada","deken"],
  ["mañana","morgen"],["cumpleaños","verjaardag"],["arena","zand"],["oasis","oase"],["terraza","terras"]];
const PERU_MAP = {"w": 400, "h": 560, "scale": 1636.480274074897, "tx": 2342.4947008837325, "ty": 12.827901571531129, "peru": "M344.2,133.9L344,135.8L343,136.5L341.6,136.7L339.4,135.4L337.9,135.7L336.3,135.8L334.1,134.3L333.4,132.7L331.6,131.5L328,132L325,132L322.6,131.7L320.3,132.1L318.5,133.8L317,135.6L315.4,137.2L310.4,138.3L307.9,138.3L305.5,139.3L302.1,139.7L299.7,140.6L295.5,141.1L290.5,141.6L287.6,143L286.6,143.6L283.7,145.5L278.7,148.6L276,149.7L272.6,153L268.7,156.1L266.1,157.7L262.3,158.5L260.7,159.3L260.2,160.3L260.5,161.5L259.8,164.5L258.6,170L258.3,172.7L258.1,174L255.5,178.5L252.9,182.6L251.5,185.3L250.7,187.3L251.6,189L252.6,192L253.6,194.4L253.9,196L253.6,197.9L252.4,199.6L250.6,200.7L248.2,201L243.2,204L237.6,208.5L235.8,210.5L235.3,212.5L234.4,215.6L234.9,217.1L235.8,218.2L236.8,220.8L236.9,222.2L236.1,222.9L234.4,223.1L233.1,223.3L232,224L231,223.8L229.9,224.2L229.9,225.3L230.2,226.5L230.1,227.8L229.4,228.7L228.9,229.3L229.4,230.1L230.4,230.9L231.9,232.1L234,234.5L235.6,235L236.9,235.8L237,237.1L236.6,238.5L235.4,239.1L235.3,240.2L236.9,241.6L237.9,242.7L239.1,244.2L240,246.2L240,247.6L241.1,249.3L241.7,250.7L241.7,252.1L243.5,253.4L245,254.4L246.1,255.3L247.2,255.9L247.4,256.9L247.3,258.4L248.8,260.9L251.7,262.8L254,265.6L255.4,267.6L258.2,270.8L258.3,274.4L254.9,278.6L251.5,282.9L257.1,282.7L262.8,282.8L268.8,284L272.8,285.2L275.2,285.7L276.9,287L277.7,289.2L278.5,290.9L278.6,293.4L281.1,295.4L280.9,297.3L280.8,300L282,300.1L289.3,300.1L297.3,300.1L304.9,299.6L307.8,298.9L311.3,295.6L313.4,294.6L315.5,293.1L317.9,290.3L319.9,289.1L321.5,287.5L323.9,285.9L324.9,284.8L325.8,284.4L327.7,283.6L326.9,285.1L326.3,286.7L326.1,288.9L327,291.4L326.2,293.2L324.9,294.8L324.9,299.1L324.9,305.2L324.9,310.4L324.8,316.9L324.8,324.3L324.8,329.3L326.2,328.3L327.9,327.4L330.3,329.7L331.9,330.7L333.4,330.9L334.9,330.8L336.9,330.3L341.3,328.5L344.3,326.9L347.8,327L352.5,327.6L355.2,327.6L358.8,333.9L361.3,338.5L364.3,343.8L366.8,348L370.4,354.5L373.6,360L376.9,366L380.7,372.8L379.5,374.5L378.5,375.9L378.6,378.2L377.1,379.4L375.5,380.2L373.6,382.1L372.3,383.9L372.2,386.3L372.5,398.6L372.2,401.9L371.2,404.8L370.2,406.3L369.6,407.4L371.1,410.3L372.4,416L373.5,417.2L374.8,419.5L375.4,421.8L375.1,422.6L372.5,423.6L371.6,424.6L371.3,427.8L370.2,429L368.3,430.6L367.1,432.4L366.1,433.6L365,434.3L364.5,436.5L363.8,438.8L361.4,440.2L361,442.9L361,445.2L362.3,447.4L366.4,452.1L366.8,453.2L364.4,456.1L363.1,458.1L359.8,464.1L359.7,465.2L360.5,468L365.5,480.3L366.4,481.3L367.9,482.5L370.4,482.3L374.2,483.7L376,485.2L376.2,485.9L375.8,486.4L373.8,487.4L371.5,488.8L370.8,490L370.6,492L371.1,495L370.2,495.9L367.9,497.1L366.1,498.8L364.1,501.5L360.8,505.7L359.7,506.9L359.2,508.3L357.3,508.8L353.8,511.6L353.3,513.1L353.8,514.5L355.6,515.6L356.8,517.3L357.1,519.4L357.1,520.8L355,522.8L352.2,525.1L348.7,525.6L347.3,526.7L347.7,529.2L348.8,532.6L348.8,535.3L347.8,538.4L345.3,541.8L341.5,544.1L337.9,545.4L335.1,545.4L332.3,545.6L331.2,546L329.1,544L319.8,537.2L316.3,533.6L313,531.9L305,526.1L304.2,524.2L303.2,518.3L302.1,516.6L299.4,514.5L292.4,511.6L289.8,510.2L287,507.6L282.9,505.7L278.4,502L275.7,498.9L272.7,497L263.3,494.2L258.7,491.4L250,487.4L246.1,484.9L236.7,481.9L233.9,480.4L224.7,473.3L218.3,470.9L213.1,467L197.3,458.4L194.9,455.7L192.5,451.5L189,449L185.1,443.3L179.2,439.9L173.7,435.4L171.6,431.3L167.9,426.2L166.8,423.4L163.5,420.7L163.3,415.2L161,412.7L162.7,411.5L164.4,410.9L166.6,402.5L165.3,398.3L159.6,390.6L157.4,386.9L155.9,382.2L153.6,379.4L150.1,373.5L148,368.3L143.3,364.5L142.1,363.1L141.4,361.2L138.8,359.9L138.7,355.9L137,348.3L134.4,344.4L125.1,337.4L124.9,334.6L124.2,329.6L122.2,324.2L112,307.5L109.3,302.5L106.7,294.4L104.5,289.8L101.9,281.7L98.1,275.5L95.6,270.1L93.1,263.4L92.9,259.9L88.2,253.8L85.8,248.1L81.4,243.4L77.1,239.8L75.3,237.3L69.3,225.3L68.5,221.8L64.4,215.2L60.3,210.4L57.7,206.6L54.4,203.2L34.4,192.6L27.3,188.2L24.9,186.1L23.9,182.8L24.3,180.9L26.3,179.2L29.2,180.5L31,179.9L32.3,177.6L32.4,174L30.6,169.4L24.2,160.6L24.7,158.7L25.9,156.6L23.5,152.4L20.7,149L19.3,146.3L20.9,136.4L22.3,133.9L32.1,123.8L34.8,119.5L38.9,116.8L43.2,112.7L48.2,109.7L49.1,110.2L49.8,110.7L49.8,111.7L50,112.6L50.5,113.5L50.6,115.1L51.2,116.1L51.3,117.3L51.3,118.9L51,119.7L51.3,121.1L52.4,123.7L52,124.5L50.9,125L49.9,125.7L48.8,127.3L47.3,127.2L45,126.5L43.5,127.4L43,129.2L43.4,130.6L43.6,131.9L44.5,133.1L47.4,133.2L44.8,136.8L43.6,138.4L43.9,139.5L45.5,140.4L46.6,140.5L49.2,139.1L50.9,137.2L51.9,136.1L53.6,135.6L55.7,136.5L58.6,138.3L62,139.9L63.3,140.8L65.8,140.6L67.9,140.2L69.6,141.5L71.4,142.6L71.8,146.4L73.1,149.1L74.7,151.2L76.6,153.8L78.5,154.6L80.7,154.6L83.9,155.5L85.1,154.9L86.3,153.2L86.8,152.2L88.4,151.8L88.5,150.6L88.2,149.2L88.7,147.6L90.1,146.2L93.5,144.1L95,143.3L95.4,142L96,140.3L95.7,139.3L95.1,138.2L95.2,136.5L96.1,134.3L97.4,131.7L98.5,128.3L98.9,126.8L100.2,125.8L100.6,124.4L101.2,122.7L102.6,120.8L102.6,118.7L103.2,117.9L103.2,115.6L104.8,110.9L104.8,109.9L105.4,109.7L106.5,110L107.5,111L107.8,112.1L108.2,112.5L109.1,112.4L110.1,111.8L110,110.9L109.3,110L109.1,109.5L109.4,108.6L111,106.7L112.7,104.5L116.4,99.9L118.7,98L124.4,96L128.7,94.6L133,93.1L138.6,91L146.6,88.2L152.4,86.1L157.5,82.3L161.5,79.4L164.9,76.9L169.3,73.8L175,66.9L179.1,62.2L182,58.7L184.1,56.5L185.7,50.4L187.6,43.4L188.4,40.3L188.7,39.2L189.5,39.7L190.4,40.4L191.5,40.5L192.6,40.4L193.2,40L192.3,33L192.4,31.5L192.9,29.7L192.8,28.7L191.1,27.3L188.2,24.5L187,22L186.3,19.9L184.4,18.6L182.3,17.3L182.4,16.3L183.7,16.3L186.7,17.3L189,17L190.6,16.9L192.2,15.9L193.9,14L195.1,14L196.4,14.2L198.8,16.2L200.2,17.3L202,18.2L203.5,18.5L205,18.6L206,18.6L206.6,19.8L207.3,21.3L209.2,22.4L211.3,23.4L213.1,25.1L214.2,26.2L215.6,27.6L217,29.4L218.2,32.6L218.8,34.7L219.5,35.9L219.3,37.1L220.8,39.3L221.9,40.5L223.8,41.3L227.4,42.2L229.3,44.2L231,45L232.8,47L234.4,47.6L236.5,47.5L238.5,48.5L240,50.4L241,52.9L242.6,54.2L243.4,56.7L242.5,59.6L243.3,61.2L244.9,62.5L247.5,63.8L249.9,63.4L251.1,63.9L251.8,65.1L252.3,66.6L253.4,70L253.9,72.3L252.9,74.4L252.5,75.9L253.1,77.9L255.5,78.9L257.8,79.7L259.1,81.2L260.7,81.7L262.8,81.6L265.6,81.2L267.1,80.3L268.2,80L269.3,80.4L271.8,81.3L274.8,82.2L277.4,81.7L279.8,81.4L282.2,80.9L284.5,79.2L286.5,79.3L287.9,78.2L289.9,76.5L291.6,74.7L293.1,74.3L295.4,75.2L298.6,76.4L300.5,77.9L301.8,78.4L303.2,79.5L306,79.5L309,78.9L311.4,77L313.8,76.4L315.5,75.9L317,76.2L323,79.7L324.6,81.6L326.7,81.9L328.4,82.9L331.2,84L332.7,85.1L334.7,85.8L336.1,87.3L338.4,88.3L340.5,88.8L341.3,90L341.3,90.8L341.1,91.4L338.9,94.7L334.9,101.1L331.2,106.8L325.4,115.9L322.2,120.9L323,121.1L328,123.4L329.2,123.4L331.1,122.9L332.3,122L333.5,121.9L334.6,122.7L336.3,123.8L337.5,127L338.4,128.6L340.5,129.8L342.6,131.8Z", "nb": "M334,560L333,546L347,538L355,523L355,523L369,543L372,560L334,560ZM400,320L399,321L392,329L378,330L357,328L340,333L328,329L329,285L306,302L281,301L270,286L251,284L257,272L241,254L229,228L237,223L237,211L254,203L251,187L259,177L261,164L293,144L317,139L320,134L346,136L359,57L360,45L355,29L343,18L343,0L400,0ZM372,560L369,543L355,523L373,491L361,466L367,456L362,445L373,430L374,405L375,384L381,375L357,328L357,328L378,330L392,329L399,321L400,320L400,560ZM343,0L343,18L355,29L360,45L359,57L346,136L332,121L323,120L342,91L320,77L303,80L292,75L277,82L255,79L239,49L225,41L216,28L197,14L190,17L177,10L163,1L155,6L131,2L130,0L343,0ZM130,0L131,2L155,6L163,1L177,10L190,17L190,17L194,39L185,57L154,87L119,99L102,124L96,143L80,155L68,140L57,137L45,139L44,129L52,122L49,110L64,89L58,76L47,90L30,77L36,69L31,43L41,39L46,21L57,3L57,0L130,0Z"};
