/* Inhoud van de app: woordenlijsten, werkwoorden, uitleg en het weekplan.
   Alles hier is gewone data: pas het gerust aan of breid het uit. */

const DECKS = {
  overleven: { name: "Overleven", color: "var(--coral)", items: [
    ["Más despacio, por favor", "Langzamer alstublieft"],
    ["¿Puede repetir, por favor?", "Kunt u dat herhalen?"],
    ["No entiendo", "Ik begrijp het niet"],
    ["¿Qué significa eso?", "Wat betekent dat?"],
    ["Hablo un poco de español", "Ik spreek een beetje Spaans"],
    ["¿Habla inglés?", "Spreekt u Engels?"],
    ["¿Me lo puede escribir?", "Kunt u het opschrijven?"],
    ["Buenos días", "Goedemorgen"],
    ["Buenas tardes", "Goedemiddag"],
    ["Buenas noches", "Goedenavond / welterusten"],
    ["Disculpe", "Pardon (om iemand aan te spreken)"],
    ["Perdón", "Sorry"],
    ["Muchas gracias", "Hartelijk dank"],
    ["De nada", "Graag gedaan"],
    ["Somos de Holanda", "We komen uit Nederland"],
    ["Es nuestra primera vez en el Perú", "Het is onze eerste keer in Peru"],
    ["¡Qué bonito!", "Wat mooi!"],
    ["¿Dónde está el baño?", "Waar is de wc?"],
    ["Ya", "Oké, prima"],
    ["Ahorita", "Zo meteen"],
    ["Al toque", "Meteen, snel"],
    ["¡Qué chévere!", "Wat gaaf!"]
  ]},
  basis: { name: "Basiszinnen", color: "var(--purple2)", items: [
    ["Somos holandeses", "We zijn Nederlanders"],
    ["Estoy cansado", "Ik ben moe"],
    ["Tengo hambre", "Ik heb honger"],
    ["Tengo sed", "Ik heb dorst"],
    ["Quiero agua", "Ik wil water"],
    ["¿Hay wifi?", "Is er wifi?"],
    ["No hay problema", "Geen probleem"],
    ["Me gusta mucho", "Ik vind het erg leuk"],
    ["Me gustan los mangos", "Ik houd van mango's"],
    ["Me duele la cabeza", "Ik heb hoofdpijn"],
    ["Vamos a ir a Cusco", "We gaan naar Cusco"],
    ["Tenemos que salir temprano", "We moeten vroeg vertrekken"],
    ["¿Puedo pagar con tarjeta?", "Kan ik met kaart betalen?"],
    ["¿Dónde está la plaza?", "Waar is het plein?"],
    ["¿Cuándo llegamos?", "Wanneer komen we aan?"],
    ["No sé", "Ik weet het niet"],
    ["¿Qué hora es?", "Hoe laat is het?"],
    ["Hoy", "Vandaag"],
    ["Mañana", "Morgen"],
    ["Ayer", "Gisteren"]
  ]},
  eten: { name: "Eten & markt", color: "var(--yellow)", items: [
    ["Una mesa para dos, por favor", "Een tafel voor twee graag"],
    ["¿Qué hay de menú hoy?", "Wat is het menu van vandaag?"],
    ["Quisiera el lomo saltado", "Ik wil graag de lomo saltado"],
    ["¿Y para tomar?", "En om te drinken?"],
    ["Sin picante, por favor", "Niet pittig graag"],
    ["Soy vegetariano", "Ik ben vegetariër"],
    ["La cuenta, por favor", "De rekening graag"],
    ["¿Juntos o separados?", "Samen of apart?"],
    ["Solo efectivo", "Alleen contant"],
    ["¿Aceptan tarjeta?", "Accepteert u kaart?"],
    ["¿Cuánto cuesta?", "Hoeveel kost het?"],
    ["A cinco soles el kilo", "Vijf soles per kilo"],
    ["Está un poco caro", "Het is een beetje duur"],
    ["¿Me hace un descuento?", "Geeft u korting?"],
    ["Solo estoy mirando", "Ik kijk alleen even"],
    ["No tengo cambio", "Ik heb geen wisselgeld"],
    ["¡Qué rico!", "Wat lekker!"],
    ["Agua sin gas", "Water zonder prik"],
    ["La palta", "De avocado"],
    ["El choclo", "De Andesmaïs"],
    ["El limón", "De limoen"],
    ["La chicha morada", "Paarse maïsdrank"]
  ]},
  vervoer: { name: "Vervoer & hotel", color: "var(--teal)", items: [
    ["¿Cuánto cuesta hasta el aeropuerto?", "Hoeveel kost het naar het vliegveld?"],
    ["¿Puede ser quince soles?", "Kan het vijftien soles zijn?"],
    ["A la terminal de buses, por favor", "Naar het busstation graag"],
    ["¿De dónde sale el bus a Cusco?", "Waar vertrekt de bus naar Cusco?"],
    ["Del andén tres", "Van perron drie"],
    ["¿Cuánto demora?", "Hoe lang duurt het?"],
    ["Unas diez horas, más o menos", "Ongeveer tien uur"],
    ["Aquí, por favor", "Hier graag (stoppen)"],
    ["A dos cuadras, a la derecha", "Twee blokken verder, rechts"],
    ["Siga derecho", "Ga rechtdoor"],
    ["Un pasaje de ida y vuelta", "Een retourkaartje"],
    ["Tengo una reserva para dos personas", "Ik heb een reservering voor twee personen"],
    ["¿Me presta su pasaporte?", "Mag ik uw paspoort?"],
    ["¿El desayuno está incluido?", "Is het ontbijt inbegrepen?"],
    ["¿Cuál es la clave del wifi?", "Wat is het wifi-wachtwoord?"],
    ["¿Hay agua caliente?", "Is er warm water?"],
    ["¿Podemos dejar las mochilas aquí?", "Mogen we de rugzakken hier laten?"],
    ["La ducha no funciona", "De douche doet het niet"],
    ["Una habitación matrimonial", "Een tweepersoonskamer met groot bed"]
  ]},
  trek: { name: "Trek & Manu", color: "var(--green)", items: [
    ["Hoy vamos a caminar unas seis horas", "Vandaag lopen we zo'n zes uur"],
    ["Primero subimos, después bajamos", "Eerst klimmen we, daarna dalen we"],
    ["Vamos a llegar al abra a las once", "We komen om elf uur bij de bergpas"],
    ["Aquí descansamos diez minutos", "Hier rusten we tien minuten"],
    ["El almuerzo está listo", "De lunch is klaar"],
    ["Despacio, poco a poco", "Rustig aan, stap voor stap"],
    ["¡Cuidado! Está resbaloso", "Pas op! Het is glad"],
    ["Tomen su mate de coca", "Drink jullie cocathee"],
    ["¿Cómo se sienten?", "Hoe voelen jullie je?"],
    ["Silencio, por favor. Hay un mono", "Stil alsjeblieft, er zit een aap"],
    ["Mañana nos levantamos temprano", "Morgen staan we vroeg op"],
    ["¿Cuánto falta?", "Hoe ver is het nog?"],
    ["Falta poco", "Nog een klein stukje"],
    ["¿A qué altura estamos?", "Op welke hoogte zijn we?"],
    ["Me duele la cabeza, creo que es el soroche", "Ik heb hoofdpijn, ik denk hoogteziekte"],
    ["¿Cómo se llama este animal?", "Hoe heet dit dier?"],
    ["El campamento", "De kampplaats"],
    ["La carpa", "De tent"],
    ["El arriero", "De muildierdrijver"],
    ["El nevado", "De besneeuwde berg"],
    ["La selva", "Het regenwoud"],
    ["El guacamayo", "De ara (papegaai)"],
    ["El otorongo", "De jaguar"],
    ["El lobo de río", "De reuzenotter"],
    ["El perezoso", "De luiaard"],
    ["El zancudo", "De mug"],
    ["Las botas de jebe", "De rubberlaarzen"]
  ]}
};

/* De belangrijkste woorden, per groep. Met deze ~120 woorden versta je de kern van de meeste zinnen. */
const TOP = {
  klein: { name: "Kleine woorden die alles verbinden", items: [
    ["y","en"],["o","of"],["pero","maar"],["porque","omdat"],["con","met"],["sin","zonder"],["para","voor, om te"],["por","door, via, per"],
    ["de","van, uit"],["en","in, op"],["a","naar"],["muy","heel, erg"],["más","meer"],["menos","minder"],["también","ook"],["ya","al, oké"],
    ["todavía","nog"],["aquí","hier"],["allí","daar"],["ahora","nu"],["después","daarna"],["antes","eerder"],["siempre","altijd"],["nunca","nooit"],
    ["sí","ja"],["no","nee, niet"],["bien","goed"],["mal","slecht"],["mucho","veel"],["poco","weinig"],["otro","ander"],["todo","alles"]
  ]},
  vragen: { name: "Vraagwoorden", items: [
    ["¿qué?","wat?"],["¿dónde?","waar?"],["¿adónde?","waarheen?"],["¿cuándo?","wanneer?"],["¿cuánto?","hoeveel?"],["¿cómo?","hoe? / wat zei u?"],
    ["¿quién?","wie?"],["¿cuál?","welke?"],["¿por qué?","waarom?"]
  ]},
  doen: { name: "Werkwoorden die je overal hoort", items: [
    ["ser","zijn (blijvend)"],["estar","zijn (toestand, plek)"],["tener","hebben"],["ir","gaan"],["hacer","doen, maken"],["poder","kunnen"],
    ["querer","willen"],["hay","er is / er zijn"],["decir","zeggen"],["ver","zien"],["dar","geven"],["saber","weten"],["venir","komen"],
    ["comer","eten"],["beber","drinken"],["hablar","spreken"],["pagar","betalen"],["necesitar","nodig hebben"],["buscar","zoeken"],
    ["llegar","aankomen"],["salir","vertrekken"],["subir","omhoog gaan, instappen"],["bajar","afdalen, uitstappen"],["caminar","lopen"],["dormir","slapen"]
  ]},
  hoe: { name: "Hoe is het?", items: [
    ["bueno","goed"],["malo","slecht"],["grande","groot"],["pequeño","klein"],["caro","duur"],["barato","goedkoop"],["caliente","heet, warm"],
    ["frío","koud"],["cerca","dichtbij"],["lejos","ver weg"],["rápido","snel"],["lento","langzaam"],["fácil","makkelijk"],["difícil","moeilijk"],
    ["bonito","mooi"],["rico","lekker"],["cansado","moe"],["listo","klaar"],["abierto","open"],["cerrado","dicht"],["libre","vrij"],["lleno","vol"]
  ]},
  plek: { name: "Mensen en plekken", items: [
    ["el señor","de meneer"],["la señora","de mevrouw"],["el amigo","de vriend"],["el guía","de gids"],["el baño","de wc"],["la calle","de straat"],
    ["la plaza","het plein"],["el mercado","de markt"],["el pueblo","het dorp"],["la ciudad","de stad"],["la montaña","de berg"],["el río","de rivier"],
    ["la tienda","de winkel"],["el aeropuerto","het vliegveld"],["la izquierda","links"],["la derecha","rechts"]
  ]}
};

const PERSONS = [["yo","ik"],["tú","jij"],["él / ella / usted","hij / zij / u"],["nosotros","wij"],["ellos / ustedes","zij / jullie"]];
const REGULAR = [
  ["hablar","spreken"],["tomar","nemen, drinken"],["necesitar","nodig hebben"],["buscar","zoeken"],["llegar","aankomen"],
  ["caminar","lopen"],["pagar","betalen"],["comprar","kopen"],["trabajar","werken"],["viajar","reizen"],["bajar","afdalen"],
  ["comer","eten"],["beber","drinken"],["aprender","leren"],["comprender","begrijpen"],["vender","verkopen"],
  ["vivir","wonen"],["subir","omhoog gaan"],["escribir","schrijven"],["abrir","openen"],["compartir","delen"]
];
/* type: 'boot' = klinkerwissel (laars), 'go' = ik-vorm op -go, 'eigen' = helemaal eigen */
const IRREGULAR = {
  ser:     ["zijn (blijvend)", "eigen", ["soy","eres","es","somos","son"]],
  estar:   ["zijn (toestand, plek)", "eigen", ["estoy","estás","está","estamos","están"]],
  ir:      ["gaan", "eigen", ["voy","vas","va","vamos","van"]],
  tener:   ["hebben", "go", ["tengo","tienes","tiene","tenemos","tienen"]],
  hacer:   ["doen, maken", "go", ["hago","haces","hace","hacemos","hacen"]],
  venir:   ["komen", "go", ["vengo","vienes","viene","venimos","vienen"]],
  decir:   ["zeggen", "go", ["digo","dices","dice","decimos","dicen"]],
  salir:   ["vertrekken", "go", ["salgo","sales","sale","salimos","salen"]],
  poder:   ["kunnen", "boot", ["puedo","puedes","puede","podemos","pueden"]],
  querer:  ["willen", "boot", ["quiero","quieres","quiere","queremos","quieren"]],
  dormir:  ["slapen", "boot", ["duermo","duermes","duerme","dormimos","duermen"]],
  volver:  ["terugkomen", "boot", ["vuelvo","vuelves","vuelve","volvemos","vuelven"]],
  empezar: ["beginnen", "boot", ["empiezo","empiezas","empieza","empezamos","empiezan"]],
  pedir:   ["bestellen, vragen", "boot", ["pido","pides","pide","pedimos","piden"]],
  saber:   ["weten", "eigen", ["sé","sabes","sabe","sabemos","saben"]],
  dar:     ["geven", "eigen", ["doy","das","da","damos","dan"]],
  ver:     ["zien", "eigen", ["veo","ves","ve","vemos","ven"]]
};
const ENDINGS = { ar:["o","as","a","amos","an"], er:["o","es","e","emos","en"], ir:["o","es","e","imos","en"] };

const PRON = [
  ["a, e, i, o, u","Altijd kort en zuiver, nooit een tweeklank. De e is nooit 'ee'.",["mesa","casa","libro","uno"]],
  ["j, ge, gi","Harde g of ch, zoals in 'lachen'.",["jugo","gente","Cajamarca","ají"]],
  ["g (ga, go, gu)","Zachte g, zoals in het Franse 'garçon'.",["gato","agua","guacamayo","gracias"]],
  ["h","Stom: nooit uitspreken.",["hola","hay","hora","huevo"]],
  ["ll, y","Als een j.",["llama","calle","yo","playa"]],
  ["ñ","Als 'nj'.",["mañana","baño","niño","señor"]],
  ["v","Klinkt als een b.",["vino","vamos","nevado","verde"]],
  ["z, ce, ci","Een s (geen Engelse 'th' in Latijns-Amerika).",["cerveza","ciudad","plaza","once"]],
  ["qu","Een k; de u hoor je niet.",["queso","quiero","aquí","Quechua"]],
  ["r / rr","Korte tik met de tongpunt; rr en r aan het begin rollen.",["pero","perro","río","carro"]],
  ["Klemtoon","Eindigt op klinker, n of s: voorlaatste lettergreep. Anders: laatste. Een accent wint altijd.",["hablan","hablar","ciudad","autobús","música","Perú"]],
  ["Peruaanse woorden","Woorden die je vooral in Peru hoort.",["palta","choclo","chévere","al toque","ahorita","soroche"]]
];

/* Uitleg-kaartjes: één per dag in de missie. ex = voorbeelden [Spaans, Nederlands]. */
const CONCEPTS = {
  klanken: { t:"Spaans lees je zoals je het schrijft", b:"Klinkers zijn altijd kort en zuiver. De <b>h</b> zeg je nooit, <b>j</b> klinkt als de g in 'lachen', <b>ll</b> als een j en <b>ñ</b> als 'nj'.", ex:[["hola","hallo"],["jugo","sap"],["llama","lama"],["mañana","morgen"]] },
  klemtoon: { t:"Waar ligt de klemtoon?", b:"Eindigt een woord op een klinker, <b>n</b> of <b>s</b>? Dan ligt de klemtoon op de voorlaatste lettergreep. Anders op de laatste. Staat er een accent, dan ligt de klemtoon daar.", ex:[["hablan","ze spreken"],["hablar","spreken"],["autobús","bus"],["música","muziek"]] },
  vragen: { t:"Vragen herken je aan het eerste woord", b:"Vraagwoorden staan vooraan en hebben altijd een accent. Vang je alleen dat eerste woord op, dan weet je al waar de vraag over gaat.", ex:[["¿Dónde está?","Waar is het?"],["¿Cuánto cuesta?","Hoeveel kost het?"],["¿Cuándo sale?","Wanneer vertrekt het?"]] },
  serestar: { t:"Ser of estar?", b:"<b>Ser</b> gebruik je voor wat iets <i>is</i>: wie, herkomst, eigenschap, tijd. <b>Estar</b> voor hoe of waar iets <i>is</i>: gevoel, toestand, plek.", ex:[["Soy holandés","Ik ben Nederlander"],["Estoy cansado","Ik ben moe"],["¿Dónde está el baño?","Waar is de wc?"]] },
  geslacht: { t:"El of la?", b:"Woorden op <b>-o</b> zijn meestal mannelijk (<i>el</i>), woorden op <b>-a</b> vrouwelijk (<i>la</i>). In het meervoud wordt het <i>los</i> en <i>las</i>. Een bijvoeglijk naamwoord komt erachter.", ex:[["el río","de rivier"],["la montaña","de berg"],["las montañas altas","de hoge bergen"]] },
  uitgang: { t:"Het einde van het werkwoord vertelt wie het doet", b:"<i>Yo</i> en <i>tú</i> laat je meestal weg. Luister naar het einde: <b>-o</b> is ik, <b>-s</b> is jij, <b>-mos</b> is wij en <b>-n</b> is zij of jullie.", ex:[["hablo","ik spreek"],["hablas","jij spreekt"],["hablamos","wij spreken"],["hablan","zij spreken"]] },
  arerir: { t:"Drie groepen, één patroon", b:"Haal <b>-ar</b>, <b>-er</b> of <b>-ir</b> eraf en plak de uitgang erachter. Bij <i>-ar</i> draait alles om de <b>a</b>, bij <i>-er</i> en <i>-ir</i> om de <b>e</b>. Alleen de wij-vorm verschilt: <i>comemos</i> tegenover <i>vivimos</i>.", ex:[["como","ik eet"],["comes","jij eet"],["vivimos","wij wonen"],["viven","zij wonen"]] },
  gustar: { t:"Gustar: 'het bevalt mij'", b:"Wat je leuk vindt, is het onderwerp. Bij één ding zeg je <b>gusta</b>, bij meer dingen <b>gustan</b>. <i>Me duele</i> (het doet pijn) werkt net zo.", ex:[["Me gusta el café","Ik vind koffie lekker"],["Me gustan los mangos","Ik houd van mango's"],["Me duelen los pies","Mijn voeten doen pijn"]] },
  laars: { t:"Laarswerkwoorden", b:"Bij deze werkwoorden verandert de klinker in de stam: e → <b>ie</b>, o → <b>ue</b>. Dat gebeurt overal behalve bij <i>nosotros</i>. Zet je de vormen onder elkaar, dan vormen de veranderde vormen een laars.", ex:[["quiero","ik wil"],["queremos","wij willen"],["puedo","ik kan"],["podemos","wij kunnen"]] },
  go: { t:"De -go club", b:"Bij een paar veelgebruikte werkwoorden eindigt alleen de ik-vorm op <b>-go</b>. De rest gaat bijna normaal.", ex:[["tengo","ik heb"],["hago","ik doe"],["vengo","ik kom"],["salgo","ik vertrek"]] },
  iraa: { t:"De toekomst zonder nieuwe tijd", b:"<b>Ir a</b> + heel werkwoord betekent 'gaan doen'. Met <b>tener que</b> + heel werkwoord zeg je 'moeten'. Zo kom je weken vooruit.", ex:[["Vamos a subir mañana","We gaan morgen klimmen"],["Tengo que pagar","Ik moet betalen"],["¿Vas a venir?","Kom je ook?"]] },
  getallen: { t:"Getallen boven de 30", b:"Vanaf 31 zeg je tiental + <b>y</b> + eenheid. Let op <i>sesenta</i> (60) en <i>setenta</i> (70): die verwar je makkelijk.", ex:[["treinta y cinco","35"],["sesenta","60"],["setenta","70"],["noventa y nueve","99"]] },
  prijzen: { t:"Prijzen in soles", b:"Een bedrag met cijfers achter de komma hoor je meestal met <b>con</b>. S/ 12,50 klinkt als 'doce soles con cincuenta'.", ex:[["doce soles con cincuenta","S/ 12,50"],["un sol","S/ 1"],["cincuenta céntimos","S/ 0,50"]] },
  klok: { t:"Hoe laat?", b:"Bij één uur zeg je <b>es la</b>, bij alle andere uren <b>son las</b>. <i>Y media</i> betekent half over, dus <i>las siete y media</i> is 7:30. Dat is géén 'half zeven'!", ex:[["Es la una","Het is één uur"],["Son las siete y media","Het is 7:30"],["Son las ocho menos cuarto","Het is kwart voor acht"]] },
  usted: { t:"Usted: de beleefde 'u'", b:"In Peru zeg je vaak <b>usted</b> tegen onbekenden. Je vervoegt het werkwoord dan zoals bij hij of zij. Voor jullie zeg je altijd <b>ustedes</b>.", ex:[["¿Habla inglés?","Spreekt u Engels?"],["¿Puede repetir?","Kunt u het herhalen?"],["Tomen agua","Drinken jullie water"]] },
  verleden: { t:"Gidsen praten in de verleden tijd", b:"Je hoeft het niet te kunnen, maar wel te herkennen. Eindigt een werkwoord op <b>-ó</b> of <b>-ió</b>, dan deed hij of zij iets. Op <b>-aron</b> of <b>-ieron</b>: dan deden zij iets. <i>Fue</i> betekent 'was' of 'ging'.", ex:[["Los incas construyeron esto","De Inca's bouwden dit"],["El rey vivió aquí","De koning woonde hier"],["Fue muy importante","Het was heel belangrijk"]] },
  ontkennen: { t:"Nee zeggen", b:"Zet <b>no</b> vóór het werkwoord. Twee keer ontkennen is in het Spaans gewoon goed.", ex:[["No entiendo","Ik begrijp het niet"],["No hay nada","Er is niets"],["No tengo cambio","Ik heb geen wisselgeld"]] },
  verklein: { t:"Peruanen houden van -ito", b:"<i>Un momentito</i>, <i>ahorita</i>, <i>cafecito</i>. Een verkleinwoord klinkt vriendelijk, het hoeft niet echt klein te zijn. <i>Ahorita</i> kan 'nu meteen' maar ook 'straks' betekenen.", ex:[["Un momentito","Een momentje"],["Ahorita","Zo meteen"],["Un cafecito","Een kopje koffie"]] }
};

/* Weekplan: elke week een focus. De missie van de dag oefent de focus en herhaalt eerdere weken. */
const PLAN = [
  { t:"Klanken & overleven", decks:["overleven"], concepts:["klanken","klemtoon","verklein"] },
  { t:"Vragen stellen", decks:["overleven"], top:["vragen","klein"], concepts:["vragen","usted","ontkennen"] },
  { t:"Basiszinnen", decks:["basis"], top:["klein"], concepts:["serestar","geslacht","gustar"] },
  { t:"De belangrijkste woorden", decks:["basis"], top:["hoe","plek","doen"], concepts:["geslacht","uitgang"] },
  { t:"Regelmatige werkwoorden", decks:["basis"], conj:"reg", concepts:["uitgang","arerir"] },
  { t:"Werkwoorden in actie", top:["doen"], conj:"reg", concepts:["arerir","gustar"] },
  { t:"Onregelmatig, deel 1", conj:"irr1", decks:["basis"], concepts:["serestar","go"] },
  { t:"Onregelmatig, deel 2", conj:"irr2", decks:["basis"], concepts:["laars","iraa"] },
  { t:"Getallen & prijzen", num:true, decks:["eten"], concepts:["getallen","prijzen","klok"] },
  { t:"Eten & markt", decks:["eten"], num:true, concepts:["prijzen","gustar"] },
  { t:"Vervoer & hotel", decks:["vervoer"], num:true, concepts:["klok","usted"] },
  { t:"Trek & Manu", decks:["trek"], concepts:["verleden","iraa"] }
];
const IRR1 = ["ser","estar","ir","tener","hacer"];
const IRR2 = ["poder","querer","venir","decir","salir","dormir","pedir","saber","dar","ver","volver","empezar"];

const LEVELS = ["Turista","Mochilero","Caminante","Explorador","Chasqui","Andinista","Guía","Cóndor","Inca"];

const CHEERS = [
  ["¡Vamos!","Kom op!"],["¡Muy bien!","Heel goed!"],["¡Qué chévere!","Wat gaaf!"],["¡Sigue así!","Ga zo door!"],
  ["¡Poco a poco!","Stap voor stap!"],["¡Excelente!","Uitstekend!"],["¡Ya casi!","Bijna!"]
];
/* ---------- extra thema's (uitbreiding) ---------- */
Object.assign(DECKS, {
  praten: { name: "Smalltalk", color: "var(--purple2)", items: [
    ["¿Cómo se llama usted?", "Hoe heet u?"],
    ["Me llamo Rosa", "Ik heet Rosa"],
    ["Mucho gusto", "Aangenaam"],
    ["Igualmente", "Insgelijks"],
    ["¿De dónde son ustedes?", "Waar komen jullie vandaan?"],
    ["Somos de Leiden, cerca de Ámsterdam", "We komen uit Leiden, vlak bij Amsterdam"],
    ["¿Cuánto tiempo se quedan en el Perú?", "Hoe lang blijven jullie in Peru?"],
    ["Tres semanas", "Drie weken"],
    ["¿Es su primera vez aquí?", "Is het uw eerste keer hier?"],
    ["Estamos de vacaciones", "We zijn op vakantie"],
    ["¿A qué se dedica?", "Wat voor werk doet u?"],
    ["Trabajo en una empresa de consultoría", "Ik werk bij een adviesbureau"],
    ["¿Le gusta el Perú?", "Vindt u Peru leuk?"],
    ["Me encanta", "Ik vind het geweldig"],
    ["¿Tiene hijos?", "Heeft u kinderen?"],
    ["¿En serio?", "Echt waar?"],
    ["Claro", "Natuurlijk"],
    ["Con permiso", "Mag ik even erlangs?"],
    ["Hasta luego", "Tot ziens"],
    ["¡Buen viaje!", "Goede reis!"]
  ]},
  weer: { name: "Weer & spullen", color: "var(--blue)", items: [
    ["Hace frío", "Het is koud"],
    ["Hace calor", "Het is warm"],
    ["Hace sol", "De zon schijnt"],
    ["Está lloviendo", "Het regent"],
    ["Va a llover", "Het gaat regenen"],
    ["Hay mucho viento", "Het waait hard"],
    ["¿Qué tiempo va a hacer mañana?", "Wat voor weer wordt het morgen?"],
    ["Tengo frío", "Ik heb het koud"],
    ["La chompa", "De trui"],
    ["La casaca", "De jas"],
    ["El gorro", "De muts"],
    ["Los guantes", "De handschoenen"],
    ["El poncho de lluvia", "De regenponcho"],
    ["El bloqueador", "De zonnebrand"],
    ["Los lentes de sol", "De zonnebril"],
    ["La linterna", "De zaklamp"],
    ["El cargador", "De oplader"],
    ["Necesito comprar pilas", "Ik moet batterijen kopen"],
    ["¿Dónde puedo lavar la ropa?", "Waar kan ik kleren wassen?"],
    ["La lavandería", "De wasserette"]
  ]},
  gezond: { name: "Gezondheid & nood", color: "var(--coral)", items: [
    ["¡Ayuda!", "Help!"],
    ["Necesito un médico", "Ik heb een dokter nodig"],
    ["Llame a una ambulancia", "Bel een ambulance"],
    ["Es urgente", "Het is dringend"],
    ["¿Dónde está la farmacia?", "Waar is de apotheek?"],
    ["Me siento mal", "Ik voel me niet goed"],
    ["Tengo dolor de estómago", "Ik heb buikpijn"],
    ["Tengo fiebre", "Ik heb koorts"],
    ["Tengo náuseas", "Ik ben misselijk"],
    ["Estoy mareado", "Ik ben duizelig"],
    ["¿Tiene algo para el soroche?", "Heeft u iets tegen hoogteziekte?"],
    ["Una pastilla cada ocho horas", "Eén tablet per acht uur"],
    ["Soy alérgico a la penicilina", "Ik ben allergisch voor penicilline"],
    ["Me robaron la cartera", "Mijn portemonnee is gestolen"],
    ["He perdido mi pasaporte", "Ik ben mijn paspoort kwijt"],
    ["¿Dónde está la comisaría?", "Waar is het politiebureau?"],
    ["Tengo seguro de viaje", "Ik heb een reisverzekering"],
    ["El hospital", "Het ziekenhuis"],
    ["El oxígeno", "De zuurstof"]
  ]},
  cusco: { name: "Cusco & Machu Picchu", color: "var(--orange)", items: [
    ["Los incas construyeron este templo", "De Inca's bouwden deze tempel"],
    ["Esta piedra tiene doce ángulos", "Deze steen heeft twaalf hoeken"],
    ["Cusco fue la capital del imperio inca", "Cusco was de hoofdstad van het Incarijk"],
    ["Los españoles llegaron en 1532", "De Spanjaarden kwamen in 1532"],
    ["¿A qué hora sale el primer bus a Machu Picchu?", "Hoe laat gaat de eerste bus naar Machu Picchu?"],
    ["Tienen que mostrar su entrada y su pasaporte", "Jullie moeten je kaartje en paspoort laten zien"],
    ["Está prohibido tocar las piedras", "Het is verboden de stenen aan te raken"],
    ["¿Podemos subir a Huayna Picchu?", "Mogen we Huayna Picchu beklimmen?"],
    ["El templo", "De tempel"],
    ["La piedra", "De steen"],
    ["Las terrazas", "De terrassen"],
    ["Las ruinas", "De ruïnes"],
    ["El imperio", "Het rijk"],
    ["El emperador", "De keizer"],
    ["El Valle Sagrado", "De Heilige Vallei"],
    ["El siglo quince", "De vijftiende eeuw"],
    ["La entrada", "Het toegangskaartje"]
  ]},
  woestijn: { name: "Huacachina & woestijn", color: "var(--yellow)", items: [
    ["El desierto", "De woestijn"],
    ["La duna", "Het duin"],
    ["La arena", "Het zand"],
    ["El oasis", "De oase"],
    ["La laguna", "De lagune"],
    ["El atardecer", "De zonsondergang"],
    ["¿Cuánto cuesta el tour en buggy?", "Hoeveel kost de buggytour?"],
    ["¿A qué hora es el atardecer?", "Hoe laat is de zonsondergang?"],
    ["¡Agárrense fuerte!", "Houd je goed vast!"],
    ["Acuéstense sobre la tabla", "Ga op de plank liggen"],
    ["Los pies atrás, la cabeza adelante", "Voeten naar achteren, hoofd naar voren"],
    ["¡Qué emoción!", "Wat spannend!"],
    ["Hace mucho calor al mediodía", "Rond het middaguur is het erg heet"],
    ["La bodega", "De wijnmakerij"],
    ["Una degustación de pisco, por favor", "Een pisco-proeverij graag"],
    ["Vamos a tomar el bus a Ica", "We nemen de bus naar Ica"]
  ]}
});

Object.assign(CONCEPTS, {
  voorstellen: { t:"Jezelf voorstellen", b:"Met <b>me llamo</b> zeg je hoe je heet en met <b>soy de</b> of <b>somos de</b> waar je vandaan komt. Tegen een gids zeg je <i>usted</i>. Medereizigers van je eigen leeftijd mag je met <i>tú</i> aanspreken.", ex:[["Me llamo Rosa","Ik heet Rosa"],["Somos de Holanda","We komen uit Nederland"],["Mucho gusto","Aangenaam"]] },
  hace: { t:"Het weer met hacer", b:"Voor het weer gebruik je <b>hace</b>, letterlijk 'het maakt': <i>hace frío</i>, <i>hace calor</i>, <i>hace sol</i>. Regen is een werkwoord: <i>llueve</i> of <i>está lloviendo</i>.", ex:[["Hace frío","Het is koud"],["Hace sol","De zon schijnt"],["Va a llover","Het gaat regenen"]] },
  tener: { t:"Tener: 'hebben' waar wij 'zijn' zeggen", b:"Zeggen wij 'ik ben', dan zegt een Spanjaard vaak 'ik heb': <b>tengo frío</b> (ik heb het koud), <b>tengo hambre</b>, <b>tengo sed</b>, <b>tengo miedo</b> (ik ben bang). Ook je leeftijd 'heb' je: <i>tengo cuarenta años</i>.", ex:[["Tengo frío","Ik heb het koud"],["Tengo sed","Ik heb dorst"],["Tengo fiebre","Ik heb koorts"]] },
  nood: { t:"Hulp vragen", b:"Begin met <b>necesito</b> (ik heb nodig) of <b>¿dónde está…?</b>. In Peru bel je <b>105</b> voor de politie, <b>106</b> voor een ambulance (SAMU) en <b>116</b> voor de brandweer. Bel bij problemen ook je reisverzekering.", ex:[["Necesito un médico","Ik heb een dokter nodig"],["¿Dónde está la farmacia?","Waar is de apotheek?"],["Es urgente","Het is dringend"]] }
});

/* Weekplan van 18 weken: elke week een focus, de missie herhaalt ook eerdere weken. */
PLAN.length = 0;
PLAN.push(
  { t:"Klanken & overleven", decks:["overleven"], concepts:["klanken","klemtoon","verklein"] },
  { t:"Vragen stellen", decks:["overleven"], top:["vragen","klein"], concepts:["vragen","usted","ontkennen"] },
  { t:"Basiszinnen", decks:["basis"], top:["klein"], concepts:["serestar","geslacht","gustar"] },
  { t:"De belangrijkste woorden", decks:["basis"], top:["hoe","plek","doen"], concepts:["geslacht","uitgang"] },
  { t:"Smalltalk", decks:["praten"], top:["vragen"], concepts:["voorstellen","usted"] },
  { t:"Regelmatige werkwoorden", decks:["basis"], conj:"reg", concepts:["uitgang","arerir"] },
  { t:"Werkwoorden in actie", top:["doen"], decks:["praten"], conj:"reg", concepts:["arerir","gustar"] },
  { t:"Onregelmatig, deel 1", conj:"irr1", decks:["basis"], concepts:["serestar","go","tener"] },
  { t:"Onregelmatig, deel 2", conj:"irr2", decks:["basis"], concepts:["laars","iraa"] },
  { t:"Getallen & prijzen", num:true, decks:["eten"], concepts:["getallen","prijzen","klok"] },
  { t:"Eten & markt", decks:["eten"], num:true, concepts:["prijzen","gustar"] },
  { t:"Vervoer & hotel", decks:["vervoer"], num:true, concepts:["klok","usted"] },
  { t:"Weer & spullen", decks:["weer"], concepts:["hace","tener"] },
  { t:"Gezondheid & noodgevallen", decks:["gezond"], concepts:["nood","tener"] },
  { t:"Trek & Manu", decks:["trek"], concepts:["iraa","verleden"] },
  { t:"Cusco & Machu Picchu", decks:["cusco"], conj:"all", concepts:["verleden","getallen"] },
  { t:"Huacachina & woestijn", decks:["woestijn"], concepts:["hace","iraa"] },
  { t:"Reisklaar!", decks:Object.keys(DECKS), top:Object.keys(TOP), conj:"all", num:true, concepts:["klanken","serestar","uitgang","laars","prijzen","klok","verleden","nood"], final:true }
);

LEVELS.length = 0;
LEVELS.push("Turista","Mochilero","Viajero","Caminante","Explorador","Aventurero","Arriero","Chasqui","Andinista","Guía","Puma","Cóndor","Apu","Inca","Sapa Inca");

/* Luisterverhaaltjes: een gids, chauffeur of verkoper vertelt; jij beantwoordt vragen. w = vanaf welke week ze in de missie komen. */
const STORIES = [
  { id:"taxi", w:1, t:"Taxi vanaf het vliegveld", who:"de taxichauffeur",
    s:["Buenas noches. ¿Adónde van?","Al hotel en Miraflores son cuarenta soles.","Hay mucho tráfico ahora.","El viaje demora unos cuarenta y cinco minutos."],
    nl:"Goedenavond. Waar gaan jullie heen? Naar het hotel in Miraflores is veertig soles. Er is nu veel verkeer. De rit duurt ongeveer drie kwartier.",
    q:[["Hoeveel kost de rit?",["40 soles","14 soles","45 soles","4 soles"],0],["Hoe lang duurt de rit?",["Ongeveer 45 minuten","Ongeveer 15 minuten","Ongeveer 4 uur","Ongeveer 5 minuten"],0],["Waarom duurt het lang?",["Er is veel verkeer","De weg is dicht","Het regent","De taxi is oud"],0]] },
  { id:"hotel", w:2, t:"Inchecken in Cusco", who:"de receptie",
    s:["Bienvenidos al hotel.","Su habitación está en el segundo piso.","El desayuno es de seis a nueve y media.","Hay mate de coca gratis en la recepción, para el soroche."],
    nl:"Welkom in het hotel. Jullie kamer is op de tweede verdieping. Het ontbijt is van zes tot half tien. Er is gratis cocathee bij de receptie, tegen hoogteziekte.",
    q:[["Op welke verdieping is de kamer?",["De tweede","De eerste","De zesde","De negende"],0],["Hoe laat is het ontbijt?",["Van 6:00 tot 9:30","Van 7:00 tot 9:00","Van 6:30 tot 9:00","Van 9:00 tot 10:30"],0],["Wat is gratis?",["Cocathee","Het ontbijt","Een taxi","De wifi"],0]] },
  { id:"rosa", w:4, t:"De gids stelt zich voor", who:"gids Rosa",
    s:["Me llamo Rosa y soy de Ollantaytambo.","Mi familia es quechua.","Hablo quechua, español y un poco de inglés.","Soy guía desde hace diez años."],
    nl:"Ik heet Rosa en ik kom uit Ollantaytambo. Mijn familie is Quechua. Ik spreek Quechua, Spaans en een beetje Engels. Ik ben al tien jaar gids.",
    q:[["Waar komt Rosa vandaan?",["Ollantaytambo","Lima","Cusco","Arequipa"],0],["Hoeveel talen spreekt ze?",["Drie","Twee","Eén","Vier"],0],["Hoe lang is ze al gids?",["Tien jaar","Twee jaar","Twaalf jaar","Een jaar"],0]] },
  { id:"menu", w:5, t:"Het menu van de dag", who:"de ober",
    s:["Hoy de menú tenemos de entrada sopa de quinua o ceviche.","De segundo, lomo saltado o ají de gallina.","La bebida es chicha morada.","El menú cuesta quince soles."],
    nl:"Vandaag hebben we als voorgerecht quinoasoep of ceviche. Als hoofdgerecht lomo saltado of ají de gallina. Het drankje is chicha morada. Het menu kost vijftien soles.",
    q:[["Wat zijn de voorgerechten?",["Quinoasoep of ceviche","Lomo saltado of soep","Ceviche of kip","Salade of soep"],0],["Welk drankje hoort erbij?",["Chicha morada","Cocathee","Pisco","Water"],0],["Wat kost het menu?",["15 soles","50 soles","5 soles","13 soles"],0]] },
  { id:"mercado", w:6, t:"Op de markt", who:"de verkoopster",
    s:["Hola, caserita.","Las paltas están a seis soles el kilo.","Los mangos están muy dulces hoy, a cuatro soles el kilo.","Si lleva dos kilos de mango, le dejo en siete soles."],
    nl:"Hallo, klant. De avocado's zijn zes soles per kilo. De mango's zijn vandaag heel zoet, vier soles per kilo. Als je twee kilo mango neemt, krijg je ze voor zeven soles.",
    q:[["Wat kost een kilo avocado?",["6 soles","7 soles","4 soles","2 soles"],0],["Wat is de aanbieding?",["2 kilo mango voor 7 soles","2 kilo avocado voor 6 soles","Mango's gratis","1 kilo mango voor 2 soles"],0],["Hoe zijn de mango's vandaag?",["Heel zoet","Duur","Niet rijp","Uitverkocht"],0]] },
  { id:"bus", w:8, t:"Nachtbus naar Arequipa", who:"het busstation",
    s:["El bus a Arequipa sale a las ocho y media de la noche, del andén cuatro.","El viaje dura diez horas.","Llegamos mañana a las seis y media.","Pueden llevar una maleta grande y una mochila pequeña."],
    nl:"De bus naar Arequipa vertrekt om half negen 's avonds van perron vier. De reis duurt tien uur. We komen morgen om half zeven aan. Jullie mogen één grote koffer en één kleine rugzak meenemen.",
    q:[["Hoe laat vertrekt de bus?",["20:30","8:00","18:30","21:30"],0],["Van welk perron?",["Perron 4","Perron 8","Perron 10","Perron 2"],0],["Hoe laat komt de bus aan?",["6:30","10:00","7:30","8:30"],0]] },
  { id:"tiempo", w:10, t:"Het weerbericht van de gids", who:"de gids",
    s:["Mañana va a llover por la tarde.","En la mañana hace sol, pero hace frío: unos dos grados.","Lleven guantes, gorro y el poncho de lluvia."],
    nl:"Morgen gaat het 's middags regenen. 's Ochtends schijnt de zon, maar het is koud: zo'n twee graden. Neem handschoenen, een muts en de regenponcho mee.",
    q:[["Wanneer gaat het regenen?",["'s Middags","'s Ochtends","'s Nachts","Niet"],0],["Hoe koud is het 's ochtends?",["Ongeveer 2 graden","Ongeveer 12 graden","Ongeveer 20 graden","Onder de min 10"],0],["Wat moet je meenemen?",["Handschoenen, muts en regenponcho","Zonnebrand en water","Een zaklamp","Een slaapzak"],0]] },
  { id:"farmacia", w:11, t:"Bij de apotheek", who:"de apotheker",
    s:["Para el soroche, tome estas pastillas.","Una pastilla cada ocho horas.","Tome mucha agua y no beba alcohol hoy.","Si tiene mucho dolor de cabeza, vaya al médico."],
    nl:"Neem deze tabletten tegen de hoogteziekte. Eén tablet per acht uur. Drink veel water en vandaag geen alcohol. Als u veel hoofdpijn heeft, ga dan naar de dokter.",
    q:[["Hoe vaak neem je een tablet?",["Elke 8 uur","Elke 2 uur","Eén keer per dag","Elke 4 uur"],0],["Wat mag je vandaag niet?",["Alcohol drinken","Water drinken","Wandelen","Slapen"],0],["Wanneer ga je naar de dokter?",["Bij veel hoofdpijn","Morgenvroeg","Na acht uur","Nooit"],0]] },
  { id:"abra", w:12, t:"De zwaarste trekdag", who:"de trekgids",
    s:["Buenos días a todos.","Hoy es el día más difícil.","Vamos a subir hasta el abra, a cuatro mil seiscientos metros.","Salimos a las cinco y caminamos unas ocho horas.","El almuerzo es después del abra."],
    nl:"Goedemorgen allemaal. Vandaag is de zwaarste dag. We klimmen naar de bergpas, op 4600 meter. We vertrekken om vijf uur en lopen ongeveer acht uur. De lunch is na de pas.",
    q:[["Hoe hoog is de bergpas?",["4600 meter","460 meter","4060 meter","6400 meter"],0],["Hoe laat vertrekken jullie?",["Om 5 uur","Om 8 uur","Om 6 uur","Om 4 uur"],0],["Wanneer is de lunch?",["Na de bergpas","Voor de bergpas","Om 12 uur","Er is geen lunch"],0]] },
  { id:"manu", w:13, t:"Een luiaard in Manu", who:"de junglegids",
    s:["Silencio, por favor.","Allí, en el árbol grande, hay un perezoso.","No se mueve mucho: duerme casi veinte horas al día.","Mañana muy temprano vamos a la collpa para ver los guacamayos."],
    nl:"Stil alsjeblieft. Daar, in de grote boom, zit een luiaard. Hij beweegt niet veel: hij slaapt bijna twintig uur per dag. Morgen heel vroeg gaan we naar de kleilik om de ara's te zien.",
    q:[["Welk dier zit in de boom?",["Een luiaard","Een aap","Een jaguar","Een ara"],0],["Hoeveel slaapt het dier?",["Bijna 20 uur per dag","2 uur per dag","12 uur per dag","De hele nacht"],0],["Wat doen jullie morgen?",["Ara's kijken bij de kleilik","Varen op de rivier","Uitslapen","Naar Cusco"],0]] },
  { id:"machu", w:14, t:"Rondleiding Machu Picchu", who:"de gids",
    s:["Machu Picchu fue construida en el siglo quince por el emperador Pachacútec.","Aquí vivían unas setecientas personas.","Este es el Templo del Sol.","En el solsticio, el sol entra por esta ventana."],
    nl:"Machu Picchu werd in de vijftiende eeuw gebouwd door keizer Pachacútec. Hier woonden zo'n zevenhonderd mensen. Dit is de Zonnetempel. Op de zonnewende valt de zon door dit raam naar binnen.",
    q:[["Wie liet Machu Picchu bouwen?",["Keizer Pachacútec","De Spanjaarden","Rosa","Keizer Atahualpa"],0],["Hoeveel mensen woonden er?",["Ongeveer 700","Ongeveer 70","Ongeveer 7000","Ongeveer 1500"],0],["Wat is bijzonder aan het raam?",["De zon valt erdoor op de zonnewende","Je ziet er de rivier","Het is van goud","Het is nieuw"],0]] },
  { id:"buggy", w:15, t:"Buggytour in Huacachina", who:"de chauffeur",
    s:["El tour en buggy sale a las cuatro de la tarde y dura dos horas.","Vamos a hacer sandboard en tres dunas.","Después vemos el atardecer en el desierto.","Lleven bloqueador y agua, porque hace mucho calor."],
    nl:"De buggytour vertrekt om vier uur 's middags en duurt twee uur. We gaan op drie duinen sandboarden. Daarna kijken we naar de zonsondergang in de woestijn. Neem zonnebrand en water mee, want het is erg heet.",
    q:[["Hoe laat vertrekt de tour?",["16:00","14:00","4:00","12:00"],0],["Op hoeveel duinen ga je sandboarden?",["Drie","Twee","Vier","Tien"],0],["Wat moet je meenemen?",["Zonnebrand en water","Een jas","Een zaklamp","Je paspoort"],0]] }
];

/* ---------- Spiekbrief voor onderweg ---------- */
const SPIEK = [
  { id:"nood", t:"Nood", c:"var(--coral)", nums:[["Politie","105"],["Ambulance (SAMU)","106"],["Brandweer","116"]], rows:[
    ["¡Ayuda!","Help!"],["Necesito un médico","Ik heb een dokter nodig"],["Llame a una ambulancia, por favor","Bel een ambulance alstublieft"],
    ["¿Dónde está el hospital más cercano?","Waar is het dichtstbijzijnde ziekenhuis?"],["Me robaron la cartera","Mijn portemonnee is gestolen"],
    ["He perdido mi pasaporte","Ik ben mijn paspoort kwijt"],["¿Dónde está la comisaría?","Waar is het politiebureau?"],["Tengo seguro de viaje","Ik heb een reisverzekering"] ] },
  { id:"verstaan", t:"Niet verstaan", c:"var(--purple2)", rows:[
    ["Más despacio, por favor","Langzamer alstublieft"],["¿Puede repetir, por favor?","Kunt u dat herhalen?"],["No entiendo","Ik begrijp het niet"],
    ["¿Me lo puede escribir?","Kunt u het opschrijven?"],["¿Qué significa eso?","Wat betekent dat?"],["¿Habla inglés?","Spreekt u Engels?"],
    ["Hablo un poco de español","Ik spreek een beetje Spaans"],["Un momentito, por favor","Een momentje alstublieft"] ] },
  { id:"horen", t:"Wat je hoort", c:"var(--teal)", rows:[
    ["Ya","Oké, prima"],["¿Ya?","Oké? Begrepen?"],["Ahorita","Zo meteen (of: straks)"],["Al toque","Meteen"],["Caserito, caserita","Klant (vriendelijk)"],
    ["Pase, pase","Kom binnen"],["¿Algo más?","Verder nog iets?"],["No hay","Is er niet / op"],["Falta poco","Nog een klein stukje"] ] },
  { id:"taxi", t:"Taxi", c:"var(--yellow)", rows:[
    ["¿Cuánto cuesta hasta el centro?","Hoeveel kost het naar het centrum?"],["¿Puede ser veinte soles?","Kan het twintig soles zijn?"],
    ["A esta dirección, por favor","Naar dit adres alstublieft"],["Aquí, por favor","Hier graag"],["A la derecha / a la izquierda","Naar rechts / naar links"],
    ["Siga derecho","Rechtdoor"],["Más despacio, por favor","Rustiger rijden graag"],["¿Tiene cambio?","Heeft u wisselgeld?"] ] },
  { id:"bus", t:"Bus & trein", c:"var(--blue)", rows:[
    ["Dos pasajes a Cusco, por favor","Twee kaartjes naar Cusco graag"],["¿A qué hora sale?","Hoe laat vertrekt hij?"],["¿De qué andén sale?","Van welk perron?"],
    ["¿Cuánto demora?","Hoe lang duurt het?"],["¿Este bus para en Ollantaytambo?","Stopt deze bus in Ollantaytambo?"],["¿Dónde dejo la maleta?","Waar laat ik de koffer?"] ] },
  { id:"hotel", t:"Hotel", c:"var(--green)", rows:[
    ["Tengo una reserva para dos personas","Ik heb een reservering voor twee"],["¿El desayuno está incluido?","Is het ontbijt inbegrepen?"],
    ["¿A qué hora es el desayuno?","Hoe laat is het ontbijt?"],["¿Cuál es la clave del wifi?","Wat is het wifi-wachtwoord?"],
    ["¿Podemos dejar las mochilas aquí?","Mogen we de rugzakken hier laten?"],["No hay agua caliente","Er is geen warm water"],
    ["¿Me puede pedir un taxi?","Kunt u een taxi voor me bellen?"],["¿A qué hora es el check-out?","Hoe laat moeten we uitchecken?"] ] },
  { id:"eten", t:"Restaurant", c:"var(--orange)", rows:[
    ["Una mesa para dos, por favor","Een tafel voor twee graag"],["¿Qué hay de menú hoy?","Wat is het menu van vandaag?"],["Sin picante, por favor","Niet pittig graag"],
    ["Soy vegetariano / vegetariana","Ik ben vegetariër"],["Agua sin gas, por favor","Water zonder prik graag"],["La cuenta, por favor","De rekening graag"],
    ["¿Aceptan tarjeta?","Kan ik met kaart betalen?"],["Estaba muy rico","Het was heel lekker"] ] },
  { id:"markt", t:"Markt & winkel", c:"var(--yellow)", rows:[
    ["¿Cuánto cuesta?","Hoeveel kost het?"],["Está un poco caro","Het is een beetje duur"],["¿Me hace un descuento?","Geeft u korting?"],
    ["Me llevo dos","Ik neem er twee"],["Solo estoy mirando","Ik kijk alleen even"],["No tengo sencillo","Ik heb geen kleingeld"] ] },
  { id:"trek", t:"Trek & natuur", c:"var(--green)", rows:[
    ["¿Cuánto falta?","Hoe ver is het nog?"],["Necesito descansar","Ik moet even rusten"],["Me duele la cabeza","Ik heb hoofdpijn"],
    ["Creo que es el soroche","Ik denk dat het hoogteziekte is"],["¿A qué altura estamos?","Op welke hoogte zijn we?"],
    ["¿Cómo se llama este animal?","Hoe heet dit dier?"],["¿Podemos tomar fotos?","Mogen we foto's maken?"],["¡Qué bonito!","Wat mooi!"] ] },
  { id:"apotheek", t:"Apotheek", c:"var(--coral)", rows:[
    ["¿Tiene algo para el soroche?","Heeft u iets tegen hoogteziekte?"],["¿Tiene algo para el dolor de cabeza?","Heeft u iets tegen hoofdpijn?"],
    ["¿Tiene algo para la diarrea?","Heeft u iets tegen diarree?"],["Tengo fiebre","Ik heb koorts"],["Soy alérgico a la penicilina","Ik ben allergisch voor penicilline"],
    ["¿Cada cuántas horas?","Om de hoeveel uur?"] ] }
];
/* mini-grammatica op de spiekbrief */
const SPIEK_GRAM = {
  vragen: [["¿qué?","wat?"],["¿dónde?","waar?"],["¿cuándo?","wanneer?"],["¿cuánto?","hoeveel?"],["¿cómo?","hoe? / wat zei u?"],["¿a qué hora?","hoe laat?"],["¿por qué?","waarom?"],["¿cuál?","welke?"]],
  vormen: [["quiero / queremos","ik wil / wij willen"],["necesito / necesitamos","ik heb / wij hebben nodig"],["tengo / tenemos","ik heb / wij hebben"],["puedo / podemos","ik kan / wij kunnen"],["voy / vamos","ik ga / wij gaan"],["estoy / estamos","ik ben / wij zijn (toestand, plek)"],["soy / somos","ik ben / wij zijn (wie)"],["hay","er is / er zijn"]],
  trucs: [["Quiero + heel werkwoord","Quiero pagar = ik wil betalen"],["Vamos a + heel werkwoord","Vamos a comer = we gaan eten"],["Tengo que + heel werkwoord","Tengo que irme = ik moet gaan"],["¿Puedo + heel werkwoord?","¿Puedo pagar con tarjeta? = mag ik met kaart betalen?"],["Me gusta / me gustan","ik vind het lekker / leuk (één / meer dingen)"],["No + werkwoord","No entiendo = ik begrijp het niet"]]
};

/* ---------- Checklist voor vertrek ---------- */
/* w = uiterlijk zoveel weken vóór vertrek; info = korte uitleg */
const CHECKLIST = [
  { cat:"Documenten", items:[
    { id:"pas", t:"Paspoorten controleren", w:20, info:"Bij aankomst in Peru moet je paspoort nog minstens 6 maanden geldig zijn. Voor een toeristisch verblijf tot 90 dagen heb je geen visum nodig." },
    { id:"kopie", t:"Kopie van paspoort en verzekeringspas in je mail of cloud", w:2 },
    { id:"verz", t:"Reisverzekering geregeld", w:16, info:"Check of trekking op grote hoogte (tot zo'n 4.600 m) gedekt is: niet elke polis dekt dat." },
    { id:"annul", t:"Annuleringsverzekering (optioneel)", w:16 }
  ]},
  { cat:"Gezondheid", items:[
    { id:"vacc", t:"Afspraak reisvaccinaties bij GGD of reizigerskliniek", w:10, info:"Vraag een persoonlijk advies. Meestal gaat het over DTP, hepatitis A en gele koorts (voor de jungle, zoals Manu)." },
    { id:"malaria", t:"Malaria-advies voor Manu vragen", w:10, info:"In delen van het Amazonegebied komt malaria voor. Vraag bij je vaccinatieafspraak of je tabletten nodig hebt." },
    { id:"hoogte", t:"Hoogteziekte bespreken met de arts", w:8, info:"Bijvoorbeeld of medicijnen tegen hoogteziekte voor jullie verstandig zijn." },
    { id:"ehbo", t:"Reisapotheek samenstellen", w:2 }
  ]},
  { cat:"Boekingen", items:[
    { id:"vlucht", t:"Vluchten Amsterdam – Lima", w:24 },
    { id:"trek", t:"Meerdaagse trek boeken", w:20, info:"Populaire trekbureaus zitten vaak maanden vooruit vol." },
    { id:"machu", t:"Machu Picchu-tickets kopen", w:14, info:"In het hoogseizoen raken ze snel uitverkocht: koop ze minstens 3 maanden van tevoren, op de officiële site of via je trekbureau." },
    { id:"manu", t:"Tour naar Manu boeken", w:14 },
    { id:"vervoer", t:"Bussen en binnenlandse vluchten", w:8 },
    { id:"hotels", t:"Hotels en hostels", w:8 },
    { id:"huaca", t:"Huacachina: verblijf en buggytour", w:6 }
  ]},
  { cat:"Geld & telefoon", items:[
    { id:"pas2", t:"Bankpas en creditcard openzetten voor buiten Europa", w:2 },
    { id:"cash", t:"Wat dollars of soles meenemen", w:1 },
    { id:"sim", t:"eSIM of databundel voor Peru", w:2 },
    { id:"kaart", t:"Offline kaarten downloaden", w:1 },
    { id:"app", t:"Deze app op je beginscherm zetten en één keer openen", w:1, info:"Dan werkt de app (inclusief de spiekbrief) daarna ook zonder internet." }
  ]},
  { cat:"Thuis & laatste week", items:[
    { id:"reisadvies", t:"Reisadvies van NederlandWereldwijd checken", w:1 },
    { id:"thuis", t:"Thuis geregeld (planten, post, sleutel)", w:1 },
    { id:"inpak", t:"Paklijst afgevinkt", w:0 }
  ]}
];

/* ---------- Paklijst ---------- */
const PACKLIST = [
  { cat:"Documenten & geld", items:["Paspoort","Reisverzekeringspas","Bankpas en creditcard","Wat contant geld","Kopieën van documenten","Vaccinatiebewijs (geel boekje)"] },
  { cat:"Trek & bergen", items:["Bergschoenen (ingelopen)","Warme jas of donsjas","Fleece","Regenjas en regenbroek","Muts en handschoenen","Thermo-ondergoed","Wandelstokken","Dagrugzak met regenhoes","Waterfles of drinkzak","Hoofdlamp","Zonnebril","Slaapzak (of huren bij de trek)"] },
  { cat:"Jungle (Manu)", items:["Lange broek en lange mouwen","Deet tegen muggen","Lichte regenponcho","Verrekijker","Zaklamp","Snel drogende kleding"] },
  { cat:"Woestijn (Huacachina)", items:["Zonnebrand (hoge factor)","Pet of zonnehoed","Buff of sjaal tegen zand","Slippers"] },
  { cat:"Kleding algemeen", items:["T-shirts","Broeken","Ondergoed en sokken","Zwemkleding","Makkelijke schoenen"] },
  { cat:"Spullen & elektronica", items:["Telefoon en oplader","Powerbank","Wereldstekker","Camera","Oordopjes en slaapmasker","Toilettas","Reisapotheek","Waterzuiveringstabletten of filter"] }
];
