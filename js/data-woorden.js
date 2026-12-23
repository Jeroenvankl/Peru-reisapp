/* ¡Vamos al Perú! — grote woordenbank voor alle woordspellen.
   Regel: spaans|nederlands|niveau(1-3)|emoji(optioneel). Latijns-Amerikaans Spaans waar het verschilt. */
const LEX_RAW = {
dieren: { name: "Dieren", draw: 1, t: `
el perro|hond|1|🐶
el gato|kat|1|🐱
el caballo|paard|1|🐴
la vaca|koe|1|🐄
el cerdo|varken|1|🐷
la oveja|schaap|1|🐑
la cabra|geit|1|🐐
la gallina|kip|1|🐔
el gallo|haan|1|🐓
el pato|eend|1|🦆
el pájaro|vogel|1|🐦
el pez|vis|1|🐟
el ratón|muis|1|🐭
el conejo|konijn|1|🐰
la llama|lama|1|🦙
la alpaca|alpaca|1|🦙
el mono|aap|1|🐒
el oso|beer|1|🐻
el león|leeuw|1|🦁
el tigre|tijger|1|🐯
el elefante|olifant|1|🐘
la jirafa|giraf|1|🦒
la serpiente|slang|2|🐍
la tortuga|schildpad|2|🐢
la rana|kikker|2|🐸
el sapo|pad|3|🐸
la mariposa|vlinder|2|🦋
la abeja|bij|2|🐝
la hormiga|mier|2|🐜
la araña|spin|2|🕷️
la mosca|vlieg|2|🪰
el mosquito|mug|2|🦟
el cóndor|condor|2|🦅
el águila|adelaar|2|🦅
el loro|papegaai|2|🦜
el colibrí|kolibrie|2|🐦
el búho|uil|2|🦉
la paloma|duif|2|🕊️
el pingüino|pinguïn|2|🐧
el lobo marino|zeeleeuw|2|🦭
la ballena|walvis|2|🐋
el delfín|dolfijn|2|🐬
el tiburón|haai|2|🦈
el pulpo|octopus|2|🐙
el cangrejo|krab|2|🦀
la langosta|kreeft|3|🦞
la medusa|kwal|3|🪼
el caracol|slak|2|🐌
el gusano|worm|2|🪱
el murciélago|vleermuis|3|🦇
la ardilla|eekhoorn|2|🐿️
el zorro|vos|2|🦊
el lobo|wolf|2|🐺
el ciervo|hert|2|🦌
la cebra|zebra|1|🦓
el camello|kameel|2|🐫
el canguro|kangoeroe|2|🦘
el koala|koala|1|🐨
el panda|panda|1|🐼
el hipopótamo|nijlpaard|3|🦛
el rinoceronte|neushoorn|3|🦏
el cocodrilo|krokodil|2|🐊
el caimán|kaaiman|3|🐊
el perezoso|luiaard|3|🦥
el jaguar|jaguar|1|🐆
el puma|poema|1|🐆
el tucán|toekan|2|🐦
el flamenco|flamingo|2|🦩
el pavo|kalkoen|2|🦃
el cuy|cavia|1|🐹
la vicuña|vicuña|2|🦙
el armadillo|gordeldier|3
el oso hormiguero|miereneter|3
el tapir|tapir|3
la nutria|otter|3|🦦
el capibara|capibara|2
la iguana|leguaan|2|🦎
la lagartija|hagedis|2|🦎
el escorpión|schorpioen|3|🦂
el burro|ezel|1|🫏
la mula|muilezel|3
el toro|stier|2|🐂
el ternero|kalf|3|🐄
el cordero|lam|2|🐑
el pollito|kuiken|2|🐥
el gatito|kitten|2|🐈
el cachorro|puppy|2|🐕
la foca|zeehond|2|🦭
el oso polar|ijsbeer|2|🐻‍❄️
el cisne|zwaan|2|🦢
el pavo real|pauw|3|🦚
la gaviota|meeuw|2
el pelícano|pelikaan|2
el gorrión|mus|3
el cuervo|raaf|3|🐦‍⬛
la grulla|kraanvogel|3
el halcón|valk|3
el buitre|gier|3
la lechuza|kerkuil|3|🦉
el mapache|wasbeer|3|🦝
el erizo|egel|2|🦔
el topo|mol|3
la rata|rat|2|🐀
el hámster|hamster|1|🐹
el castor|bever|3|🦫
el gorila|gorilla|1|🦍
el chimpancé|chimpansee|2
la cucaracha|kakkerlak|3|🪳
el grillo|krekel|3|🦗
la libélula|libel|3
la mariquita|lieveheersbeestje|3|🐞
la luciérnaga|vuurvliegje|3
el saltamontes|sprinkhaan|3|🦗
la avispa|wesp|2
el pez dorado|goudvis|2|🐠
la trucha|forel|3|🐟
el salmón|zalm|2|🐟
el atún|tonijn|2|🐟
la anguila|paling|3
la estrella de mar|zeester|2|⭐
el caballito de mar|zeepaardje|3
el dinosaurio|dinosaurus|1|🦕
el dragón|draak|1|🐉
el unicornio|eenhoorn|2|🦄
el mamut|mammoet|2|🦣
el nido|nest|2|🪺
la pluma|veer|2|🪶
el ala|vleugel|2
la cola|staart|2
el pico|snavel|3
la garra|klauw|3
el cuerno|hoorn|2
la pata|poot|2|🐾
el huevo de pájaro|vogelei|3|🥚
`},
eten: { name: "Eten", draw: 1, t: `
el pan|brood|1|🍞
el queso|kaas|1|🧀
el huevo|ei|1|🥚
la leche|melk|1|🥛
la mantequilla|boter|2|🧈
el arroz|rijst|1|🍚
la pasta|pasta|1|🍝
la sopa|soep|1|🍲
la ensalada|salade|1|🥗
la carne|vlees|1|🥩
el pollo|kip|1|🍗
el pescado|vis|1|🐟
el jamón|ham|1|🍖
la salchicha|worst|2|🌭
la hamburguesa|hamburger|1|🍔
la pizza|pizza|1|🍕
el sándwich|broodje|1|🥪
las papas fritas|patat|1|🍟
la papa|aardappel|1|🥔
el camote|zoete aardappel|2|🍠
el maíz|maïs|1|🌽
el choclo|maïskolf|2|🌽
el tomate|tomaat|1|🍅
la cebolla|ui|1|🧅
el ajo|knoflook|1|🧄
la zanahoria|wortel|2|🥕
el pepino|komkommer|2|🥒
la lechuga|sla|2|🥬
el pimiento|paprika|2|🫑
el ají|pepertje|2|🌶️
el rocoto|rode peper|3|🌶️
la palta|avocado|1|🥑
el brócoli|broccoli|1|🥦
la berenjena|aubergine|3|🍆
el champiñón|champignon|2|🍄
los frijoles|bonen|2|🫘
las lentejas|linzen|2
los garbanzos|kikkererwten|3
la quinua|quinoa|1
la manzana|appel|1|🍎
la pera|peer|1|🍐
el plátano|banaan|1|🍌
la naranja|sinaasappel|1|🍊
la mandarina|mandarijn|2|🍊
el limón|limoen|1|🍋
la fresa|aardbei|1|🍓
las uvas|druiven|1|🍇
la piña|ananas|1|🍍
el mango|mango|1|🥭
la sandía|watermeloen|2|🍉
el melón|meloen|1|🍈
la papaya|papaja|1
el coco|kokosnoot|1|🥥
la cereza|kers|2|🍒
el durazno|perzik|2|🍑
la maracuyá|passievrucht|2
la granadilla|granadilla|3
la chirimoya|cherimoya|3
la lúcuma|lúcuma|3
la tuna|cactusvijg|3
el arándano|bosbes|3|🫐
la frambuesa|framboos|3
el kiwi|kiwi|1|🥝
la nuez|walnoot|2
el maní|pinda|2|🥜
la almendra|amandel|2
la miel|honing|1|🍯
el azúcar|suiker|1
la sal|zout|1|🧂
la pimienta|peper|2
el aceite|olie|1|🫒
el vinagre|azijn|2
la salsa|saus|1
la mayonesa|mayonaise|1
la mostaza|mosterd|2
el kétchup|ketchup|1
el chocolate|chocolade|1|🍫
el helado|ijs|1|🍦
la torta|taart|1|🎂
la galleta|koekje|1|🍪
el caramelo|snoepje|1|🍬
el pastel|gebak|2|🍰
el panqueque|pannenkoek|2|🥞
el yogur|yoghurt|1
los cereales|ontbijtgranen|2|🥣
la mermelada|jam|2
la tostada|toast|2
el desayuno|ontbijt|1|🍳
el almuerzo|lunch|1
la cena|avondeten|1|🍽️
el postre|toetje|2
la merienda|tussendoortje|3
el ceviche|ceviche|1
el lomo saltado|lomo saltado|2
el ají de gallina|kip in pittige roomsaus|3
la causa|aardappeltaartje|3
el anticucho|vleesspies|2
la empanada|empanada|1|🥟
el tamal|tamal|2|🫔
el taco|taco|1|🌮
el burrito|burrito|1|🌯
la arepa|arepa|2
el arroz chaufa|gebakken rijst|2
la carne de res|rundvlees|2
el cerdo asado|geroosterd varkensvlees|3
el cordero asado|lamsvlees|3
el pollo a la brasa|gegrilde kip|2|🍗
los camarones|garnalen|2|🦐
los mariscos|zeevruchten|2|🦪
el calamar|inktvis|2|🦑
el filete|biefstuk|2|🥩
la chuleta|kotelet|3
el tocino|spek|2|🥓
la harina|meel|2
la masa|deeg|2
el arroz con leche|rijstepap|2
la mazamorra morada|paarse maïspudding|3
el picarón|zoete donut|3|🍩
el alfajor|koekje met karamel|2
el turrón|nougat|3
el chicle|kauwgom|2
las palomitas|popcorn|2|🍿
el sushi|sushi|1|🍣
los fideos|noedels|2|🍜
la tortilla|omelet|2
el bocadillo|snack|3
la comida rápida|fastfood|2
la porción|portie|3
el plato|gerecht|2|🍽️
el menú|menu|1
la receta|recept|2
la olla|pan|2
la sartén|koekenpan|2|🍳
el horno|oven|2
`},
drinken: { name: "Drinken", draw: 1, t: `
el agua|water|1|💧
el agua con gas|bruiswater|2
el agua sin gas|plat water|2
el café|koffie|1|☕
el té|thee|1|🍵
el mate de coca|cocathee|2|🍵
la manzanilla|kamillethee|3
el jugo|sap|1|🧃
el jugo de naranja|sinaasappelsap|1|🍊
el batido|milkshake|2|🥤
el refresco|frisdrank|1|🥤
la gaseosa|prik|2|🥤
la cerveza|bier|1|🍺
el vino|wijn|1|🍷
el vino tinto|rode wijn|1|🍷
el vino blanco|witte wijn|1|🥂
el pisco|pisco|1
el pisco sour|pisco sour|1|🍸
la chicha morada|paarse maïsdrank|2
la chicha de jora|maïsbier|3
el cóctel|cocktail|1|🍹
el hielo|ijs (blokjes)|2|🧊
la botella|fles|1|🍾
el vaso|glas|1|🥛
la taza|kopje|1|☕
la copa|wijnglas|2|🍷
la jarra|kan|2
la pajita|rietje|2
el chocolate caliente|warme chocolademelk|2
el café con leche|koffie met melk|1
el café solo|zwarte koffie|2
el agua de coco|kokoswater|2|🥥
la limonada|limonade|1|🍋
el emoliente|kruidendrank|3
el ponche|punch|3
la sed|dorst|1
¡salud!|proost!|1|🥂
la resaca|kater|3
el brindis|toost|3
el licor|likeur|3
`},
natuur: { name: "Natuur", draw: 1, t: `
la montaña|berg|1|⛰️
el volcán|vulkaan|2|🌋
la colina|heuvel|2
el valle|dal|2
el cañón|kloof|2
la cueva|grot|2
la roca|rots|2|🪨
la piedra|steen|1|🪨
la arena|zand|1
el desierto|woestijn|2|🏜️
la duna|duin|2
la playa|strand|1|🏖️
el mar|zee|1|🌊
el océano|oceaan|1|🌊
la ola|golf|2|🌊
la isla|eiland|1|🏝️
la costa|kust|2
el río|rivier|1|🏞️
el lago|meer|1
la laguna|lagune|2
la cascada|waterval|2|💦
el arroyo|beek|3
la fuente|bron|2
el glaciar|gletsjer|2|🧊
la nieve|sneeuw|1|❄️
el hielo|ijs|1|🧊
el bosque|bos|1|🌲
la selva|jungle|1|🌴
el árbol|boom|1|🌳
la hoja|blad|1|🍃
la rama|tak|2
la raíz|wortel (plant)|3
la flor|bloem|1|🌸
la rosa|roos|1|🌹
el girasol|zonnebloem|2|🌻
el tulipán|tulp|2|🌷
la orquídea|orchidee|2
el cactus|cactus|1|🌵
la palmera|palmboom|2|🌴
el pasto|gras|2
la planta|plant|1|🪴
la semilla|zaad|2|🌱
el fruto|vrucht|2
el hongo|paddenstoel|2|🍄
el musgo|mos|3
el helecho|varen|3|🌿
el campo|veld|1
la tierra|aarde|1
el barro|modder|2
el cielo|lucht|1
la nube|wolk|1|☁️
el sol|zon|1|☀️
la luna|maan|1|🌙
la estrella|ster|1|⭐
el planeta|planeet|1|🪐
el arcoíris|regenboog|2|🌈
el amanecer|zonsopgang|2|🌅
el atardecer|zonsondergang|2|🌇
el horizonte|horizon|2
la sombra|schaduw|2
la luz|licht|1|💡
el fuego|vuur|1|🔥
el humo|rook|2
el aire|lucht (adem)|1
el paisaje|landschap|2|🏞️
la vista|uitzicht|1
el mirador|uitkijkpunt|2
el sendero|pad|2|🥾
la cumbre|top|2|🏔️
el paso|bergpas|2
la meseta|hoogvlakte|3
la terraza|terras|2
el puente colgante|hangbrug|3
la orilla|oever|3
la bahía|baai|2
el acantilado|klif|3
el pantano|moeras|3
la llanura|vlakte|3
la tormenta de arena|zandstorm|3
el oasis|oase|2|🌴
`},
weer: { name: "Weer", draw: 1, t: `
el tiempo|weer|1
el clima|klimaat|2
la lluvia|regen|1|🌧️
la llovizna|motregen|3|🌦️
la tormenta|onweer|2|⛈️
el trueno|donder|2
el relámpago|bliksem|2|⚡
el viento|wind|1|💨
la niebla|mist|2|🌫️
el granizo|hagel|3
la helada|vorst|3
el calor|hitte|1|🥵
el frío|kou|1|🥶
la temperatura|temperatuur|1|🌡️
el grado|graad|2
la humedad|vochtigheid|3
seco|droog|1
húmedo|vochtig|2
soleado|zonnig|1|☀️
nublado|bewolkt|1|☁️
lluvioso|regenachtig|2|🌧️
el pronóstico|weersverwachting|3
la estación|seizoen|2
la primavera|lente|1|🌷
el verano|zomer|1|☀️
el otoño|herfst|1|🍂
el invierno|winter|1|❄️
la temporada de lluvias|regenseizoen|3
la temporada seca|droog seizoen|3
el paraguas|paraplu|1|☂️
el impermeable|regenjas|2|🧥
el bloqueador|zonnebrand|2|🧴
el gorro|muts|1|🧢
los guantes|handschoenen|2|🧤
la bufanda|sjaal|2|🧣
el huracán|orkaan|2|🌀
el terremoto|aardbeving|2
el sismo|aardschok|3
la inundación|overstroming|3
el huaico|modderstroom|3
`},
reizen: { name: "Op reis", draw: 1, t: `
el viaje|reis|1
el viajero|reiziger|2
el turista|toerist|1
la maleta|koffer|1|🧳
la mochila|rugzak|1|🎒
el pasaporte|paspoort|1|🛂
el boleto|kaartje|1|🎫
la reserva|reservering|2
el vuelo|vlucht|1|✈️
el avión|vliegtuig|1|✈️
el aeropuerto|vliegveld|1|🛫
la puerta de embarque|gate|3
el asiento|stoel|1|💺
la ventanilla|raampje|2
el pasillo|gangpad|2
el equipaje|bagage|2|🧳
el equipaje de mano|handbagage|2
la aduana|douane|2
la llegada|aankomst|2|🛬
la salida|vertrek|2|🛫
el retraso|vertraging|2
el tren|trein|1|🚆
la estación|station|1|🚉
el andén|perron|3
el bus|bus|1|🚌
el terminal|busstation|2
la combi|minibusje|2|🚐
el taxi|taxi|1|🚕
el mototaxi|tuktuk|2|🛺
el carro|auto|1|🚗
la bicicleta|fiets|1|🚲
la moto|motor|1|🏍️
el barco|boot|1|⛵
la lancha|motorboot|2|🚤
la canoa|kano|2|🛶
el kayak|kajak|2|🛶
el teleférico|kabelbaan|3|🚡
el caballo de alquiler|huurpaard|3|🐴
el mapa|kaart|1|🗺️
la brújula|kompas|2|🧭
el guía|gids|1
la guía turística|reisgids|2|📕
la excursión|excursie|2
el tour|tour|1
la caminata|wandeltocht|2|🥾
el trekking|trektocht|2
la carpa|tent|2|⛺
el saco de dormir|slaapzak|2
el campamento|kamp|2|🏕️
el hotel|hotel|1|🏨
el hostal|hostel|1
la habitación|kamer|1|🛏️
la llave|sleutel|1|🔑
la recepción|receptie|2|🛎️
el ascensor|lift|2|🛗
la escalera|trap|2
el desayuno incluido|ontbijt inbegrepen|3
la cama doble|tweepersoonsbed|2|🛏️
la toalla|handdoek|1
el wifi|wifi|1|📶
la contraseña|wachtwoord|2
el enchufe|stopcontact|2|🔌
el cargador|oplader|2|🔌
la batería|batterij|2|🔋
la cámara|camera|1|📷
la foto|foto|1|📸
el recuerdo|souvenir|2
la postal|ansichtkaart|2|💌
el dinero|geld|1|💵
el efectivo|contant geld|2|💵
la tarjeta|pinpas|1|💳
el cajero|geldautomaat|2|🏧
el cambio|wisselgeld|2
la propina|fooi|2
el precio|prijs|1|🏷️
la cuenta|rekening|1|🧾
el recibo|bon|2|🧾
el sol (moneda)|sol (munt)|2|🪙
la frontera|grens|2
la visa|visum|2
el seguro|verzekering|2
la carretera|snelweg|2|🛣️
el camino|weg|1
la curva|bocht|2
el peaje|tolweg|3
la gasolina|benzine|2|⛽
el conductor|chauffeur|1
el chofer|bestuurder|2
el pasajero|passagier|2
la parada|halte|1|🚏
el destino|bestemming|2
la ruta|route|1
la distancia|afstand|2
el kilómetro|kilometer|1
la hora de salida|vertrektijd|2
el horario|dienstregeling|2
la oficina de turismo|VVV|3|ℹ️
el mochilero|backpacker|2|🎒
el bloqueador solar|zonnebrandcrème|2|🧴
el repelente|muggenspray|2
los lentes de sol|zonnebril|1|🕶️
el sombrero|hoed|1|👒
la linterna|zaklamp|2|🔦
la botella de agua|waterfles|1
el candado|hangslot|3|🔒
el botiquín|EHBO-doos|3|🩹
`},
stad: { name: "Stad", draw: 1, t: `
la ciudad|stad|1|🏙️
el pueblo|dorp|1|🏘️
la calle|straat|1
la avenida|laan|2
la plaza|plein|1
la esquina|hoek|2
el semáforo|stoplicht|2|🚦
el cruce|kruispunt|2
la vereda|stoep|3
el puente|brug|1|🌉
el parque|park|1|🌳
el mercado|markt|1|🛒
la tienda|winkel|1|🏪
el supermercado|supermarkt|1|🛒
la panadería|bakkerij|2|🥖
la farmacia|apotheek|1|💊
el hospital|ziekenhuis|1|🏥
la clínica|kliniek|2
el banco|bank|1|🏦
el correo|postkantoor|2|📮
la comisaría|politiebureau|3|🚓
la iglesia|kerk|1|⛪
la catedral|kathedraal|2
el museo|museum|1|🏛️
el teatro|theater|1|🎭
el cine|bioscoop|1|🎬
el restaurante|restaurant|1|🍽️
el bar|kroeg|1|🍻
la cafetería|café|1|☕
la discoteca|discotheek|2|🪩
el estadio|stadion|2|🏟️
la escuela|school|1|🏫
la universidad|universiteit|2|🎓
la biblioteca|bibliotheek|2|📚
la oficina|kantoor|1|🏢
el edificio|gebouw|1|🏢
la torre|toren|1|🗼
el castillo|kasteel|1|🏰
el palacio|paleis|2
el monumento|monument|2|🗽
la estatua|standbeeld|2
la fuente|fontein|2|⛲
el cementerio|begraafplaats|3|🪦
el barrio|wijk|2
el centro|centrum|1
las afueras|buitenwijken|3
el puerto|haven|2|⚓
la fábrica|fabriek|2|🏭
la gasolinera|tankstation|2|⛽
el estacionamiento|parkeerplaats|2|🅿️
la peluquería|kapper|2|💇
la lavandería|wasserette|2|🧺
el baño público|openbaar toilet|2|🚻
el basurero|prullenbak|2|🗑️
el banco (para sentarse)|bankje|2
el farol|lantaarnpaal|3
el letrero|bord|2|🪧
la entrada|ingang|1
la salida de emergencia|nooduitgang|3
la policía|politie|1|👮
los bomberos|brandweer|2|🚒
la ambulancia|ambulance|1|🚑
el ruido|lawaai|2
el tráfico|verkeer|2|🚗
el atasco|file|2
la multitud|menigte|3
el mural|muurschildering|2
la galería|galerie|2|🖼️
el mirador de la ciudad|stadsuitzicht|3
la tienda de recuerdos|souvenirwinkel|2
el kiosco|kiosk|2
`},
huis: { name: "Huis", draw: 1, t: `
la casa|huis|1|🏠
el apartamento|appartement|2|🏢
la puerta|deur|1|🚪
la ventana|raam|1|🪟
la pared|muur|1|🧱
el techo|dak|2
el piso|vloer|2
el jardín|tuin|1|🏡
el balcón|balkon|2
la cocina|keuken|1
el comedor|eetkamer|2
la sala|woonkamer|1|🛋️
el dormitorio|slaapkamer|1|🛏️
el baño|badkamer|1|🛁
el inodoro|wc-pot|2|🚽
la ducha|douche|1|🚿
la bañera|bad|2|🛁
el lavabo|wastafel|2
el espejo|spiegel|1|🪞
la cama|bed|1|🛏️
la almohada|kussen|1
la sábana|laken|2
la manta|deken|2
la mesa|tafel|1
la silla|stoel|1|🪑
el sofá|bank (meubel)|1|🛋️
el armario|kast|1
el cajón|la (lade)|2
la estantería|boekenkast|3
la lámpara|lamp|1|💡
la alfombra|vloerkleed|2
la cortina|gordijn|2
el cuadro|schilderij|2|🖼️
el reloj|klok|1|🕰️
el despertador|wekker|2|⏰
la nevera|koelkast|2
el congelador|vriezer|3
la estufa|fornuis|3
el microondas|magnetron|2
la lavadora|wasmachine|2
la plancha|strijkijzer|2
la aspiradora|stofzuiger|2
la escoba|bezem|2|🧹
el cubo|emmer|2|🪣
el jabón|zeep|1|🧼
el champú|shampoo|1|🧴
el cepillo de dientes|tandenborstel|1|🪥
la pasta de dientes|tandpasta|1
el peine|kam|2
el secador|föhn|2
la toalla de baño|badhanddoek|2
el papel higiénico|wc-papier|1|🧻
la basura|afval|1|🗑️
la llave del agua|kraan|2|🚰
el enchufe de la pared|stopcontact|2
el interruptor|lichtknopje|3
la calefacción|verwarming|2
el aire acondicionado|airco|2
el ventilador|ventilator|2
la televisión|televisie|1|📺
el control remoto|afstandsbediening|2
la radio|radio|1|📻
la computadora|computer|1|💻
el teléfono|telefoon|1|☎️
el celular|mobiel|1|📱
la mesa de noche|nachtkastje|2
la cuna|wieg|3
el jarrón|vaas|2|🏺
la vela|kaars|1|🕯️
el florero|bloemenvaas|3
la llave inglesa|moersleutel|3|🔧
el martillo|hamer|2|🔨
el clavo|spijker|2
el tornillo|schroef|3|🔩
el destornillador|schroevendraaier|3|🪛
la tijera|schaar|1|✂️
el cuchillo|mes|1|🔪
el tenedor|vork|1|🍴
la cuchara|lepel|1|🥄
el plato hondo|diep bord|2
la tetera|theepot|2|🫖
la cafetera|koffiezetapparaat|2
la tostadora|broodrooster|3
el abridor|flesopener|3
la bolsa|tas (zak)|1|🛍️
la caja|doos|1|📦
la llave de la casa|huissleutel|2|🔑
el timbre|deurbel|2|🛎️
el buzón|brievenbus|2|📫
el garaje|garage|2
el sótano|kelder|3
el ático|zolder|3
la chimenea|open haard|2
la escalera de mano|ladder|3|🪜
la hamaca|hangmat|2
el perchero|kapstok|3
el colchón|matras|2
`},
kleding: { name: "Kleding", draw: 1, t: `
la ropa|kleding|1|👕
la camisa|overhemd|1|👔
la camiseta|T-shirt|1|👕
el polo|poloshirt|2
la chompa|trui|2
el suéter|trui|1|🧶
la casaca|jas|2|🧥
el abrigo|jas (winter)|2|🧥
el pantalón|broek|1|👖
los jeans|spijkerbroek|1|👖
el short|korte broek|1|🩳
la falda|rok|1
el vestido|jurk|1|👗
el traje|pak|2|🤵
la corbata|stropdas|2|👔
el cinturón|riem|2
los calcetines|sokken|1|🧦
los zapatos|schoenen|1|👞
las zapatillas|sportschoenen|1|👟
las botas|laarzen|2|🥾
las sandalias|sandalen|1|🩴
el sombrero de sol|zonnehoed|2|👒
la gorra|pet|1|🧢
el chullo|Andesmuts|2
el poncho|poncho|1
la ropa interior|ondergoed|2
el pijama|pyjama|1
el traje de baño|zwempak|1|🩱
el bikini|bikini|1|👙
el bolsillo|zak (broekzak)|2
el botón|knoop|2
la cremallera|rits|3
la manga|mouw|2
el cuello|kraag|2
la talla|maat|2
el bolso|handtas|1|👜
la billetera|portemonnee|2|👛
el reloj de pulsera|horloge|1|⌚
el anillo|ring|1|💍
el collar|ketting|2|📿
los aretes|oorbellen|2
la pulsera|armband|2
los lentes|bril|1|👓
el paraguas plegable|opvouwparaplu|3
la lana|wol|2|🧶
el algodón|katoen|2
la seda|zijde|3
el cuero|leer|2
el tejido|weefsel|3
la manta tejida|geweven kleed|3
`},
lichaam: { name: "Lichaam", draw: 1, t: `
el cuerpo|lichaam|1
la cabeza|hoofd|1
la cara|gezicht|1
el pelo|haar|1
el ojo|oog|1|👁️
la oreja|oor|1|👂
la nariz|neus|1|👃
la boca|mond|1|👄
el diente|tand|1|🦷
la lengua|tong|1|👅
el labio|lip|2
la barba|baard|2|🧔
el bigote|snor|2
la ceja|wenkbrauw|3
la mejilla|wang|3
la frente|voorhoofd|2
el cuello|nek|1
el hombro|schouder|2
el brazo|arm|1|💪
el codo|elleboog|2
la mano|hand|1|✋
el dedo|vinger|1|☝️
la uña|nagel|2|💅
el pecho|borst|2
la espalda|rug|1
la barriga|buik|1
el estómago|maag|1
el corazón|hart|1|❤️
el pulmón|long|2|🫁
el hueso|bot|2|🦴
la sangre|bloed|2|🩸
la piel|huid|2
la pierna|been|1|🦵
la rodilla|knie|2
el pie|voet|1|🦶
el tobillo|enkel|2
el dedo del pie|teen|2
el cerebro|hersenen|2|🧠
la garganta|keel|2
la muñeca|pols|2
el músculo|spier|2
la cadera|heup|3
el talón|hiel|3
el ombligo|navel|3
`},
gezondheid: { name: "Gezondheid", draw: 0, t: `
la salud|gezondheid|1
el médico|dokter|1|🧑‍⚕️
la enfermera|verpleegster|2
el dentista|tandarts|2|🦷
la medicina|medicijn|1|💊
la pastilla|pil|1|💊
la receta médica|recept (arts)|3
el dolor|pijn|1
el dolor de cabeza|hoofdpijn|1
el dolor de estómago|buikpijn|2
la fiebre|koorts|1|🤒
la gripe|griep|2
el resfriado|verkoudheid|2|🤧
la tos|hoest|2
la diarrea|diarree|2
la náusea|misselijkheid|2|🤢
el mareo|duizeligheid|2|😵‍💫
el soroche|hoogteziekte|1
la alergia|allergie|2
la herida|wond|2|🩹
la quemadura|brandwond|3
la ampolla|blaar|2
la picadura|steek (insect)|2
el vendaje|verband|3
la curita|pleister|2|🩹
la crema|crème|2
el termómetro|thermometer|2|🌡️
la inyección|injectie|2|💉
la vacuna|vaccin|2|💉
el seguro de viaje|reisverzekering|2
la emergencia|noodgeval|1|🚨
el accidente|ongeluk|2
cansado|moe|1|😴
enfermo|ziek|1|🤒
sano|gezond|1
descansar|uitrusten|1
dormir mal|slecht slapen|2
tomar agua|water drinken|1|💧
respirar|ademen|2
vomitar|overgeven|3
toser|hoesten|2
estornudar|niezen|2|🤧
sangrar|bloeden|3
el oxígeno|zuurstof|2
el masaje|massage|2|💆
la farmacia de turno|nachtapotheek|3
el botiquín de viaje|reisapotheek|2
las gotas|druppels|2
el jarabe|drankje (siroop)|3
el antibiótico|antibioticum|3
`},
mensen: { name: "Mensen", draw: 1, t: `
la persona|persoon|1
el hombre|man|1|👨
la mujer|vrouw|1|👩
el niño|jongen (kind)|1|🧒
la niña|meisje|1|👧
el bebé|baby|1|👶
el amigo|vriend|1
la amiga|vriendin|1
el novio|vriendje (partner)|2
la novia|vriendinnetje (partner)|2
el esposo|echtgenoot|2
la esposa|echtgenote|2
la pareja|stel (partner)|2|💑
la familia|familie|1|👪
el padre|vader|1
la madre|moeder|1
los padres|ouders|1
el hijo|zoon|1
la hija|dochter|1
el hermano|broer|1
la hermana|zus|1
el abuelo|opa|1|👴
la abuela|oma|1|👵
el tío|oom|2
la tía|tante|2
el primo|neef|2
la prima|nicht|2
el sobrino|neefje|3
el vecino|buurman|2
el jefe|baas|2
el colega|collega|2
el profesor|leraar|1|🧑‍🏫
el estudiante|student|1|🧑‍🎓
el cocinero|kok|1|🧑‍🍳
el mesero|ober|1
el camarero|barman|2
el vendedor|verkoper|2
el agricultor|boer|2|🧑‍🌾
el pescador|visser|2
el policía|politieagent|1|👮
el bombero|brandweerman|2|🧑‍🚒
el piloto|piloot|1|🧑‍✈️
el soldado|soldaat|2|💂
el artista|kunstenaar|2|🧑‍🎨
el pintor|schilder|2
el músico|muzikant|2|🧑‍🎤
el cantante|zanger|2|🎤
el bailarín|danser|2|💃
el actor|acteur|2
el escritor|schrijver|2
el periodista|journalist|3
el fotógrafo|fotograaf|2
el abogado|advocaat|2
el ingeniero|ingenieur|2
el arquitecto|architect|3
el científico|wetenschapper|2|🧑‍🔬
el carpintero|timmerman|3
el albañil|metselaar|3
el mecánico|monteur|2|🧑‍🔧
el panadero|bakker|2
el carnicero|slager|3
el peluquero|kapper|2
el cartero|postbode|2
el porteador|drager (trektocht)|3
el arriero|ezeldrijver|3
el pastor|herder|2
el tejedor|wever|3
el chamán|sjamaan|2
el rey|koning|1|🤴
la reina|koningin|1|👸
el príncipe|prins|1
la princesa|prinses|1
el inca|Inca-heerser|2
el conquistador|veroveraar|3
el pirata|piraat|1|🏴‍☠️
el payaso|clown|2|🤡
el mago|tovenaar|2|🧙
la bruja|heks|2|🧙‍♀️
el fantasma|spook|1|👻
el astronauta|astronaut|1|🧑‍🚀
el detective|detective|2|🕵️
el superhéroe|superheld|2|🦸
el futbolista|voetballer|1|⚽
el ciclista|wielrenner|2|🚴
el nadador|zwemmer|2|🏊
el turista perdido|verdwaalde toerist|3
el anfitrión|gastheer|3
el invitado|gast|2
el desconocido|onbekende|3
la gente|mensen|1
el señor|meneer|1
la señora|mevrouw|1
la señorita|juffrouw|2
`},
doen: { name: "Werkwoorden", draw: 1, t: `
ser|zijn (wie/wat)|1
estar|zijn (waar/hoe)|1
tener|hebben|1
hacer|doen / maken|1
ir|gaan|1
venir|komen|1
querer|willen|1
poder|kunnen|1
saber|weten|1
conocer|kennen|2
decir|zeggen|1
hablar|praten|1|🗣️
escuchar|luisteren|1|👂
oír|horen|2
ver|zien|1|👀
mirar|kijken|1
leer|lezen|1|📖
escribir|schrijven|1|✍️
comer|eten|1|🍽️
beber|drinken|1|🥤
tomar|nemen / drinken|1
cocinar|koken|1|🍳
dormir|slapen|1|😴
despertarse|wakker worden|2|⏰
levantarse|opstaan|2
ducharse|douchen|2|🚿
vestirse|zich aankleden|3
caminar|lopen|1|🚶
correr|rennen|1|🏃
saltar|springen|2
nadar|zwemmen|1|🏊
bailar|dansen|1|💃
cantar|zingen|1|🎤
jugar|spelen|1|🎲
trabajar|werken|1
estudiar|studeren|1|📚
aprender|leren|1
enseñar|onderwijzen|2
comprar|kopen|1|🛍️
vender|verkopen|2
pagar|betalen|1|💳
costar|kosten|2
abrir|openen|1
cerrar|sluiten|1
entrar|binnengaan|2
salir|weggaan|1
llegar|aankomen|1
volver|terugkomen|2
viajar|reizen|1|✈️
manejar|autorijden|2|🚗
montar a caballo|paardrijden|2|🏇
subir|omhoog gaan|1
bajar|omlaag gaan|1
escalar|klimmen|2|🧗
esperar|wachten|1
buscar|zoeken|1|🔍
encontrar|vinden|1
perder|verliezen|2
ganar|winnen|2|🏆
empezar|beginnen|1
terminar|afmaken|2
ayudar|helpen|1
necesitar|nodig hebben|1
preguntar|vragen|1|❓
responder|antwoorden|2
entender|begrijpen|1
pensar|denken|1|🤔
creer|geloven|2
recordar|herinneren|2
olvidar|vergeten|2
gustar|lekker / leuk vinden|1|👍
amar|liefhebben|2|❤️
odiar|haten|3
reír|lachen|1|😂
llorar|huilen|1|😢
sonreír|glimlachen|2|😊
llamar|bellen / roepen|1|📞
enviar|sturen|2|📤
recibir|ontvangen|2
dar|geven|1|🎁
traer|brengen|2
llevar|dragen / meenemen|2
poner|zetten / leggen|1
sacar|eruit halen|2
lavar|wassen|1|🧼
limpiar|schoonmaken|2|🧹
romper|breken|2
arreglar|repareren|2|🔧
construir|bouwen|2|🏗️
pintar|schilderen|1|🎨
dibujar|tekenen|1|✏️
cortar|knippen / snijden|2|✂️
tocar|aanraken / bespelen|2
sentarse|gaan zitten|2|🪑
pararse|gaan staan|3
caer|vallen|2
empujar|duwen|3
tirar|gooien|2
atrapar|vangen|3
cambiar|veranderen|2
mover|bewegen|2
usar|gebruiken|1
vivir|wonen / leven|1|🏠
morir|sterven|3
nacer|geboren worden|3|👶
crecer|groeien|2|🌱
celebrar|vieren|2|🎉
regalar|cadeau geven|2|🎁
invitar|uitnodigen|2
visitar|bezoeken|1
conversar|kletsen|2
explicar|uitleggen|2
contar|tellen / vertellen|2
mostrar|laten zien|2
probar|proeven / proberen|1|😋
elegir|kiezen|2
decidir|beslissen|2
reservar|reserveren|2
alquilar|huren|2
cobrar|in rekening brengen|3
cargar|opladen / dragen|2|🔋
descargar|downloaden|3
fotografiar|fotograferen|2|📸
acampar|kamperen|2|🏕️
pescar|vissen|2|🎣
surfear|surfen|2|🏄
remar|roeien / peddelen|3|🚣
volar|vliegen|1|🕊️
soñar|dromen|2|💭
besar|kussen|2|😘
abrazar|knuffelen|2|🤗
saludar|groeten|2|👋
despedirse|afscheid nemen|3
perderse|verdwalen|2
cansarse|moe worden|3
mojarse|nat worden|3
quejarse|klagen|3
apurarse|opschieten|3
relajarse|ontspannen|2
`},
eigenschappen: { name: "Eigenschappen", draw: 0, t: `
grande|groot|1
pequeño|klein|1
alto|hoog / lang|1
bajo|laag / klein|1
largo|lang|1
corto|kort|1
ancho|breed|2
estrecho|smal|3
gordo|dik|1
flaco|mager|2
pesado|zwaar|2
ligero|licht (gewicht)|2
nuevo|nieuw|1
viejo|oud|1
joven|jong|1
bonito|mooi|1
feo|lelijk|1
lindo|schattig|1
guapo|knap|2
bueno|goed|1
malo|slecht|1
fácil|makkelijk|1
difícil|moeilijk|1
rápido|snel|1
lento|langzaam|1
caro|duur|1
barato|goedkoop|1
caliente|heet|1
frío|koud|1
tibio|lauw|3
dulce|zoet|1
salado|zout (smaak)|2
picante|pittig|1|🌶️
ácido|zuur|2
amargo|bitter|2
rico|lekker|1|😋
sabroso|smakelijk|2
fresco|vers / fris|1
limpio|schoon|1
sucio|vies|1
lleno|vol|1
vacío|leeg|1
abierto|open|1
cerrado|dicht|1
fuerte|sterk|1
débil|zwak|2
duro|hard|2
blando|zacht|2
suave|zacht (glad)|2
ruidoso|lawaaierig|3
tranquilo|rustig|1
feliz|blij|1|😊
triste|verdrietig|1|😢
contento|tevreden|1
enojado|boos|2|😠
nervioso|zenuwachtig|2
aburrido|verveeld / saai|2|🥱
divertido|leuk / grappig|1|😄
interesante|interessant|1
cansado de|moe van|3
listo|klaar / slim|1
loco|gek|2|🤪
tímido|verlegen|2
simpático|aardig|1
amable|vriendelijk|1
valiente|dapper|2
perezoso|lui|2
trabajador|hardwerkend|3
famoso|beroemd|2|⭐
peligroso|gevaarlijk|2|⚠️
seguro|veilig|2
cerca|dichtbij|1
lejos|ver weg|1
temprano|vroeg|1
tarde|laat|1
mojado|nat|2|💦
seco|droog|1
oscuro|donker|1
claro|licht (kleur)|2
rojo|rood|1|🔴
azul|blauw|1|🔵
verde|groen|1|🟢
amarillo|geel|1|🟡
naranja|oranje|1|🟠
morado|paars|1|🟣
rosado|roze|1
negro|zwart|1|⚫
blanco|wit|1|⚪
gris|grijs|1
marrón|bruin|1|🟤
dorado|goudkleurig|2
plateado|zilverkleurig|3
colorido|kleurrijk|2|🌈
redondo|rond|2
cuadrado|vierkant|2
delicioso|heerlijk|1
increíble|ongelooflijk|1
hermoso|prachtig|2
precioso|schitterend|2
raro|raar / zeldzaam|2
normal|normaal|1
importante|belangrijk|1
posible|mogelijk|2
imposible|onmogelijk|2
libre|vrij|1
ocupado|bezet / druk|2
perdido|verdwaald|2
mareado|duizelig|2
emocionado|enthousiast|2
asustado|bang|2|😨
sorprendido|verrast|2|😮
orgulloso|trots|3
celoso|jaloers|3
`},
tijd: { name: "Tijd", draw: 0, t: `
el tiempo libre|vrije tijd|2
la hora|uur|1|🕐
el minuto|minuut|1
el segundo|seconde|2
el día|dag|1
la semana|week|1
el mes|maand|1
el año|jaar|1
el siglo|eeuw|3
hoy|vandaag|1
mañana|morgen|1
ayer|gisteren|1
pasado mañana|overmorgen|2
anteayer|eergisteren|3
la mañana|ochtend|1|🌅
la tarde|middag|1
la noche|nacht / avond|1|🌙
el mediodía|twaalf uur 's middags|2
la medianoche|middernacht|2
ahora|nu|1
luego|straks|1
después|daarna|1
antes|eerder|1
siempre|altijd|1
nunca|nooit|1
a veces|soms|1
todavía|nog steeds|2
ya|al|2
pronto|binnenkort|2
el lunes|maandag|1
el martes|dinsdag|1
el miércoles|woensdag|1
el jueves|donderdag|1
el viernes|vrijdag|1
el sábado|zaterdag|1
el domingo|zondag|1
el fin de semana|weekend|1
enero|januari|1
febrero|februari|1
marzo|maart|1
abril|april|1
mayo|mei|1
junio|juni|1
julio|juli|1
agosto|augustus|1
septiembre|september|1
octubre|oktober|1
noviembre|november|1
diciembre|december|1
el cumpleaños|verjaardag|1|🎂
la fiesta|feest|1|🎉
la Navidad|Kerstmis|1|🎄
la Semana Santa|Paasweek|2
las vacaciones|vakantie|1|🏖️
el feriado|feestdag|2
el calendario|kalender|2|📅
la fecha|datum|2
`},
vrijetijd: { name: "Vrije tijd", draw: 1, t: `
el deporte|sport|1
el fútbol|voetbal|1|⚽
el vóley|volleybal|1|🏐
el básquet|basketbal|1|🏀
el tenis|tennis|1|🎾
la natación|zwemmen (sport)|2|🏊
el ciclismo|wielrennen|2|🚴
el surf|surfen|1|🏄
el esquí|skiën|2|⛷️
el boxeo|boksen|2|🥊
el golf|golf (sport)|1|⛳
el yoga|yoga|1|🧘
el gimnasio|sportschool|2|🏋️
la pelota|bal|1|⚽
la red|net|2
el partido|wedstrijd|2
el equipo|team|1
el gol|doelpunt|1
el árbitro|scheidsrechter|3
el campeón|kampioen|2|🏆
la medalla|medaille|2|🏅
el juego|spel|1|🎲
el juego de mesa|bordspel|2|🎲
las cartas|kaarten|2|🃏
el ajedrez|schaak|2|♟️
el rompecabezas|puzzel|2|🧩
el dado|dobbelsteen|2|🎲
la muñeca|pop|2|🪆
el juguete|speelgoed|1|🧸
la cometa|vlieger|2|🪁
el columpio|schommel|3
el tobogán|glijbaan|3
la piscina|zwembad|1|🏊
el parque de diversiones|pretpark|2|🎢
el zoológico|dierentuin|2
el picnic|picknick|1|🧺
la parrillada|barbecue|2|🍖
la película|film|1|🎬
la serie|serie|1|📺
el libro|boek|1|📖
la revista|tijdschrift|2
el periódico|krant|2|📰
la novela|roman|2
el cuento|verhaal|2
la música|muziek|1|🎵
la canción|liedje|1|🎶
el concierto|concert|1|🎤
la guitarra|gitaar|1|🎸
el piano|piano|1|🎹
el tambor|trommel|2|🥁
la flauta|fluit|2|🪈
la quena|Andesfluit|2
la zampoña|panfluit|2
el charango|charango|2
el violín|viool|2|🎻
la trompeta|trompet|2|🎺
el baile|dans|1|💃
la marinera|marinera (dans)|3
el festival|festival|1
el disfraz|verkleedkostuum|2|🎭
la máscara|masker|2|🎭
el arte|kunst|1|🎨
la pintura|schilderkunst|2|🖼️
la escultura|beeldhouwwerk|3|🗿
la artesanía|handwerk|2
la cerámica|keramiek|2|🏺
el tejido andino|Andes-weefwerk|3
la foto de grupo|groepsfoto|2
el selfie|selfie|1|🤳
el videojuego|videogame|1|🎮
la siesta|middagdutje|1|😴
el paseo|wandelingetje|1
el parapente|paragliden|2|🪂
el canopy|zipline|3
la tirolesa|zipline|3
el sandboard|sandboarden|2
el buggy|buggy|2
el rafting|raften|2|🚣
la bicicleta de montaña|mountainbike|2|🚵
la escalada|klimmen (sport)|2|🧗
el buceo|duiken|2|🤿
el snorkel|snorkelen|2|🤿
el campismo|kamperen|3|⛺
la observación de aves|vogels kijken|3|🔭
la fogata|kampvuur|2|🔥
las estrellas fugaces|vallende sterren|3|🌠
`},
dingen: { name: "Dingen", draw: 1, t: `
la cosa|ding|1
el objeto|voorwerp|2
el papel|papier|1|📄
el lápiz|potlood|1|✏️
el bolígrafo|pen|1|🖊️
el cuaderno|schrift|1|📓
la libreta|notitieboekje|2
el sobre|envelop|2|✉️
la carta|brief|1|💌
el regalo|cadeau|1|🎁
la caja de regalo|cadeaudoos|2|🎁
el globo|ballon|1|🎈
la bandera|vlag|1|🚩
la campana|bel|2|🔔
la cuerda|touw|2|🪢
la cadena|ketting (metaal)|3|⛓️
el imán|magneet|3|🧲
la lupa|vergrootglas|2|🔍
el telescopio|telescoop|2|🔭
el microscopio|microscoop|3|🔬
la escalera mecánica|roltrap|3
la rueda|wiel|1|🛞
el motor|motor (onderdeel)|2
la máquina|machine|2|⚙️
el robot|robot|1|🤖
el cohete|raket|1|🚀
el satélite|satelliet|2|🛰️
la bomba de agua|waterpomp|3
el tubo|buis|3
la botella de vidrio|glazen fles|2
el vidrio|glas (materiaal)|2
el metal|metaal|2
la madera|hout|1|🪵
el plástico|plastic|1
el oro|goud|1|🥇
la plata|zilver / geld|1|🥈
el cobre|koper|3
el hierro|ijzer|2
el diamante|diamant|2|💎
la joya|sieraad|2|💍
el tesoro|schat|2|💰
la corona|kroon|1|👑
la espada|zwaard|2|⚔️
el escudo|schild|2|🛡️
el arco|boog|2|🏹
la flecha|pijl|2
la llave maestra|loper (sleutel)|3
el candado de bici|fietsslot|3
el mapa del tesoro|schatkaart|2|🗺️
la brocha|kwast|3|🖌️
la pintura de pared|verf|2
el pegamento|lijm|2
la cinta|plakband / lint|2
la aguja|naald|3|🪡
el hilo|draad|3|🧵
la bolsa de plástico|plastic tas|2
la mochila pequeña|dagrugzak|3|🎒
la tienda de campaña|tent|3|⛺
la cuchara de palo|houten lepel|3|🥄
la pelota de playa|strandbal|2
el castillo de arena|zandkasteel|2|🏰
la sombrilla|parasol|2|⛱️
la tabla de surf|surfplank|2|🏄
el cubo de arena|emmertje|3|🪣
los binoculares|verrekijker|2|🔭
el silbato|fluitje|3
la pila|batterijtje|2|🔋
el auricular|oortje|2|🎧
los audífonos|koptelefoon|2|🎧
el parlante|speaker|2|🔊
la pantalla|scherm|2|🖥️
el teclado|toetsenbord|2|⌨️
el ratón de la computadora|computermuis|3|🖱️
la impresora|printer|2|🖨️
la tableta|tablet|2|📱
el reloj inteligente|smartwatch|3|⌚
el dron|drone|2
la llanta|band (wiel)|3
el casco|helm|2|⛑️
el chaleco salvavidas|reddingsvest|3|🦺
el ancla|anker|2|⚓
el timón|stuurwiel (schip)|3
la vela del barco|zeil|3|⛵
el faro|vuurtoren|2
la tienda de campaña doble|tweepersoonstent|3
`},
peru: { name: "Peru & de Andes", draw: 1, t: `
el Perú|Peru|1|🇵🇪
el peruano|Peruaan|1
la cordillera|bergketen|2|🏔️
los Andes|de Andes|1|🏔️
la Amazonía|het Amazonegebied|2|🌳
la costa peruana|Peruaanse kust|2
la sierra|hooggebergte|2
el altiplano|hoogvlakte (Andes)|3
el apu|heilige berg|3|⛰️
la Pachamama|Moeder Aarde|2|🌍
el Inti|de zonnegod|2|☀️
el quechua|Quechua (taal)|2
el aimara|Aymara (taal)|3
el imperio inca|het Inca-rijk|2
la ruina|ruïne|1|🏛️
el templo|tempel|1|🛕
la ciudadela|citadel|3
el andén inca|Inca-terras|3
el camino inca|Inca-pad|2
la chakana|Andeskruis|3
el quipu|knopenkoord (Inca)|3|🪢
la piedra de doce ángulos|steen met twaalf hoeken|3
las salineras|zoutpannen|2|🧂
la vicuña salvaje|wilde vicuña|3
el tejido|weefsel|2|🧶
la pollera|wijde rok|3
el sombrero andino|Andeshoed|2|👒
el mercado artesanal|handwerkmarkt|2
la feria|markt (jaarmarkt)|2
la chicha|maïsbier|2
la papa nativa|inheemse aardappel|3|🥔
el maíz morado|paarse maïs|2|🌽
la cancha|geroosterde maïs|2
la quinua roja|rode quinoa|3
la coca|coca (blad)|2|🍃
el sol peruano|Peruaanse sol|2|🪙
la Plaza de Armas|het centrale plein|1
la catedral de Cusco|kathedraal van Cusco|2
el balcón colonial|koloniaal balkon|3
el burrito de carga|lastezel|3|🫏
el condor andino|Andescondor|2|🦅
el colibrí gigante|reuzenkolibrie|3
la orquídea de la selva|jungleorchidee|3
la nube de la selva|nevelwoud|3|☁️
el río Amazonas|de Amazonerivier|1
el lago Titicaca|het Titicacameer|1
las islas flotantes|drijvende eilanden|2
la balsa de totora|rieten boot|3|🛶
el tren a Machu Picchu|trein naar Machu Picchu|2|🚆
el boleto turístico|toeristenkaart|2|🎫
el mirador del cóndor|condoruitkijkpunt|3
la pampa|vlakte (pampa)|2
el nevado|besneeuwde berg|2|🏔️
la quebrada|bergkloof|3
la hacienda|landgoed|2
la chacra|akker|3
el pisco peruano|Peruaanse pisco|2
el cuy al horno|ovencavia|3
la papa a la huancaína|aardappel in kaassaus|3
`},
school: { name: "School & werk", draw: 1, t: `
la clase|les|1
el aula|klaslokaal|2
la pizarra|schoolbord|2
la tiza|krijt|2
el borrador|gum|2
la regla|liniaal|2|📏
la mochila escolar|schooltas|2|🎒
el examen|examen|1|📝
la tarea|huiswerk|1
la nota|cijfer|2
la pregunta|vraag|1|❓
la respuesta|antwoord|1
la palabra|woord|1
la frase|zin|1
el idioma|taal|1
el diccionario|woordenboek|2|📕
la gramática|grammatica|2
el error|fout|1|❌
el ejemplo|voorbeeld|2
el número|getal|1|🔢
la letra|letter|1|🔤
el dibujo|tekening|1|🖍️
el mapa del mundo|wereldkaart|2|🗺️
la historia|geschiedenis|2|📜
la geografía|aardrijkskunde|2|🌍
las matemáticas|wiskunde|2|➗
la ciencia|wetenschap|2|🔬
el recreo|pauze (school)|3
el trabajo|werk|1|💼
la empresa|bedrijf|2|🏢
la reunión|vergadering|2
el correo electrónico|e-mail|2|📧
la llamada|telefoontje|2|📞
el proyecto|project|2
el plan|plan|1
el sueldo|salaris|2
el horario de trabajo|werktijden|3
la jubilación|pensioen|3
el cliente|klant|2
el jefe de equipo|teamleider|3
la presentación|presentatie|2|📊
el informe|rapport|2
la fecha límite|deadline|3
el escritorio|bureau|2
la silla de oficina|bureaustoel|3|🪑
la carpeta|map|2|📁
el archivo|bestand|2
la contraseña segura|sterk wachtwoord|3|🔐
la pausa|pauze|2|☕
las vacaciones pagadas|betaalde vakantie|3
`},
gevoel: { name: "Gevoel & praten", draw: 0, t: `
el amor|liefde|1|❤️
la amistad|vriendschap|2|🤝
la alegría|vreugde|2|😄
la tristeza|verdriet|2|😢
el miedo|angst|2|😨
la sorpresa|verrassing|2|🎉
la vergüenza|schaamte|3|😳
la risa|lach|2|😂
el beso|kus|1|😘
el abrazo|knuffel|1|🤗
el sueño|droom / slaap|2|💭
la idea|idee|1|💡
el problema|probleem|1
la solución|oplossing|2
la suerte|geluk (toeval)|2|🍀
la felicidad|geluk (blij)|2
la paciencia|geduld|3
la sorpresa de cumpleaños|verjaardagsverrassing|3
el chiste|grap|2|😆
el secreto|geheim|2|🤫
la mentira|leugen|3
la verdad|waarheid|2
el consejo|advies|2
la opinión|mening|2
la promesa|belofte|3
el saludo|groet|2|👋
la despedida|afscheid|2
gracias|dank je|1|🙏
de nada|graag gedaan|1
por favor|alsjeblieft|1
perdón|sorry / pardon|1
disculpe|excuseer|2
con permiso|mag ik er langs|2
buen provecho|eet smakelijk|2|🍽️
¡qué rico!|wat lekker!|1|😋
¡qué bonito!|wat mooi!|1
¡qué lástima!|wat jammer!|2
¡vamos!|kom op! / we gaan!|1
¡cuidado!|pas op!|1|⚠️
¡ayuda!|help!|1|🆘
¡bienvenidos!|welkom!|1
¡buen viaje!|goede reis!|1|✈️
¡felicidades!|gefeliciteerd!|1|🎉
¡claro!|natuurlijk!|1
¡qué chévere!|wat gaaf!|2|🤩
¡bacán!|tof! (Peru)|3|😎
no pasa nada|geeft niks|2
más o menos|zo-zo|1
tal vez|misschien|1
de acuerdo|akkoord|2|👌
`},
winkelen: { name: "Winkelen", draw: 1, t: `
la compra|aankoop|2|🛍️
el carrito|winkelwagen|2|🛒
la canasta|mandje|2|🧺
la caja registradora|kassa|3
la oferta|aanbieding|2|🏷️
el descuento|korting|2
la rebaja|uitverkoop|3
el tamaño|formaat|2
el color|kleur|1|🎨
el modelo|model|2
el probador|paskamer|3
la talla grande|grote maat|2
la marca|merk|2
la calidad|kwaliteit|2
la garantía|garantie|3
el vuelto|wisselgeld|2|🪙
el billete|bankbiljet|1|💵
la moneda|munt|1|🪙
el regateo|afdingen|3
el puesto|kraampje|2
el vendedor ambulante|straatverkoper|3
el paquete|pakket|2|📦
la bolsa de tela|stoffen tas|3|👜
el kilo|kilo|1
el litro|liter|1
la docena|dozijn|2
la mitad|helft|2
el pedazo|stuk|2
la lista de compras|boodschappenlijst|2|📝
abierto todo el día|de hele dag open|3
`},
geografie: { name: "Aardrijkskunde", draw: 1, t: `
el mundo|wereld|1|🌍
el país|land|1
la capital|hoofdstad|1
el continente|continent|2
el norte|noorden|1|⬆️
el sur|zuiden|1|⬇️
el este|oosten|1|➡️
el oeste|westen|1|⬅️
la frontera natural|natuurlijke grens|3
el mapa de carreteras|wegenkaart|3
la región|regio|2
la provincia|provincie|2
la población|bevolking|2
el habitante|inwoner|2
el ecuador|evenaar|2
el polo norte|noordpool|2
el polo sur|zuidpool|2
el trópico|keerkring|3
el hemisferio|halfrond|3
América del Sur|Zuid-Amerika|1
Europa|Europa|1
los Países Bajos|Nederland|1|🇳🇱
Holanda|Holland|1
España|Spanje|1|🇪🇸
México|Mexico|1|🇲🇽
Chile|Chili|1|🇨🇱
Bolivia|Bolivia|1|🇧🇴
Ecuador|Ecuador|1|🇪🇨
Colombia|Colombia|1|🇨🇴
Argentina|Argentinië|1|🇦🇷
Brasil|Brazilië|1|🇧🇷
Venezuela|Venezuela|1|🇻🇪
Uruguay|Uruguay|1|🇺🇾
Paraguay|Paraguay|1|🇵🇾
Cuba|Cuba|1|🇨🇺
Estados Unidos|Verenigde Staten|1|🇺🇸
Alemania|Duitsland|1|🇩🇪
Francia|Frankrijk|1|🇫🇷
Italia|Italië|1|🇮🇹
Inglaterra|Engeland|1
Bélgica|België|1|🇧🇪
Japón|Japan|1|🇯🇵
China|China|1|🇨🇳
el Pacífico|de Stille Oceaan|2
el Atlántico|de Atlantische Oceaan|2
el Caribe|het Caribisch gebied|2|🏝️
la Patagonia|Patagonië|2
la Antártida|Antarctica|2|🧊
el desierto de Atacama|de Atacamawoestijn|3
el Amazonas|de Amazone|1
`},
voertuigen: { name: "Voertuigen", draw: 1, t: `
el camión|vrachtwagen|1|🚚
la camioneta|pick-up|2|🛻
la furgoneta|busje|2|🚐
el tractor|tractor|1|🚜
la grúa|kraan (bouw)|2|🏗️
la excavadora|graafmachine|3
el coche de policía|politieauto|2|🚓
el camión de bomberos|brandweerauto|2|🚒
el helicóptero|helikopter|1|🚁
el globo aerostático|luchtballon|2|🎈
el submarino|onderzeeër|2
el velero|zeilboot|2|⛵
el ferry|veerboot|2|⛴️
el crucero|cruiseschip|2|🛳️
el patinete|step|2|🛴
los patines|rolschaatsen|2|🛼
la patineta|skateboard|1|🛹
el trineo|slee|2|🛷
el tranvía|tram|2|🚋
el metro|metro|1|🚇
el bus de dos pisos|dubbeldekker|3
la carreta|kar|3
la carroza|koets|3
el tren de vapor|stoomtrein|2|🚂
la nave espacial|ruimteschip|2|🛸
`},
keuken: { name: "In de keuken", draw: 1, t: `
cortar en trozos|in stukjes snijden|3
hervir|koken (water)|2
freír|bakken (in olie)|2
asar|roosteren|2
hornear|bakken (oven)|3
mezclar|mengen|2
batir|kloppen|3
pelar|schillen|2
rallar|raspen|3
servir|opdienen|2
probar la sopa|de soep proeven|2
el cucharón|soeplepel|3
la tabla de cortar|snijplank|3
el colador|vergiet|3
el rallador|rasp|3
la licuadora|blender|2
el delantal|schort|2
la receta de la abuela|oma's recept|3
la especia|kruid (specerij)|2
el orégano|oregano|2
el cilantro|koriander|2|🌿
el perejil|peterselie|2|🌿
la albahaca|basilicum|2|🌿
la canela|kaneel|2
el comino|komijn|3
el huacatay|zwarte munt (Peru)|3
el queso fresco|verse kaas|2|🧀
la crema de leche|room|3
el caldo|bouillon|2
el pan con palta|brood met avocado|2|🥑
`}
};

/* ---------- uitbreiding hoger of lager (en samen schatten) ---------- */
HL_ED.hoogte.items.push(...[["K2",8611],["Kangchenjunga",8586],["Lhotse",8516],["Makalu",8485],["Cho Oyu",8188],["Annapurna",8091],["Nanga Parbat",8126],["Denali (Alaska)",6190],["Mount Kenya",5199],["Elbrus",5642],["Matterhorn",4478],["Zugspitze",2962],["Großglockner",3798],["Pico del Teide",3715],["Mulhacén",3479],["Vesuvius",1281],["Fuji",3776],["Mount Kosciuszko",2228],["Ben Nevis",1345],["Olympus (Griekenland)",2918],["Pico de Orizaba",5636],["Mount Whitney",4421],["Mont Ventoux",1909],["Col du Tourmalet",2115],["Stelviopas",2757],["Sajama",6542],["Huayna Potosí",6088],["Yerupajá",6635],["Coropuna",6377],["Ampato",6288],["Chachani",6057],["Pichu Pichu",5664],["Alpamayo",5947],["Pico Bolívar",4978],["Fitz Roy",3405],["Licancabur",5916],["Llullaillaco",6739],["Monte Pissis",6793],["Roraima",2810],["Puncak Jaya",4884],["Vinsonmassief",4892],["Aoraki / Mount Cook",3724],["Toubkal",4167],["Tafelberg (Kaapstad)",1085],["Ararat",5137],["Damavand",5610],["Brocken",1141],["Signal de Botrange",694],["Burj Khalifa",828],["Shanghai Tower",632],["Tokyo Skytree",634],["One World Trade Center",541],["Empire State Building (dak)",381],["CN Tower",553],["Eiffeltoren",330],["Euromast",185],["Domtoren Utrecht",112],["Big Ben (Elizabeth Tower)",96],["Vrijheidsbeeld met sokkel",93],["Christusbeeld Rio (zonder sokkel)",30],["Petronas Towers",452],["Taipei 101",508],["Piramide van Cheops (oorspronkelijk)",147],["Atomium",102],["Toren van Pisa",56],["Dom van Keulen",157],["Laagste punt van Nederland",-7],["Dode Zee",-430],["Denver",1609],["Nairobi",1795],["Addis Abeba",2355],["Johannesburg",1753],["Kathmandu",1400],["Lhasa",3656],["Huancayo",3259],["Ayacucho",2761],["Cajamarca",2750],["Ollantaytambo",2792],["Pisac",2972],["Urubamba",2871],["Chivay",3635],["Iquitos",106],["Puerto Maldonado",183],["Salar de Uyuni",3656],["Madrid",657],["Andorra la Vella",1023],["Davos",1560],["St. Moritz",1822],["Zermatt",1608],["Innsbruck",574]]);
HL_ED.jaar.items.push(...[["Val van Constantinopel",1453],["Luther publiceert zijn stellingen",1517],["Magalhães vertrekt voor de reis om de wereld",1519],["Tenochtitlan (Azteken) valt",1521],["Universiteit San Marcos in Lima opgericht",1551],["Rembrandt schildert De Nachtwacht",1642],["Vrede van Münster",1648],["Grote aardbeving in Lima",1746],["Amerikaanse onafhankelijkheidsverklaring",1776],["Simón Bolívar geboren",1783],["Franse Revolutie begint",1789],["Slag bij Ayacucho",1824],["België onafhankelijk",1830],["Darwin publiceert Over het ontstaan van soorten",1859],["Afschaffing slavernij in Suriname",1863],["Suezkanaal geopend",1869],["Bell vraagt patent aan op de telefoon",1876],["Eiffeltoren klaar",1889],["Vincent van Gogh overlijdt",1890],["Eerste moderne Olympische Spelen",1896],["Eerste vlucht van de gebroeders Wright",1903],["Panama scheidt zich af van Colombia",1903],["Eerste Tour de France",1903],["Titanic zinkt",1912],["Panamakanaal geopend",1914],["Schiphol geopend",1916],["KLM opgericht",1919],["Vrouwenkiesrecht in Nederland",1919],["Graf van Toetanchamon ontdekt",1922],["Uruguay wint het eerste WK",1930],["Afsluitdijk klaar",1932],["Inca-rijk begint grote uitbreiding onder Pachacútec",1438],["Bevrijding van Nederland",1945],["Dagboek van Anne Frank verschijnt",1947],["Watersnoodramp in Zeeland",1953],["Eerste beklimming van de Mount Everest",1953],["Spoetnik in de ruimte",1957],["Paddington Beer uit Peru verschijnt",1958],["Pelé voor het eerst wereldkampioen",1958],["Cubaanse revolutie",1959],["Zwaarste aardbeving ooit gemeten, in Chili",1960],["Bouw van de Berlijnse Muur",1961],["Eerste harttransplantatie",1967],["Grote aardbeving in Áncash, Peru",1970],["Nederland in de WK-finale in München",1974],["Galápagos eerste UNESCO-werelderfgoed",1978],["Maradona's 'hand van God'",1986],["Val van de Berlijnse Muur",1989],["Het world wide web wordt openbaar",1991],["Nazca-lijnen op de UNESCO-lijst",1994],["Nelson Mandela wordt president",1994],["Maeslantkering klaar",1997],["Google opgericht",1998],["Laatste vlucht van de Concorde",2003],["Eerste iPhone",2007],["Nederland in de WK-finale in Johannesburg",2010],["Peru na 36 jaar weer op het WK",2018],["Panamerikaanse Spelen in Lima",2019]]);

/* ---------- uitbreiding Hoe goed ken je elkaar? ---------- */
KEN.push(...[
  ["Welk Peruaans gerecht durft {X} het eerst te bestellen?", ["Lomo saltado", "Ceviche", "Cuy al horno", "Ají de gallina"]],
  ["Wat doet {X} als er onderweg geen wifi is?", ["Lekker lezen", "Slapen", "Kletsen", "Ongeduldig worden"]],
  ["Welke activiteit vindt {X} het spannendst?", ["Paragliden", "Ziplinen", "De Salkantay-pas", "Nachtbus"]],
  ["Wat koopt {X} als eerste op een markt?", ["Fruit", "Een souvenir", "Iets te drinken", "Niets, alleen kijken"]],
  ["Hoe reageert {X} op een spin in de kamer?", ["Rustig naar buiten zetten", "Gillen", "De ander roepen", "Laten zitten"]],
  ["Wat is het ideale avondje uit voor {X}?", ["Uit eten", "Een kroeg", "Dansen", "Een terrasje"]],
  ["Waar geeft {X} op reis het meest geld aan uit?", ["Eten", "Activiteiten", "Souvenirs", "Comfortabel slapen"]],
  ["Welke snack heeft {X} altijd in de tas?", ["Nootjes", "Chocola", "Koekjes", "Fruit"]],
  ["Hoe lang kan {X} zonder koffie?", ["Geen probleem, drink ik niet", "Een dag", "Een ochtend", "Geen uur"]],
  ["Welk vervoer vindt {X} het fijnst?", ["Trein", "Bus", "Vliegtuig", "Lopen"]],
  ["Wat neemt {X} mee als je maar één ding mag meenemen naar de jungle?", ["Muggenspray", "Camera", "Zaklamp", "Snacks"]],
  ["Hoe vindt {X} pittig eten?", ["Hoe pittiger hoe beter", "Een beetje", "Liever niet", "Echt niet"]],
  ["Wat doet {X} bij een lange wachtrij?", ["Gezellig kletsen", "Op de telefoon", "Mopperen", "Weglopen"]],
  ["Welk dier lijkt het meest op {X}?", ["Een lama", "Een luiaard", "Een condor", "Een kolibrie"]],
  ["Welke superkracht zou {X} op deze reis willen?", ["Geen hoogteziekte", "Vloeiend Spaans", "Teleporteren", "Nooit moe"]],
  ["Waar wordt {X} het blijst van?", ["Een mooi uitzicht", "Lekker eten", "Een goed bed", "Een warme douche"]],
  ["Welk muziekgenre zet {X} op tijdens een roadtrip?", ["Pop", "Rock", "Latin", "Podcasts"]],
  ["Wat is de grootste angst van {X} op reis?", ["Ziek worden", "Iets kwijtraken", "Hoogte", "Insecten"]],
  ["Hoe slaapt {X} in een nachtbus?", ["Als een roos", "Met oordopjes en maskertje", "Slecht", "Helemaal niet"]],
  ["Wat zegt {X} het vaakst op vakantie?", ["Wat mooi!", "Ik heb honger", "Waar is het toilet?", "Nog één foto"]],
  ["Hoe gaat {X} om met kou?", ["Geen probleem", "Extra laagjes", "Klagen", "Onder de dekens"]],
  ["Wat zou {X} doen met een gewonnen loterij?", ["Wereldreis", "Huis kopen", "Weggeven", "Sparen"]],
  ["Welk land wil {X} na Peru bezoeken?", ["Japan", "IJsland", "Nieuw-Zeeland", "Mexico"]],
  ["Wat is het favoriete ijssmaakje van {X}?", ["Chocolade", "Vanille", "Fruit", "Iets geks"]],
  ["Hoe vaak checkt {X} de telefoon op vakantie?", ["Bijna nooit", "Af en toe", "Vaak", "Constant"]],
  ["Wat is de mooiste herinnering van {X} aan een vorige vakantie?", ["De natuur", "Het eten", "Een avontuur", "De mensen"]],
  ["Waar zou {X} het liefst ontbijten?", ["In bed", "Op een terras met uitzicht", "In een café", "Onderweg"]],
  ["Hoe kiest {X} een restaurant?", ["Reviews lezen", "Waar veel locals zitten", "Op gevoel", "Laat de ander kiezen"]],
  ["Wat vindt {X} van vroeg opstaan voor een zonsopkomst?", ["Altijd doen!", "Alleen als het echt mooi is", "Liever niet", "Geen sprake van"]],
  ["Welke kamer kiest {X}?", ["Met uitzicht", "De stilste", "De goedkoopste", "Met het grootste bed"]],
  ["Hoe goed is {X} in afdingen?", ["Een pro", "Probeert het", "Vindt het ongemakkelijk", "Doet het nooit"]],
  ["Wat doet {X} als het regent op een wandeldag?", ["Gewoon gaan", "Wachten", "Plan B", "Museum in"]],
  ["Wat drinkt {X} bij een mooie zonsondergang?", ["Een cocktail", "Bier", "Wijn", "Thee of koffie"]],
  ["Welk souvenir hangt {X} thuis op?", ["Een kleed of weefwerk", "Een foto", "Een masker", "Niets"]],
  ["Hoe snel is {X} aan een nieuwe plek gewend?", ["Meteen", "Na een dag", "Na een paar dagen", "Nooit helemaal"]],
  ["Wat vindt {X} het fijnst aan reizen samen?", ["Samen ontdekken", "Samen lachen", "Samen eten", "Samen rust"]],
  ["Welke film zou {X} kiezen voor een filmavond?", ["Komedie", "Actie", "Romantisch", "Documentaire"]],
  ["Hoe reageert {X} op een verrassing?", ["Enthousiast", "Verlegen", "Wantrouwig", "Ontroerd"]],
  ["Wat is de lievelingsgroente van {X}?", ["Avocado", "Paprika", "Broccoli", "Aardappel"]],
  ["Welke kleding draagt {X} het liefst op reis?", ["Sportief", "Comfortabel en wijd", "Netjes", "Alles door elkaar"]],
  ["Wat doet {X} als eerste na thuiskomst?", ["Douchen", "Wassen draaien", "Naar bed", "Bestellen"]],
  ["Waar zou {X} heen gaan met een dag vrij in Cusco?", ["Een museum", "Een markt", "Een kookcursus", "Een spa"]],
  ["Hoe beschrijft {X} zichzelf op reis?", ["Avonturier", "Genieter", "Planner", "Relaxer"]],
  ["Welke dans durft {X} te leren?", ["Salsa", "Marinera", "Bachata", "Geen enkele"]],
  ["Wat zou {X} kiezen: zonsopgang of sterrenhemel?", ["Zonsopgang", "Sterrenhemel", "Allebei", "Liever slapen"]],
  ["Welk woord in het Spaans vindt {X} het mooist?", ["Mariposa", "Chévere", "Ojalá", "Murciélago"]],
  ["Wat zou {X} doen als de bus kapot gaat?", ["Liften", "Wachten en kletsen", "Taxi bellen", "Gaan wandelen"]],
  ["Hoe vaak eet {X} een toetje?", ["Elke dag", "Soms", "Bijna nooit", "Alleen op vakantie"]],
  ["Wat zou {X} nooit vergeten in te pakken?", ["Oplader", "Paspoort", "Knuffel of kussen", "Snacks"]],
  ["Hoe goed kan {X} kaartlezen?", ["Prima", "Redelijk", "Slecht", "Wat is een kaart?"]],
  ["Waar zou {X} het liefst op een vrije middag zitten?", ["Aan het water", "In de zon", "In de schaduw", "Binnen"]],
  ["Welke van deze vruchten wil {X} proberen?", ["Lúcuma", "Chirimoya", "Granadilla", "Pitaya"]],
  ["Hoe vindt {X} drukke steden?", ["Heerlijk", "Gaat wel", "Vermoeiend", "Vreselijk"]],
  ["Wat is het lievelingsseizoen om op reis te gaan voor {X}?", ["Lente", "Zomer", "Herfst", "Winter"]],
  ["Welke dag van de reis kijkt {X} het meest naar uit?", ["Machu Picchu", "De jungle", "Rainbow Mountain", "Paragliden"]],
  ["Wat zou {X} doen met een uur extra in de ochtend?", ["Langer slapen", "Sporten", "Ontbijten", "Rondlopen"]],
  ["Welke gewoonte neemt {X} mee naar huis?", ["Middagdutje", "Elke dag verse sap", "Meer Spaans praten", "Vroeg opstaan"]],
  ["Hoe laat gaat {X} graag naar bed op vakantie?", ["Voor 22 uur", "Rond 23 uur", "Na middernacht", "Wanneer het uitkomt"]],
  ["Waar let {X} op bij een hotel?", ["Bed", "Douche", "Ligging", "Ontbijt"]],
  ["Wat vindt {X} het lastigst aan Spaans?", ["Werkwoorden", "Snel praten", "Uitspraak", "Woorden onthouden"]],
  ["Welke rol speelt {X} in een groepje?", ["De leider", "De grappenmaker", "De rustige", "De regelaar"]],
  ["Wat kiest {X} bij de lunch?", ["Menú del día", "Straatvoedsel", "Iets bekends", "Een salade"]],
  ["Hoe reageert {X} op hoogteziekte?", ["Doorzetten", "Rust nemen", "Cocathee", "Klagen"]],
  ["Wat maakt een dag perfect voor {X}?", ["Een avontuur", "Rust", "Goed eten", "Goede gesprekken"]],
  ["Wat zou {X} in een Peruaanse kookcursus willen leren?", ["Ceviche", "Lomo saltado", "Pisco sour", "Causa"]],
  ["Welk dier wil {X} vasthouden?", ["Een lama", "Een luiaard", "Een papegaai", "Liever geen"]],
  ["Hoe vindt {X} het om met handen en voeten te praten?", ["Leuk", "Grappig", "Ongemakkelijk", "Doe ik altijd al"]],
  ["Wat is de beste reisgewoonte van {X}?", ["Vroeg klaarstaan", "Altijd snacks", "Goede planning", "Altijd goedgehumeurd"]],
  ["Welk woord zegt {X} straks het vaakst in Peru?", ["Gracias", "¿Cuánto cuesta?", "¡Qué rico!", "No entiendo"]],
  ["Wat vindt {X} van slapen in een tent?", ["Geweldig", "Prima voor een nacht", "Liever niet", "Nooit meer"]],
  ["Wat zou {X} meenemen naar een picknick?", ["Brood en kaas", "Fruit", "Iets zoets", "Drankjes"]],
  ["Hoe goed is {X} in foto's maken?", ["Een pro", "Best goed", "Wazig", "Laat de ander het doen"]],
  ["Wat is het favoriete moment van {X} op een reisdag?", ["Vertrek", "Onderweg", "Aankomst", "'s Avonds terugkijken"]],
  ["Wat zou {X} als eerste vertellen aan vrienden na de reis?", ["Machu Picchu", "De jungle", "Het eten", "Een grappig moment"]],
  ["Welke smaak vindt {X} het lekkerst?", ["Zoet", "Zout", "Zuur", "Pittig"]],
  ["Hoe vindt {X} vliegen?", ["Heerlijk", "Prima", "Spannend", "Vreselijk"]],
  ["Wat doet {X} als een gids iets vertelt?", ["Alles opschrijven", "Aandachtig luisteren", "Foto's maken", "Wegdromen"]],
  ["Welke kleur alpacatrui kiest {X}?", ["Felgekleurd", "Grijs of beige", "Zwart", "Met lama's erop"]],
  ["Wat zou {X} doen bij een feest op straat?", ["Meedansen", "Kijken", "Foto's maken", "Doorlopen"]],
  ["Wat vindt {X} het mooiste woord in het Nederlands?", ["Gezellig", "Uitwaaien", "Lekker", "Knus"]]
]);


/* ---------- tweede uitbreiding van de woordenbank ---------- */
LEX_RAW["dieren2"] = { name: "Dieren", draw: 1, t: `
el pato salvaje|wilde eend|3
la gansa|gans|2|🪿
el ganso|gans (mannetje)|3
el carnero|ram|3|🐏
la llamita|lamaatje|2|🦙
el guanaco|guanaco|3
la chinchilla|chinchilla|2
la vizcacha|viscacha|3
el oso de anteojos|brilbeer|3|🐻
el mono araña|slingeraap|3|🐒
el mono aullador|brulaap|3|🐒
el tití|doodshoofdaapje|3|🐒
el delfín rosado|roze rivierdolfijn|3|🐬
la piraña|piranha|2|🐟
la anaconda|anaconda|2|🐍
la boa|boa|2|🐍
el guacamayo|ara|2|🦜
el gallito de las rocas|rotshaan|3|🐦
el martín pescador|ijsvogel|3
el pájaro carpintero|specht|3
la garza|reiger|3
el ñandú|nandoe|3
el avestruz|struisvogel|2
el oso pardo|bruine beer|2|🐻
el leopardo|luipaard|2|🐆
el guepardo|jachtluipaard|3|🐆
la hiena|hyena|3
el búfalo|buffel|2|🦬
el bisonte|bizon|3|🦬
el alce|eland|3|🫎
el reno|rendier|2|🦌
la morsa|walrus|3|🦭
la orca|orka|2|🐋
la raya|rog|3
la tortuga marina|zeeschildpad|2|🐢
el pez espada|zwaardvis|3|🐟
el pez payaso|clownvis|2|🐠
el erizo de mar|zee-egel|3
la ostra|oester|3|🦪
el mejillón|mossel|3
la almeja|schelp (mossel)|3
el camarón de río|rivierkreeft|3|🦐
la tarántula|vogelspin|3|🕷️
el ciempiés|duizendpoot|3
la polilla|mot|3
la pulga|vlo|3
el piojo|luis|3
la garrapata|teek|3
la oruga|rups|2|🐛
el renacuajo|kikkervisje|3
la salamandra|salamander|3
el camaleón|kameleon|2|🦎
el gecko|gekko|2|🦎
el pony|pony|1|🐴
la yegua|merrie|3
el potro|veulen|3
el perro pastor|herdershond|3|🐕
el perro callejero|zwerfhond|2|🐕
el gato montés|wilde kat|3
el lince|lynx|3
la marmota|marmot|3
el conejillo|konijntje|2|🐇
el hurón|fret|3
la comadreja|wezel|3
el tejón|das|3|🦡
el puercoespín|stekelvarken|3
el oso perezoso de dos dedos|tweevingerige luiaard|3|🦥
la lagartija verde|groene hagedis|3|🦎
el pájaro azul|blauwe vogel|2|🐦
la golondrina|zwaluw|3
el ruiseñor|nachtegaal|3
el canario|kanarie|2|🐤
el periquito|parkiet|2|🦜
la cacatúa|kaketoe|3|🦜
el pingüino de Humboldt|Humboldtpinguïn|3|🐧
el piquero|gent (vogel)|3
el cormorán|aalscholver|3
el animal|dier|1
la mascota|huisdier|1|🐾
`};
LEX_RAW["eten2"] = { name: "Eten", draw: 1, t: `
el arroz con pollo|rijst met kip|2|🍛
el seco de res|rundvleesstoof|3|🍲
el chupe|romige soep|3|🍲
la sopa de quinua|quinoasoep|2|🍲
el caldo de gallina|kippenbouillon|2|🍲
la papa rellena|gevulde aardappel|2|🥔
el tiradito|dunne rauwe vis|3|🐟
la leche de tigre|tijgermelk|2
el chicharrón|gebakken varkensvlees|2|🥓
el pan con chicharrón|broodje varkensvlees|2|🥪
el sánguche|broodje (Peru)|2|🥪
el pan francés|stokbroodje|2|🥖
el pan integral|volkorenbrood|2|🍞
el croissant|croissant|1|🥐
el bizcocho|cake|2|🍰
el queque|cake (Peru)|3|🍰
la crema volteada|flan|3|🍮
el flan|pudding|1|🍮
el suspiro limeño|karamelpudding (Lima)|3
la gelatina|gelatinepudding|2
el churro|churro|1
el waffle|wafel|1|🧇
la avena|havermout|2|🥣
la granola|granola|2|🥣
el maní tostado|geroosterde pinda's|2|🥜
las aceitunas|olijven|2|🫒
el pepinillo|augurk|3|🥒
la calabaza|pompoen|2|🎃
el zapallo|pompoen (Peru)|3|🎃
la espinaca|spinazie|2|🥬
la col|kool|2|🥬
la coliflor|bloemkool|2|🥦
las arvejas|doperwten|2|🫛
las habas|tuinbonen|3|🫘
el apio|selderij|2
el rabanito|radijsje|3
la remolacha|rode biet|3
el espárrago|asperge|2
la alcachofa|artisjok|3
el jengibre|gember|2|🫚
el hinojo|venkel|3
la yuca|cassave|2
el olluco|olluco (knol)|3
la oca|oca (knol)|3
el tarwi|lupine|3
la kiwicha|amarant|3
la cañihua|cañihua (graan)|3
el plátano frito|gebakken banaan|2|🍌
el chifle|bananenchips|3
la tortilla de papa|aardappelomelet|2
el huevo frito|gebakken ei|1|🍳
el huevo duro|hardgekookt ei|2|🥚
los huevos revueltos|roerei|2|🍳
el pan tostado|geroosterd brood|2|🍞
la palta rellena|gevulde avocado|2|🥑
el queso de cabra|geitenkaas|2|🧀
el requesón|kwark|3
la crema agria|zure room|3
la carne molida|gehakt|2
la albóndiga|gehaktbal|2
el pollo frito|gefrituurde kip|1|🍗
el pato asado|geroosterde eend|3|🦆
el conejo guisado|gestoofd konijn|3
la trucha frita|gebakken forel|2|🐟
el pulpo al olivo|octopus in olijvensaus|3|🐙
la conchita|sint-jakobsschelp|3
el arroz verde|groene rijst|2|🍚
el puré|puree|2
el estofado|stoofpot|2|🍲
la parrilla|grill|2|🔥
el kebab|kebab|1|🥙
los nachos|nacho's|1
el guacamole|guacamole|1|🥑
la quesadilla|quesadilla|2
el pan de ajo|knoflookbrood|2|🧄
la sopa de tomate|tomatensoep|1|🍅
la crema de espárragos|aspergesoep|3
el yogur griego|Griekse yoghurt|2
el muesli|muesli|1|🥣
la sal de Maras|zout uit Maras|3|🧂
el chocolate peruano|Peruaanse chocola|2|🍫
el cacao|cacao|1
la vainilla|vanille|2
el caramelo de coca|cocasnoepje|3|🍬
el manjar blanco|karamel (Peru)|3
la dona|donut|1|🍩
el muffin|muffin|1|🧁
la paleta|ijslolly|2|🍭
el turrón de Doña Pepa|anijstaart (Peru)|3
el pan de yema|eibrood|3
la merienda de la tarde|middagsnack|3
el aperitivo|borrelhapje|2
la tapa|hapje|2
la comida casera|huisgemaakt eten|2
el plato del día|dagschotel|2
la sopa del día|soep van de dag|2|🍲
la entrada (comida)|voorgerecht|2
la ración|portie|3
la porción para compartir|deelportie|3
la comida vegetariana|vegetarisch eten|2|🥗
sin carne|zonder vlees|2
sin picante|niet pittig|2
con hielo|met ijs|2|🧊
para llevar|om mee te nemen|2|🥡
`};
LEX_RAW["natuur2"] = { name: "Natuur", draw: 1, t: `
la tierra fértil|vruchtbare grond|3
el bosque nublado|nevelwoud|2|🌳
la selva baja|laagland-jungle|3|🌴
el manglar|mangrove|3
la pradera|weide|3
el prado|grasveld|2
el lago de montaña|bergmeer|2
la laguna turquesa|turquoise meer|2
el río caudaloso|wilde rivier|3
el remolino|draaikolk|3
la corriente|stroming|2
el rápido|stroomversnelling|3
la catarata|grote waterval|2|💦
el géiser|geiser|2
la fuente termal|warme bron|2|♨️
el cráter|krater|2
la lava|lava|2|🌋
la ceniza|as|2
la montaña nevada|besneeuwde berg|2|🏔️
la ladera|helling|3
el barranco|ravijn|3
el risco|rotswand|3
el peñasco|rotsblok|3
la piedra lisa|gladde steen|3
el cristal|kristal|2|💎
la concha|schelp|2|🐚
el coral|koraal|2|🪸
el alga|zeewier|3
la marea|getij|3
la marea alta|vloed|3
la marea baja|eb|3
la arena blanca|wit zand|2
el bambú|bamboe|2|🎋
el pino|den|2|🌲
el roble|eik|2|🌳
el eucalipto|eucalyptus|2
el sauce|wilg|3
la hierba|kruid / gras|2|🌿
la margarita|madeliefje|2|🌼
el lirio|lelie|3
la amapola|klaproos|3
el trébol|klaver|2|☘️
la espina|doorn|3
el tronco|boomstam|2|🪵
la corteza|schors|3
el bosque de piedras|stenen bos|3
la estrella polar|poolster|3|⭐
la Vía Láctea|Melkweg|2|🌌
el eclipse|eclips|2|🌒
la luna llena|volle maan|2|🌕
la luna nueva|nieuwe maan|3|🌑
el cometa|komeet|2|☄️
el meteorito|meteoriet|2|☄️
el universo|heelal|2|🌌
`};
LEX_RAW["reizen2"] = { name: "Op reis", draw: 1, t: `
el itinerario|reisschema|2|🗓️
el plan de viaje|reisplan|2
la agencia de viajes|reisbureau|2
el billete de avión|vliegticket|2|🎫
el pase de abordar|instapkaart|3
el control de seguridad|veiligheidscontrole|3
el mostrador|balie|2
la fila|rij (wachtrij)|2
el vuelo directo|directe vlucht|2|✈️
la escala|overstap|2
la conexión|aansluiting|3
el piloto automático|automatische piloot|3
el cinturón de seguridad|veiligheidsgordel|2
el carrito de comida|trolley (eten)|3
el baño del avión|vliegtuigtoilet|3
el jet lag|jetlag|2
la zona horaria|tijdzone|3
el bus cama|bus met ligstoelen|3|🚌
el bus nocturno|nachtbus|2|🚌
el asiento reclinable|verstelbare stoel|3|💺
la manta del bus|busdeken|3
la estación de tren|treinstation|1|🚉
el tren panorámico|panoramatrein|3|🚆
el vagón|wagon|2|🚃
el maletero|kofferbak|2
el portaequipaje|bagagerek|3
el taxi oficial|officiële taxi|2|🚕
la aplicación de taxi|taxi-app|2|📱
el precio fijo|vaste prijs|2
el mapa sin conexión|offline kaart|3|🗺️
la dirección|adres / richting|1|📍
la calle principal|hoofdstraat|2
el cruce peatonal|zebrapad|3
la señal|bord / signaal|2|🪧
el alquiler de autos|autoverhuur|2|🚗
la licencia de conducir|rijbewijs|2|🪪
el casillero|kluisje|3|🔐
la consigna|bagagedepot|3
la reserva confirmada|bevestigde reservering|3
la habitación doble|tweepersoonskamer|2|🛏️
la habitación individual|eenpersoonskamer|2
la cama extra|extra bed|2
el check-in|inchecken|1
el check-out|uitchecken|1
la vista al mar|zeezicht|2|🌊
la vista a la montaña|bergzicht|2|⛰️
el agua caliente|warm water|1|♨️
la toalla extra|extra handdoek|2
el desayuno buffet|ontbijtbuffet|2
la lavandería del hotel|wasservice|3|🧺
el refugio|berghut|2|🏠
el albergue|herberg|3
la casa de huéspedes|pension|2
el ecolodge|ecolodge|2|🌳
la cabaña|hut|2|🛖
el bungalow|bungalow|2
el glamping|glamping|2|⛺
el saco de dormir térmico|warme slaapzak|3
la colchoneta|slaapmatje|3
el bastón de trekking|wandelstok|2|🥢
las botas de montaña|bergschoenen|2|🥾
el impermeable de bolsillo|regenponcho|3
la cantimplora|veldfles|3
la pastilla potabilizadora|waterzuiveringstablet|3
el mapa de senderos|wandelkaart|3|🗺️
el punto de partida|startpunt|2
el punto de llegada|eindpunt|2
el descanso|rustpauze|2
la subida|klim|2
la bajada|afdaling|2
el campamento base|basiskamp|3|🏕️
el cocinero del grupo|groepskok|3
la mula de carga|lastdier|3
el permiso de entrada|toegangsbewijs|3|🎫
la entrada al parque|parkentree|2
el horario de visita|openingstijden|2|🕘
el tour guiado|rondleiding|2
el idioma inglés|Engelse taal|2
el grupo pequeño|kleine groep|2
`};
LEX_RAW["stad2"] = { name: "Stad", draw: 1, t: `
el ayuntamiento|gemeentehuis|3
la municipalidad|gemeente (Peru)|3
la embajada|ambassade|2
el consulado|consulaat|3
el juzgado|rechtbank|3
la cárcel|gevangenis|3
el hotel de lujo|luxehotel|2|🏨
el rascacielos|wolkenkrabber|2|🏙️
el centro comercial|winkelcentrum|2|🏬
la galería comercial|winkelgalerij|3
la tienda de ropa|kledingwinkel|2|👚
la zapatería|schoenenwinkel|3|👞
la librería|boekhandel|2|📚
la joyería|juwelier|3|💍
la juguetería|speelgoedwinkel|3|🧸
la ferretería|bouwmarkt|3|🔨
la heladería|ijssalon|2|🍦
la pastelería|banketbakkerij|3|🍰
la carnicería|slagerij|3|🥩
la pescadería|viswinkel|3|🐟
la frutería|groenteboer|3|🍎
la bodega|buurtwinkeltje (Peru)|3
la pollería|kiprestaurant|3|🍗
la cevichería|cevicherestaurant|3
la picantería|eethuisje (Arequipa)|3
la chifa|Chinees restaurant (Peru)|3
la cantina|kantine / café|2
el hostal económico|goedkoop hostel|2
el parque de bomberos|brandweerkazerne|3|🚒
el paradero|bushalte (Peru)|2|🚏
la estación de buses|busstation|2|🚌
la ciclovía|fietspad|2|🚲
el puente peatonal|voetgangersbrug|3
el túnel|tunnel|2
la muralla|stadsmuur|3|🧱
la columna|zuil|3|🏛️
la cúpula|koepel|3
el campanario|klokkentoren|3|🔔
el claustro|kloostergang|3
el convento|klooster|2
el mercado central|centrale markt|2|🛒
la feria dominical|zondagsmarkt|3
el malecón|boulevard|2|🌊
el muelle|steiger|2
el faro de la costa|kustvuurtoren|3
la avenida principal|hoofdlaan|2
el barrio histórico|historische wijk|2
el casco antiguo|oude stad|2
la zona turística|toeristische zone|2
el cajero automático|pinautomaat|2|🏧
la casa de cambio|wisselkantoor|2|💱
el cambista|geldwisselaar|3
el locutorio|belwinkel|3|☎️
la cabina|hokje|3
el baño de pago|betaaltoilet|3|🚻
`};
LEX_RAW["huis2"] = { name: "Huis", draw: 1, t: `
la puerta principal|voordeur|2|🚪
la puerta trasera|achterdeur|3
el pasillo de la casa|gang|2
el patio|binnenplaats|2
la terraza del techo|dakterras|2
la piscina privada|privézwembad|3|🏊
la valla|hek|2
el portón|poort|3
el muro|tuinmuur|3
el suelo de madera|houten vloer|3
la baldosa|tegel|3
el azulejo|wandtegel|3
el grifo|kraan|2|🚰
el desagüe|afvoer|3
la tubería|leiding|3
el enchufe doble|dubbel stopcontact|3
el cable|kabel|2|🔌
la bombilla|gloeilamp|2|💡
la linterna frontal|hoofdlamp|3|🔦
la estufa de leña|houtkachel|3|🔥
la leña|brandhout|2|🪵
el fósforo|lucifer|2
el encendedor|aansteker|2
el extintor|brandblusser|3|🧯
la alarma|alarm|2|🚨
el detector de humo|rookmelder|3
la cerradura|slot|3|🔒
la mirilla|kijkgaatje|3
la persiana|rolluik|3
el mosquitero de cama|klamboe|3
el cojín|sierkussen|2
la colcha|sprei|3
la funda|hoes|3
el edredón|dekbed|2
la percha|kledinghanger|2
el cesto|mand|2|🧺
el tendedero|droogrek|3
la pinza de ropa|wasknijper|3
el detergente|wasmiddel|2
el lavavajillas|vaatwasser|3
la esponja|spons|2|🧽
el trapo|doekje|2
el balde|emmer (Peru)|2|🪣
el recogedor|blik (stoffer en blik)|3
el plumero|plumeau|3
el tacho de basura|vuilnisbak (Peru)|2|🗑️
el reciclaje|recycling|2|♻️
la maceta|bloempot|2|🪴
la regadera|gieter|2
la manguera|tuinslang|3
el cortacésped|grasmaaier|3
la pala|schep|2
el rastrillo|hark|3
la carretilla|kruiwagen|3
el taburete|krukje|2
la mecedora|schommelstoel|3
el sillón|fauteuil|2|🛋️
la mesa de centro|salontafel|3
la estantería de libros|boekenplank|2|📚
el escritorio pequeño|klein bureau|3
la lámpara de pie|staande lamp|3
el marco de fotos|fotolijst|2|🖼️
el calendario de pared|wandkalender|3|📅
el reloj de cocina|keukenklok|3
el tarro|pot (glas)|2|🫙
la lata|blikje|2|🥫
el abrelatas|blikopener|3
el colador de té|theezeefje|3
la bandeja|dienblad|2
el mantel|tafelkleed|2
la servilleta|servet|2
el palillo|tandenstoker|3
los palitos chinos|eetstokjes|2|🥢
`};
LEX_RAW["kleding2"] = { name: "Kleding", draw: 1, t: `
la chaqueta|jasje|2|🧥
el chaleco|bodywarmer|2|🦺
la parka|parka|2|🧥
el cortavientos|windjack|3
el pantalón de trekking|wandelbroek|3|👖
las mallas|legging|2
la camiseta térmica|thermoshirt|3
los calcetines de lana|wollen sokken|2|🧦
las chanclas|slippers|1|🩴
las pantuflas|pantoffels|2
el sombrero de paja|strohoed|2|👒
el pañuelo|zakdoek / doek|2
la bandana|bandana|2
el cuello polar|nekwarmer|3
las orejeras|oorwarmers|3
el delantal de cocina|keukenschort|3
el uniforme|uniform|2
el disfraz de llama|lamakostuum|3|🦙
el vestido de fiesta|feestjurk|2|👗
la blusa|bloes|2|👚
el chal|omslagdoek|3|🧣
la ruana|cape (Andes)|3
el lliclla|draagdoek (Andes)|3
la montera|Andeshoedje|3|👒
la faja|band (taille)|3
las medias|panty|2
el sujetador|beha|3
los calzoncillos|onderbroek|3
el gorro de lana|wollen muts|2|🧢
la capucha|capuchon|2
el cierre|rits (Peru)|3
el cordón|veter|2
la suela|zool|3
el tacón|hak|3|👠
la mancha|vlek|2
el agujero|gat|2
`};
LEX_RAW["lichaam2"] = { name: "Lichaam", draw: 1, t: `
el pelo largo|lang haar|2
el pelo corto|kort haar|2
la trenza|vlecht|2
la sonrisa|glimlach|1|😊
la mirada|blik|3
la voz|stem|2|🗣️
el grito|schreeuw|3
el susurro|gefluister|3
la nuca|achterhoofd|3
la mandíbula|kaak|3
la muela|kies|3|🦷
la pestaña|wimper|3
el párpado|ooglid|3
la pupila|pupil|3
el puño|vuist|2|✊
el pulgar|duim|2|👍
la palma|handpalm|2|🖐️
la cintura|taille|3
el pecho del pie|wreef|3
la planta del pie|voetzool|3
la pantorrilla|kuit|3
el muslo|dij|3
la rodilla raspada|geschaafde knie|3
el riñón|nier|3
el hígado|lever|3
el estómago lleno|volle maag|3
la respiración|ademhaling|2
el latido|hartslag|3|💓
el sudor|zweet|2|💦
la lágrima|traan|2|💧
el bostezo|geeuw|2|🥱
el estornudo|nies|2|🤧
el hipo|hik|2
la cicatriz|litteken|3
el tatuaje|tatoeage|2
la peca|sproet|3
el lunar|moedervlek|3
la arruga|rimpel|3
`};
LEX_RAW["mensen2"] = { name: "Mensen", draw: 1, t: `
el bisabuelo|overgrootvader|3
la bisabuela|overgrootmoeder|3
el nieto|kleinzoon|2
la nieta|kleindochter|2
el suegro|schoonvader|3
la suegra|schoonmoeder|3
el cuñado|zwager|3
la cuñada|schoonzus|3
el padrino|peetoom|3
la madrina|peettante|3
el gemelo|tweeling(broer)|3
el bebé recién nacido|pasgeboren baby|3|👶
el adolescente|tiener|2
el adulto|volwassene|2
el anciano|bejaarde|3|🧓
el compañero de viaje|reisgenoot|2
el mejor amigo|beste vriend|1
el conocido|kennis|3
el compatriota|landgenoot|3
el extranjero|buitenlander|2
el holandés|Nederlander|1|🇳🇱
el limeño|inwoner van Lima|3
el cusqueño|inwoner van Cusco|3
el arequipeño|inwoner van Arequipa|3
el campesino|boer (Andes)|2|🧑‍🌾
el comerciante|handelaar|3
el artesano|ambachtsman|2
la tejedora|weefster|3
el guía de montaña|berggids|2|🧗
el guardaparque|boswachter|3
el biólogo|bioloog|3
el arqueólogo|archeoloog|2
el historiador|historicus|3
el chef|chef-kok|1|🧑‍🍳
el barista|barista|2|☕
el recepcionista|receptionist|2|🛎️
el botones|piccolo|3
el taxista|taxichauffeur|2|🚕
el conductor de bus|buschauffeur|2|🚌
el maquinista|machinist|3|🚂
la azafata|stewardess|2|🧑‍✈️
el capitán|kapitein|2
el marinero|matroos|3|⚓
el médico de guardia|dienstdoende arts|3
el farmacéutico|apotheker|3|💊
el veterinario|dierenarts|2
el enfermero|verpleger|2
el psicólogo|psycholoog|3
el profesor de español|Spaanse leraar|2
el traductor|vertaler|2
el intérprete|tolk|3
el programador|programmeur|2|🧑‍💻
el diseñador|ontwerper|2
el electricista|elektricien|3
el fontanero|loodgieter|3
el jardinero|tuinman|2
el limpiador|schoonmaker|3
el vigilante|bewaker|3
el político|politicus|3
el presidente|president|2
el alcalde|burgemeester|3
el cura|priester|3
la monja|non|3
el monje|monnik|3
el ladrón|dief|2
el héroe|held|2
el ganador|winnaar|2|🏆
el perdedor|verliezer|3
el vecino ruidoso|lawaaierige buurman|3
el bailarín de tijeras|scharendanser|3
el músico callejero|straatmuzikant|3|🎶
el cuentacuentos|verhalenverteller|3
`};
LEX_RAW["doen2"] = { name: "Werkwoorden", draw: 1, t: `
acostarse|naar bed gaan|2|🛏️
bañarse|baden|2|🛁
peinarse|haren kammen|3
cepillarse los dientes|tanden poetsen|2|🪥
maquillarse|zich opmaken|3|💄
afeitarse|zich scheren|3
desayunar|ontbijten|1|🥐
almorzar|lunchen|1
cenar|avondeten|1|🍽️
merendar|een tussendoortje eten|3
pedir|bestellen / vragen|1
probar un plato|een gerecht proberen|2
compartir|delen|2
cortar el pan|brood snijden|2|🍞
calentar|opwarmen|2
enfriar|afkoelen|3
hervir agua|water koken|2
llenar|vullen|2
vaciar|legen|3
echar|gieten / gooien|2
guardar|bewaren|2
esconder|verstoppen|2
encontrarse|elkaar ontmoeten|2
conocerse|elkaar leren kennen|3
presentar|voorstellen|2
agradecer|bedanken|2|🙏
pedir perdón|sorry zeggen|2
felicitar|feliciteren|2|🎉
quedarse|blijven|2
alojarse|logeren|3
mudarse|verhuizen|3|📦
irse|vertrekken|2
partir|vertrekken (reis)|3
aterrizar|landen|2|🛬
despegar|opstijgen|2|🛫
embarcar|aan boord gaan|3
navegar|varen|2|⛵
bucear|duiken|2|🤿
flotar|drijven|3
hundirse|zinken|3
patinar|schaatsen|2|⛸️
esquiar|skiën|2|⛷️
pedalear|trappen (fiets)|3|🚴
trepar|klauteren|3|🧗
gatear|kruipen|3
arrastrar|slepen|3
levantar|optillen|2|🏋️
bajar la mochila|de rugzak afzetten|3|🎒
cargar la mochila|de rugzak dragen|2|🎒
empacar|inpakken|2|🧳
desempacar|uitpakken|3
olvidarse|vergeten|2
equivocarse|zich vergissen|3
acertar|goed raden|3|🎯
adivinar|raden|2|🤔
imaginar|zich voorstellen|2
inventar|uitvinden|3|💡
descubrir|ontdekken|2|🔍
explorar|verkennen|2|🧭
observar|observeren|2|🔭
fotografiar paisajes|landschappen fotograferen|3|📸
grabar|opnemen (video)|2|🎥
dibujar un mapa|een kaart tekenen|2|🗺️
colorear|inkleuren|2|🖍️
coser|naaien|3|🪡
tejer|breien / weven|2|🧶
sembrar|zaaien|3|🌱
cosechar|oogsten|3|🌾
regar|water geven|2
plantar|planten|2|🪴
alimentar|voeren|2
acariciar|aaien|2
montar|rijden (op dier)|2
ordeñar|melken|3|🐄
pescar truchas|forellen vangen|3|🎣
cazar|jagen|3
huir|vluchten|3
perseguir|achtervolgen|3
esconderse|zich verstoppen|2
gritar|schreeuwen|2|📢
susurrar|fluisteren|3|🤫
silbar|fluiten|3
aplaudir|klappen|2|👏
brindar|proosten|2|🥂
festejar|feesten|2|🎉
descansar un rato|even uitrusten|2
bostezar|gapen|2|🥱
roncar|snurken|2|😴
soñar despierto|dagdromen|3|💭
preocuparse|zich zorgen maken|3|😟
enojarse|boos worden|2|😠
calmarse|kalmeren|3
asustarse|schrikken|2|😱
enamorarse|verliefd worden|2|😍
casarse|trouwen|2|💒
divorciarse|scheiden|3
cumplir años|jarig zijn|2|🎂
envejecer|ouder worden|3
mejorar|verbeteren|2
empeorar|verslechteren|3
aumentar|toenemen|3|📈
disminuir|afnemen|3|📉
medir|meten|2|📏
pesar|wegen|2|⚖️
contar dinero|geld tellen|2|💵
ahorrar|sparen|2|🐷
gastar|uitgeven|2|💸
prestar|lenen (aan)|3
devolver|teruggeven|2
cambiar dinero|geld wisselen|2|💱
regatear|afdingen|2
reclamar|klagen (officieel)|3
firmar|ondertekenen|2|✍️
imprimir|printen|2|🖨️
escanear|scannen|3
enviar un mensaje|een bericht sturen|1|💬
contestar el teléfono|de telefoon opnemen|2|📞
colgar|ophangen|3
encender|aanzetten|2|💡
apagar|uitzetten|2
cargar el celular|de mobiel opladen|2|🔋
conectarse|verbinding maken|3|📶
descargar una app|een app downloaden|3|📲
buscar en internet|op internet zoeken|2|🔎
traducir|vertalen|2|🌐
deletrear|spellen|3|🔤
repetir|herhalen|1|🔁
practicar|oefenen|1
memorizar|uit het hoofd leren|3|🧠
corregir|verbeteren (fout)|3|✏️
`};
LEX_RAW["eigenschappen2"] = { name: "Eigenschappen", draw: 1, t: `
enorme|enorm|2
diminuto|piepklein|3
gigante|gigantisch|2
profundo|diep|2
plano|plat|2
empinado|steil|2|⛰️
curvo|krom|3
recto|recht|2
redondito|rondje|3
puntiagudo|puntig|3
afilado|scherp|3|🔪
liso|glad|2
áspero|ruw|3
peludo|harig|2
brillante|glanzend|2|✨
opaco|dof|3
transparente|doorzichtig|3
pegajoso|plakkerig|3
crujiente|knapperig|2
jugoso|sappig|2|🧃
maduro|rijp|2
verde (fruta)|onrijp|3
podrido|rot|3
quemado|aangebrand|2|🔥
crudo|rauw|2
cocido|gaar|3
congelado|bevroren|2|🧊
derretido|gesmolten|3
tibio de agua|lauw water|3
ruidosa|lawaaiig|3
silencioso|stil|2|🤫
cómodo|comfortabel|1
incómodo|oncomfortabel|2
práctico|handig|2
inútil|nutteloos|3
útil|nuttig|2
sencillo|eenvoudig|2
complicado|ingewikkeld|2
extraño|vreemd|2
conocido|bekend|2
desconocido|onbekend|3
tradicional|traditioneel|2
moderno|modern|1
antiguo|oud (lang geleden)|2
histórico|historisch|2|🏛️
sagrado|heilig|2
misterioso|mysterieus|2|🕵️
mágico|magisch|2|🪄
salvaje|wild|2
tierno|lief / zacht|2
amistoso|vriendelijk|2
generoso|gul|3
tacaño|gierig|3
honesto|eerlijk|2
mentiroso|leugenachtig|3
paciente|geduldig|2
impaciente|ongeduldig|3
curioso|nieuwsgierig|2|🧐
creativo|creatief|2|🎨
inteligente|slim|1|🧠
tonto|dom|2
gracioso|grappig|1|😆
serio|serieus|2
educado|beleefd|2
maleducado|onbeleefd|3
ordenado|netjes|2
desordenado|rommelig|2
puntual|op tijd|2|⏰
impuntual|altijd te laat|3
aventurero|avontuurlijk|2|🧗
deportista|sportief|2|🏃
hambriento|hongerig|2|😋
sediento|dorstig|3
satisfecho|voldaan|3
relajado|ontspannen|2|😌
estresado|gestrest|2|😫
agotado|uitgeput|3|😩
despierto|wakker|2
dormido|in slaap|2|😴
borracho|dronken|3|🥴
sobrio|nuchter|3
vivo|levend|2
muerto|dood|3
lleno de gente|vol mensen|3
solitario|eenzaam|3
juntos|samen|1|👫
solo|alleen|1
primero|eerste|1|🥇
último|laatste|2
siguiente|volgende|2
anterior|vorige|3
mismo|zelfde|2
diferente|anders|1
parecido|vergelijkbaar|3
favorito|favoriet|1|⭐
perfecto|perfect|1|💯
terrible|vreselijk|2
fantástico|fantastisch|1|🤩
horrible|afschuwelijk|2
espectacular|spectaculair|2
impresionante|indrukwekkend|2
inolvidable|onvergetelijk|2
`};
LEX_RAW["dingen2"] = { name: "Dingen", draw: 1, t: `
el abanico|waaier|3
la antena|antenne|3|📡
el arco iris de papel|papieren regenboog|3
el álbum|album|2
la almohadilla|kussentje|3
el ancla pequeña|ankertje|3
el anillo de oro|gouden ring|2|💍
la armónica|mondharmonica|3
la bolsa de dormir|slaapzak|3
la bola de cristal|glazen bol|3|🔮
la bombilla de colores|gekleurd lampje|3
la brújula antigua|oud kompas|3|🧭
la caja fuerte|kluis|3
la caja de cartón|kartonnen doos|2|📦
el calendario de bolsillo|zakagenda|3
la campanita|belletje|3|🔔
el candelabro|kandelaar|3|🕯️
el carrito de juguete|speelgoedautootje|2|🚗
la cartera|tas (schooltas)|2|💼
el cepillo|borstel|2
el cinturón de cuero|leren riem|3
la cinta métrica|meetlint|3|📏
el clip|paperclip|2|📎
la cometa de papel|papieren vlieger|3|🪁
el cubo de Rubik|Rubiks kubus|2
la cuchilla|mesje|3
el dardo|dartpijl|3|🎯
el disco|plaat (muziek)|2|💿
el espejo de mano|handspiegel|3|🪞
la esponja de baño|badspons|3|🧽
el estuche|etui|2
la etiqueta|etiket|2|🏷️
el florero de barro|lemen vaas|3|🏺
el frasco|flesje|2|🧪
la goma|elastiekje / gum|2
la grapadora|nietmachine|3
el guante de cocina|ovenwant|3
la hamaca de playa|strandhangmat|3
la herramienta|gereedschap|2|🧰
el hilo de lana|wollen draad|3|🧶
la jaula|kooi|2
el juego de llaves|sleutelbos|2|🔑
la lámpara de aceite|olielamp|3|🪔
el lazo|strik|2|🎀
la lente|lens|3
la libreta de viaje|reisdagboek|2|📔
la llave del candado|sleutel van het slot|3|🔑
la maleta pequeña|kleine koffer|2|🧳
el marcador|stift|2|🖍️
la medalla de oro|gouden medaille|2|🥇
la moneda antigua|oude munt|3|🪙
el muñeco de nieve|sneeuwpop|2|⛄
el oso de peluche|teddybeer|1|🧸
el palo|stok|2
el paraguas roto|kapotte paraplu|3|☂️
el pasaporte vencido|verlopen paspoort|3
el peine de madera|houten kam|3
el peluche|knuffel|1|🧸
la percha de madera|houten hanger|3
la piñata|piñata|2|🪅
el pincel|penseel|2|🖌️
la pipa|pijp|3
el plato de cerámica|keramieken bord|3|🍽️
la pluma de escribir|vulpen|3|🖋️
la radio portátil|draagbare radio|3|📻
el recuerdo de Perú|souvenir uit Peru|2
el reloj de arena|zandloper|2|⌛
la sábana blanca|wit laken|3
el sacacorchos|kurkentrekker|3|🍾
el sello|postzegel / stempel|2|📮
la silla plegable|klapstoel|3
la sombrilla de playa|strandparasol|2|⛱️
el termo|thermosfles|2
la tijera de uñas|nagelschaartje|3|✂️
el tren de juguete|speelgoedtrein|2|🚂
la trompeta de juguete|speelgoedtrompet|3|🎺
el vaso de plástico|plastic beker|2|🥤
la vela de cumpleaños|verjaardagskaarsje|2|🕯️
el yoyó|jojo|2|🪀
`};
LEX_RAW["vrijetijd2"] = { name: "Vrije tijd", draw: 1, t: `
el pasatiempo|hobby|2
la afición|liefhebberij|3
el karaoke|karaoke|1|🎤
la fiesta de cumpleaños|verjaardagsfeest|1|🎂
la boda|bruiloft|2|💒
la reunión familiar|familiebijeenkomst|3|👪
la cita|afspraak / date|2|💑
el museo de arte|kunstmuseum|2|🖼️
la exposición|tentoonstelling|2
el espectáculo|show|2|🎭
el circo|circus|1|🎪
el mago del circo|circusgoochelaar|3|🎩
la feria de comida|eetfestival|3
el desfile|optocht|2
los fuegos artificiales|vuurwerk|2|🎆
la procesión|processie|3
el carnaval|carnaval|1|🎭
la peña|muziekavond (Peru)|3|🎶
la salsa (baile)|salsa (dans)|2|💃
el vals|wals|3
el tango|tango|2
la cumbia|cumbia|2
el rock|rock|1|🎸
el pop|pop|1
el jazz|jazz|2|🎷
la ópera|opera|2
el coro|koor|3
la orquesta|orkest|2|🎻
la banda|band|1|🥁
el disco nuevo|nieuw album|3|💿
la entrada de cine|bioscoopkaartje|2|🎟️
el estreno|première|3
la película de terror|horrorfilm|2|👻
la comedia|komedie|2|😂
el documental|documentaire|2
los dibujos animados|tekenfilm|2
el cómic|stripboek|2|💬
la poesía|poëzie|3
el poema|gedicht|2
el teatro de títeres|poppenkast|3
el juego de cartas|kaartspel|2|🃏
el dominó|domino|2|🁫
las damas|dammen|3
el bingo|bingo|1
la lotería|loterij|2|🎰
el futbolín|tafelvoetbal|3|⚽
el billar|biljart|2|🎱
los bolos|bowlen|2|🎳
el voleibol de playa|beachvolleybal|2|🏐
la caminata nocturna|nachtwandeling|3|🌙
el baño de sol|zonnebad|2|☀️
la siesta en la hamaca|dutje in de hangmat|3
el masaje de pies|voetmassage|3|🦶
la meditación|meditatie|2|🧘
el pilates|pilates|2
la carrera|hardloopwedstrijd|2|🏃
la maratón|marathon|2
el triatlón|triatlon|3
el remo|roeien|3|🚣
la pesca deportiva|sportvissen|3|🎣
el skate|skaten|2|🛹
el patinaje|schaatsen|2|⛸️
el paracaidismo|parachutespringen|3|🪂
el puenting|bungeejumpen|3
el kitesurf|kitesurfen|3
la equitación|paardrijden|3|🏇
`};
LEX_RAW["school2"] = { name: "School & werk", draw: 1, t: `
el colegio|middelbare school|2|🏫
el jardín de niños|kleuterschool|3
la clase de español|Spaanse les|1
el horario de clases|lesrooster|3
el compañero de clase|klasgenoot|2
la mochila de libros|boekentas|3|🎒
el libro de texto|lesboek|2|📘
el bolígrafo azul|blauwe pen|2|🖊️
el lápiz de color|kleurpotlood|2|🖍️
la calculadora|rekenmachine|2|🧮
el sacapuntas|puntenslijper|3
el pegamento en barra|lijmstift|3
la nota final|eindcijfer|3
el aprobado|voldoende|3|✅
el suspenso|onvoldoende|3
el diploma|diploma|2|🎓
la graduación|diploma-uitreiking|3|🎓
la beca|beurs (studie)|3
la oficina en casa|thuiskantoor|3|🏠
la videollamada|videogesprek|2|📹
el portátil|laptop|2|💻
la contraseña del wifi|wifiwachtwoord|2|📶
el cargador del portátil|laptoplader|3|🔌
la impresora de oficina|kantoorprinter|3|🖨️
el contrato|contract|2|📄
la firma|handtekening|2|✍️
el sello de la empresa|bedrijfsstempel|3
la tarjeta de visita|visitekaartje|3|📇
el horario flexible|flexibele werktijden|3
el día libre|vrije dag|2|🏖️
las horas extra|overuren|3
el ascenso|promotie|3|📈
el equipo de trabajo|werkteam|2
la tarea pendiente|openstaande taak|3|📌
la lista de tareas|takenlijst|2|📝
la agenda|agenda|2|📅
el almuerzo de trabajo|werklunch|3
`};
LEX_RAW["gevoel2"] = { name: "Gevoel & praten", draw: 1, t: `
la emoción|emotie|2
el cariño|genegenheid|2|🥰
la ternura|tederheid|3
la nostalgia|heimwee|3
la esperanza|hoop|2|🌈
la confianza|vertrouwen|2|🤝
la duda|twijfel|2|🤔
la curiosidad|nieuwsgierigheid|2|🧐
el entusiasmo|enthousiasme|2|🤩
el cansancio|vermoeidheid|2|😩
el aburrimiento|verveling|2|🥱
el enojo|boosheid|2|😠
la calma|rust|2|😌
la paz|vrede|2|☮️
el orgullo|trots|3
la gratitud|dankbaarheid|3|🙏
el asombro|verwondering|3|😮
la ilusión|verwachting / droom|3|✨
el humor|humor|2|😄
el estrés|stress|2|😫
¿qué tal?|hoe gaat het?|1
¿cómo te llamas?|hoe heet je?|1
mucho gusto|aangenaam|1|🤝
hasta luego|tot ziens|1|👋
hasta mañana|tot morgen|1
buenos días|goedemorgen|1|🌅
buenas tardes|goedemiddag|1
buenas noches|goedenavond / welterusten|1|🌙
¿cuánto cuesta?|hoeveel kost het?|1|💰
¿dónde está?|waar is het?|1|📍
no entiendo|ik begrijp het niet|1|🤷
más despacio|langzamer alstublieft|1|🐢
otra vez|nog een keer|1|🔁
¡qué bien!|wat fijn!|1|😊
¡qué pena!|wat zonde!|2
¡qué miedo!|wat eng!|2|😨
¡qué frío!|wat koud!|1|🥶
¡qué calor!|wat warm!|1|🥵
¡qué sorpresa!|wat een verrassing!|2|🎉
¡no puede ser!|dat kan niet waar zijn!|2|😲
¡ojalá!|was het maar zo!|2|🤞
¡suerte!|succes!|1|🍀
¡buena idea!|goed idee!|1|💡
¡claro que sí!|natuurlijk wel!|1
¡para nada!|helemaal niet!|2
¡me encanta!|ik vind het geweldig!|1|😍
¡está buenazo!|heel lekker! (Peru)|3|😋
¡asu!|tjonge! (Peru)|3|😮
¡chamba!|werk! (Peru)|3
¡habla!|hoi! (Peru)|3|👋
`};
LEX_RAW["winkelen2"] = { name: "Winkelen", draw: 1, t: `
el precio fijo de la tienda|vaste prijs|3
el producto|product|2
la marca peruana|Peruaans merk|3
el envase|verpakking|3
la caja de huevos|eierdoos|3|🥚
la botella retornable|statiegeldfles|3
la bolsa reutilizable|herbruikbare tas|3|🛍️
el ticket de compra|kassabon|2|🧾
la devolución|retour|3
el cambio de talla|ruilen (maat)|3
el cajero (persona)|caissière|2
la cola en la caja|rij bij de kassa|3
el precio por kilo|kiloprijs|3|⚖️
la balanza|weegschaal|2|⚖️
el puesto de jugos|sapkraam|2|🧃
el puesto de flores|bloemenkraam|3|💐
el artesano del mercado|marktambachtsman|3
el regalo para la familia|cadeau voor familie|3|🎁
la alpaca bebé|babyalpacawol|3|🧶
la lana de alpaca|alpacawol|2|🧶
la chompa de alpaca|alpacatrui|2|🧶
el tapiz|wandkleed|3
la cerámica pintada|beschilderd aardewerk|3|🏺
la joya de plata|zilveren sieraad|2|💍
el retablo|retablo (kijkkastje)|3
el muñeco de trapo|lappenpop|3|🪆
`};
LEX_RAW["tijd2"] = { name: "Tijd", draw: 1, t: `
la madrugada|vroege ochtend (nacht)|2|🌌
el amanecer temprano|vroege ochtendgloren|3
la hora punta|spits|3
el cuarto de hora|kwartier|2
la media hora|half uur|1|🕧
el reloj despertador|wekker|2|⏰
el plazo|termijn|3
el futuro|toekomst|2|🔮
el pasado|verleden|2
el presente|heden|2
la década|decennium|3
el milenio|millennium|3
el momento|moment|1
la temporada alta|hoogseizoen|3
la temporada baja|laagseizoen|3
el feriado largo|lang weekend|3
la víspera|vooravond|3
el aniversario|jubileum|2|🎉
la Nochevieja|oudejaarsavond|2|🎆
el Año Nuevo|nieuwjaar|1|🎉
`};
LEX_RAW["geografie2"] = { name: "Aardrijkskunde", draw: 1, t: `
Lima|Lima|1
Cusco|Cusco|1
Arequipa|Arequipa|1
Puno|Puno|2
Iquitos|Iquitos|2
Trujillo|Trujillo|2
Nazca|Nazca|2
Ica|Ica|2
Bogotá|Bogota|1
Quito|Quito|1
La Paz|La Paz|1
Santiago de Chile|Santiago|1
Buenos Aires|Buenos Aires|1
Montevideo|Montevideo|2
Caracas|Caracas|2
Ciudad de México|Mexico-Stad|1
La Habana|Havana|2
Madrid|Madrid|1
Barcelona|Barcelona|1
Ámsterdam|Amsterdam|1
Londres|Londen|1
París|Parijs|1
Roma|Rome|1
Berlín|Berlijn|1
Nueva York|New York|1
Portugal|Portugal|1|🇵🇹
Grecia|Griekenland|1|🇬🇷
Suiza|Zwitserland|1|🇨🇭
Suecia|Zweden|1|🇸🇪
Noruega|Noorwegen|1|🇳🇴
Dinamarca|Denemarken|1|🇩🇰
Rusia|Rusland|1|🇷🇺
Turquía|Turkije|1|🇹🇷
Egipto|Egypte|1|🇪🇬
Marruecos|Marokko|1|🇲🇦
Sudáfrica|Zuid-Afrika|1|🇿🇦
India|India|1|🇮🇳
Australia|Australië|1|🇦🇺
Nueva Zelanda|Nieuw-Zeeland|2|🇳🇿
Canadá|Canada|1|🇨🇦
Costa Rica|Costa Rica|1|🇨🇷
Panamá|Panama|1|🇵🇦
Guatemala|Guatemala|1|🇬🇹
Irlanda|Ierland|1|🇮🇪
Escocia|Schotland|2
Polonia|Polen|1|🇵🇱
Corea del Sur|Zuid-Korea|2|🇰🇷
Tailandia|Thailand|1|🇹🇭
Islandia|IJsland|2|🇮🇸
`};
LEX_RAW["techniek"] = { name: "Techniek", draw: 1, t: `
el internet|internet|1|🌐
la red social|sociaal netwerk|2
la aplicación|app|1|📲
el mensaje|bericht|1|💬
el correo de voz|voicemail|3
la llamada perdida|gemiste oproep|3|📵
la pantalla táctil|touchscreen|3
la tecla|toets|2
el ratón inalámbrico|draadloze muis|3
el teclado español|Spaans toetsenbord|3|⌨️
la memoria|geheugen|2|🧠
la nube digital|de cloud|3|☁️
el archivo adjunto|bijlage|3|📎
la descarga|download|2
la actualización|update|2|🔄
la batería baja|lege batterij|2|🪫
el modo avión|vliegtuigmodus|2|✈️
el GPS|gps|1|📍
el código|code|2
el usuario|gebruiker|2|👤
la cuenta de correo|e-mailaccount|3|📧
la foto de perfil|profielfoto|2|🤳
el video|video|1|📹
el audio|geluidsbestand|2|🔊
el altavoz|luidspreker|2|🔊
el micrófono|microfoon|2|🎙️
los auriculares inalámbricos|draadloze oordopjes|3|🎧
la consola|spelcomputer|2|🎮
la realidad virtual|virtual reality|3|🥽
la inteligencia artificial|kunstmatige intelligentie|2|🤖
el enchufe universal|wereldstekker|3|🔌
el adaptador|adapter|2|🔌
la linterna del celular|zaklamp van de mobiel|3|🔦
el cable USB|USB-kabel|2|🔌
la memoria USB|USB-stick|2|💾
la tarjeta SIM|simkaart|2
los datos móviles|mobiele data|2|📶
la señal débil|zwak signaal|3|📶
el código QR|QR-code|2
el pago con celular|betalen met de mobiel|3|📱
`};

LEX_RAW["dieren3"] = { name: "Dieren", draw: 1, t: `
el gusano de seda|zijderups|3
el escarabajo|kever|2|🪲
la cigarra|cicade|3
la abeja reina|bijenkoningin|3|🐝
la colmena|bijenkorf|2
el hormiguero|mierenhoop|3
la telaraña|spinnenweb|2|🕸️
el capullo|cocon|3
la mariposa monarca|monarchvlinder|3|🦋
el pez globo|kogelvis|3|🐡
el caballo de carreras|renpaard|3|🐎
el perro salchicha|teckel|3|🐕
el gato negro|zwarte kat|2|🐈‍⬛
la vaca lechera|melkkoe|3|🐄
el cerdito|biggetje|2|🐖
el patito|eendje|2|🐤
el conejo blanco|wit konijn|2|🐇
la tortuguita|schildpadje|3|🐢
el lobo gris|grijze wolf|3|🐺
el oso negro|zwarte beer|3|🐻
el koala dormido|slapende koala|3|🐨
el panda rojo|rode panda|3
el tigre blanco|witte tijger|3|🐅
la leona|leeuwin|2|🦁
la elefanta|olifantenkoe|3|🐘
el pájaro bobo|jan-van-gent|3
el halcón peregrino|slechtvalk|3
el zopilote|gier (Midden-Amerika)|3
el águila calva|Amerikaanse zeearend|3|🦅
la vicuña bebé|vicuñajong|3
el cóndor joven|jonge condor|3
`};
LEX_RAW["eten3"] = { name: "Eten", draw: 1, t: `
el pan dulce|zoet brood|2
el bollo|bolletje|2
el sándwich de queso|kaasbroodje|2|🥪
la ensalada de frutas|fruitsalade|2|🍓
la sopa de verduras|groentesoep|2|🥕
la crema de calabaza|pompoensoep|3|🎃
el arroz con mariscos|rijst met zeevruchten|3|🦐
el pescado frito|gebakken vis|2|🐟
la carne a la parrilla|gegrild vlees|2|🥩
el pollo al horno|kip uit de oven|2|🍗
la costilla|spareribs|2
el salchichón|droge worst|3
el queso andino|Andeskaas|3|🧀
la mantequilla de maní|pindakaas|2|🥜
el chocolate con leche|melkchocolade|2|🍫
el chocolate amargo|pure chocolade|3|🍫
la galleta de avena|havermoutkoekje|3|🍪
el pan de banana|bananenbrood|3|🍌
el pastel de manzana|appeltaart|2|🥧
la tarta de limón|citroentaart|3|🍋
el helado de lúcuma|lúcuma-ijs|3|🍦
el helado de chocolate|chocolade-ijs|2|🍦
el jugo de papaya|papajasap|2|🧃
el jugo de piña|ananassap|2|🍍
la limonada frozen|ijslimonade|3|🍋
el té helado|ijsthee|2|🧊
la sopa instantánea|instantsoep|3|🍜
las galletas saladas|zoute crackers|3
el arroz integral|zilvervliesrijst|3|🍚
los fideos con salsa|pasta met saus|2|🍝
el huevo pasado|zachtgekookt ei|3|🥚
la naranja jugosa|sappige sinaasappel|3|🍊
la manzana verde|groene appel|2|🍏
la uva pasa|rozijn|3
el higo|vijg|3
la ciruela|pruim|3
la mora|braam|3
la toronja|grapefruit|3
la guayaba|guave|3
la pitahaya|drakenvrucht|3|🐉
el aguaymanto|goudbes|3
la carambola|stervrucht|3|⭐
`};
LEX_RAW["stad3"] = { name: "Stad", draw: 1, t: `
el andén del tren|treinperron|3
la escalera del metro|metrotrap|3
la fuente de agua|drinkfontein|3|⛲
el banco del parque|parkbankje|2
la cabina telefónica|telefooncel|3|☎️
el buzón rojo|rode brievenbus|3|📮
el kiosco de periódicos|krantenkiosk|3|📰
la terminal de buses|busterminal|2|🚌
la plaza de toros|arena (stieren)|3
la iglesia colonial|koloniale kerk|3|⛪
el mercado de flores|bloemenmarkt|3|💐
el centro de salud|gezondheidscentrum|3|🏥
el gimnasio municipal|gemeentelijke sporthal|3
la cancha de fútbol|voetbalveld|2|⚽
el jardín botánico|botanische tuin|3|🌺
el acuario|aquarium|2|🐠
el planetario|planetarium|3|🪐
la sala de conciertos|concertzaal|3|🎼
la pista de baile|dansvloer|2|💃
la azotea|dakterras|3
`};
LEX_RAW["huis3"] = { name: "Huis", draw: 1, t: `
la cama de agua|waterbed|3
la litera|stapelbed|2|🛏️
el sofá cama|slaapbank|3|🛋️
el estante|plank|2
la repisa|richel|3
el clóset|inloopkast|3
el baúl|koffer (kist)|3
el espejo grande|grote spiegel|2|🪞
la alfombra persa|Perzisch tapijt|3
el radiador|radiator|3
el calentador|boiler|3
el interfono|intercom|3
el felpudo|deurmat|3
la cortina de ducha|douchegordijn|3|🚿
el jabón líquido|vloeibare zeep|2|🧴
el cepillo de pelo|haarborstel|2
la crema dental|tandpasta (Peru)|2|🪥
el hilo dental|floss|3
la balanza de baño|personenweegschaal|3|⚖️
el botiquín de casa|medicijnkastje|3|🩹
`};
LEX_RAW["dingen3"] = { name: "Dingen", draw: 1, t: `
el arcoíris de colores|bonte regenboog|3|🌈
la bola de nieve|sneeuwbal|2|❄️
la burbuja|zeepbel|2|🫧
el castillo de naipes|kaartenhuis|3|🃏
el cofre del tesoro|schatkist|2|💰
el cohete de juguete|speelgoedraket|3|🚀
la corona de flores|bloemenkrans|3|💐
el escudo de armas|wapenschild|3|🛡️
la estrella fugaz|vallende ster|2|🌠
el farolillo|lampion|3|🏮
el flotador|zwemband|2|🛟
la guirnalda|slinger|3|🎊
el imán de nevera|koelkastmagneet|3|🧲
el juego de té|theeservies|3|🫖
la lámpara de lava|lavalamp|3
el molinillo|molentje|3
el muñeco de madera|houten pop|3|🪆
el papel de regalo|cadeaupapier|2|🎁
la pelota de tenis|tennisbal|2|🎾
el pez de papel|papieren vis|3
el rompecabezas de madera|houten puzzel|3|🧩
el sombrero de copa|hoge hoed|3|🎩
el trompo|tol|2
la varita mágica|toverstaf|2|🪄
el violín de juguete|speelgoedviool|3|🎻
el zapato de cristal|glazen muiltje|3|👠
el avión de papel|papieren vliegtuig|2|✈️
el barco de papel|papieren bootje|2|⛵
el globo terráqueo|wereldbol|2|🌍
la tienda de juguetes|speelgoedwinkel|3|🧸
`};
LEX_RAW["doen3"] = { name: "Werkwoorden", draw: 1, t: `
abrocharse|vastmaken|3
desabrochar|losmaken|3
atar|vastbinden|2|🪢
desatar|losmaken (knoop)|3
doblar|vouwen / afslaan|2
girar|draaien|2|🔄
voltear|omdraaien|3
empujar la puerta|de deur openduwen|3|🚪
tocar la puerta|op de deur kloppen|2|🚪
tocar el timbre|aanbellen|2|🛎️
subir la escalera|de trap op gaan|2
bajar del bus|uit de bus stappen|2|🚌
subir al tren|in de trein stappen|2|🚆
hacer cola|in de rij staan|2
hacer fotos|foto's maken|1|📸
hacer la maleta|de koffer pakken|2|🧳
hacer deporte|sporten|1|🏃
hacer una pausa|pauze nemen|2|☕
tomar el sol|zonnen|2|☀️
tomar un taxi|een taxi nemen|1|🚕
tomar una foto|een foto maken|1|📷
dar un paseo|een wandeling maken|2|🚶
dar las gracias|bedanken|1|🙏
tener hambre|honger hebben|1|😋
tener sed|dorst hebben|1|💧
tener frío|het koud hebben|1|🥶
tener calor|het warm hebben|1|🥵
tener sueño|slaap hebben|1|😴
tener miedo|bang zijn|1|😨
tener prisa|haast hebben|2|🏃
tener suerte|geluk hebben|2|🍀
tener razón|gelijk hebben|2
ir de compras|winkelen|1|🛍️
ir a pie|lopen (te voet)|2|🚶
ir en bus|met de bus gaan|1|🚌
irse a dormir|gaan slapen|2|😴
ponerse la chaqueta|de jas aantrekken|2|🧥
quitarse los zapatos|de schoenen uittrekken|2|👟
sacar dinero|geld pinnen|2|🏧
pagar con tarjeta|met de pas betalen|2|💳
pedir la cuenta|om de rekening vragen|1|🧾
dejar propina|fooi geven|2|💰
reservar una mesa|een tafel reserveren|2|🍽️
probarse ropa|kleding passen|2|👗
llenar el formulario|het formulier invullen|3|📝
mostrar el pasaporte|het paspoort laten zien|2|🛂
perder el bus|de bus missen|2|🚌
`};
LEX_RAW["eigenschappen3"] = { name: "Eigenschappen", draw: 1, t: `
nublado y frío|bewolkt en koud|3
lluvioso y gris|regenachtig en grijs|3
soleado y caliente|zonnig en heet|3
muy alto|heel hoog|1
muy lejos|heel ver|1
muy cerca|heel dichtbij|1
demasiado caro|te duur|2|💸
bastante bien|best goed|2
más o menos bien|redelijk|2
casi listo|bijna klaar|2
recién hecho|vers gemaakt|3
hecho a mano|handgemaakt|2|🧶
de segunda mano|tweedehands|3
a prueba de agua|waterdicht|3|💧
sin gluten|glutenvrij|3
sin azúcar|suikervrij|2
bajo en sal|zoutarm|3
de temporada|seizoensgebonden|3
gratis|gratis|1|🆓
incluido|inbegrepen|2
`};

/* ---------- woordenbank uitpakken en koppelen aan de spellen ---------- */
const LEX = [];
for (const [cat0, c] of Object.entries(LEX_RAW)) { const cat = cat0.replace(/[23]$/, ""); c.t.trim().split("\n").forEach(l => { const [es, nl, lv, em] = l.split("|"); if (es && nl) LEX.push({ es: es.trim(), nl: nl.trim(), lv: +lv || 2, em: (em || "").trim(), cat, draw: c.draw }); }); }
const lexArt = s => s.replace(/^(el|la|los|las|un|una)\s+/i, "");
const lexPlain = s => !/[()¡!¿?/]/.test(s);
(function () {
  const add = (obj, key, name, items, keyf) => { if (!obj[key]) obj[key] = { name, w: [] }; const seen = new Set(obj[key].w.map(keyf)); items.forEach(it => { const k = keyf(it); if (!seen.has(k)) { seen.add(k); obj[key].w.push(it); } }); };
  /* Woorden uitleggen */
  const WMAP = { dieren: "natuur", natuur: "natuur", weer: "natuur", eten: "eten", drinken: "eten", keuken: "eten", reizen: "reizen", voertuigen: "reizen", stad: "stad", winkelen: "stad", techniek: "spullen", huis: "spullen", dingen: "spullen", kleding: "spullen", mensen: "mensen", lichaam: "mensen", gezondheid: "mensen", gevoel: "mensen", doen: "doen", eigenschappen: "eigen", tijd: "eigen", vrijetijd: "vrij", school: "vrij", peru: "peru", geografie: "zam" };
  const WNAMES = { spullen: "Huis & spullen", eigen: "Eigenschappen & tijd", vrij: "Vrije tijd & school" };
  if (WORDS_ED.doen) WORDS_ED.doen.name = "Werkwoorden";
  if (WORDS_ED.zam) WORDS_ED.zam.name = "Landen & aardrijkskunde";
  LEX.filter(x => lexPlain(x.es)).forEach(x => add(WORDS_ED, WMAP[x.cat] || "spullen", WNAMES[WMAP[x.cat]] || x.cat, [[x.es, x.nl]], w => w[0].toLowerCase()));
  /* Wie ben ik? alleen zelfstandige naamwoorden */
  const HMAP = { dieren: "dieren", eten: "eten", drinken: "eten", keuken: "eten", stad: "plekken", natuur: "plekken", geografie: "plekken", peru: "plekken", huis: "dingen", dingen: "dingen", kleding: "dingen", techniek: "dingen", voertuigen: "dingen", reizen: "dingen", vrijetijd: "dingen", school: "dingen", mensen: "beroepen" };
  LEX.filter(x => HMAP[x.cat] && lexPlain(x.es) && (/^(el|la|los|las)\s/.test(x.es) || x.cat === "geografie")).forEach(x => add(WHO_ED, HMAP[x.cat], HMAP[x.cat] === "beroepen" ? "Mensen & beroepen" : HMAP[x.cat], [[x.es, x.nl]], w => w[0].toLowerCase()));
  /* Nederlands galgje en tekenen: losse Nederlandse woorden */
  const NMAP = { dieren: "dieren", eten: "eten", drinken: "eten", keuken: "eten", reizen: "reizen", voertuigen: "reizen", natuur: "natuur", weer: "natuur", geografie: "natuur", dingen: "dingen", huis: "dingen", kleding: "dingen", vrijetijd: "dingen", school: "dingen", winkelen: "dingen", stad: "stad", mensen: "mensen", lichaam: "mensen" };
  LEX.filter(x => NMAP[x.cat] && /^[a-zà-ÿ]{3,14}$/i.test(x.nl) && x.nl === x.nl.toLowerCase()).forEach(x => add(NL_WORDS, NMAP[x.cat], { stad: "Stad", mensen: "Mensen & lichaam" }[NMAP[x.cat]] || NMAP[x.cat], [[x.nl, x.em]], w => w[0]));
  /* Spaans voor beginners: drie niveaus */
  const LV = { 1: "makkelijk", 2: "normaal", 3: "moeilijk" };
  const have = new Set(Object.values(ES_BASIC).flat().map(x => x[0]));
  LEX.filter(x => lexPlain(x.es) && lexPlain(x.nl)).forEach(x => { const w = lexArt(x.es); if (w.split(" ").length > 2 || have.has(w) || !/^[a-záéíóúüñ ]+$/i.test(w)) return; have.add(w); ES_BASIC[LV[x.lv]].push([w, x.nl, x.em]); });
})();

/* ---------- extra Nederlandse woorden voor Galgje en Tekenen ---------- */
(function () {
  const NLX = {
    dieren: "aardvarken bever bidsprinkhaan blauwvinvis bosuil buizerd dassenburcht eekhoorntje ekster everzwijn fazant flamingo fret gems gier gnoe goudvis grizzlybeer haai hagedis hamster hazewindhond hert hommel hyena ijsvogel inktvis jaguar kameleon kangoeroe karper kat kievit koala kolibrie konijn kraai kreeft krokodil kwal lama libel lieveheersbeestje luipaard marmot meerkoet merel miereneter mol mug muis neushoorn nijlpaard ooievaar orang-oetan otter panter papegaai pauw pelikaan pinguin poema poes puppy rat reiger rendier rog rups salamander schildpad schorpioen slak slang specht spin sprinkhaan steenbok stokstaartje struisvogel tapir tijger tor toekan uil valk varken vink vis vleermuis vlieg vlinder vos walrus wasbeer wesp wolf worm zalm zebra zeehond zeepaardje zeester zwaan zwaluw",
    eten: "aardbei abrikoos amandel ananas appel appelmoes artisjok asperge aubergine augurk avocado banaan bami bes biefstuk biet bloemkool bonbon boon boterham braam broccoli brood broodje cake champignon chips chocola citroen courgette croissant dadel doperwt drop druif erwtensoep framboos friet garnaal gehakt gember gourmet griesmeel hagelslag ham haring honing hutspot ijsje jam kaas kaneel kers kip kipnuggets knakworst knoflook koekje kokos komkommer kroket lasagne limoen linzen loempia macaroni mandarijn mango meloen mosselen muesli nootjes oesters olijf omelet ontbijtkoek paprika pannenkoek pasta patat peer pepernoot perzik peterselie pindakaas pizza pompoen popcorn prei pudding radijs rijst rozijn salade saucijs selderij sinaasappel soep spaghetti spek spinazie spruitjes stamppot stroopwafel suikerspin taart tomaat tosti uitsmijter vanille vla wafel walnoot watermeloen wortel yoghurt zalm zuurkool",
    reizen: "autobus bagage boot bushalte camping caravan douane fiets gids hangmat helikopter hotel jacht kaartje kano kompas koffer landkaart luchthaven metro motor paspoort perron raket reisgids rugzak rondvaart scooter skilift slaapzak snelweg souvenir station stoomtrein strandstoel taxi tent tolweg tram trein trekking veerboot verrekijker vliegtuig vliegveld wandelschoen zeilboot zonnebril zonnebrand zwemvest",
    natuur: "akker bergtop beek berk bloesem bos branding dauw donder duin eik eiland gletsjer grot hagel heide heuvel horizon ijsberg kust klif kreek lavendel meer modder mos noorderlicht oase oceaan orkaan paddenstoel palmboom plas poel polder regenboog rivier rots savanne schelp sloot sneeuwvlok steen storm strand tornado tulp vallei varen veld vulkaan waterval weiland wind woestijn zandbank zonnestraal zee",
    dingen: "aansteker accordeon agenda armband ballon bezem bijl blokfluit boekenkast boor borstel bril cadeau camera dobbelsteen dominosteen emmer fluitje fototoestel gitaar glijbaan gum hamer handschoen harmonica helm horloge jojo kaars kam kandelaar kapstok klok knikker koptelefoon kraan krijt kussen ladder lamp lantaarn liniaal loep magneet microfoon mes naald nietmachine paraplu penseel piano plakband portemonnee potlood puzzel radio rekenmachine rolschaats schaar schep schommel skateboard sleutel spiegel stoel stofzuiger strijkijzer tafel tandenborstel telefoon televisie theepot tol trampoline trommel trompet vergiet vork vlieger wekker zaklamp zeef zeep",
    stad: "apotheek bakkerij bank bibliotheek bioscoop brandweer brug camping dierentuin fabriek fontein gemeentehuis gevangenis haven hospitaal kasteel kathedraal kerk kermis kiosk kroeg lantaarnpaal markt molen museum paleis park parkeerplaats plein politiebureau postkantoor pretpark restaurant rotonde school snackbar stadion standbeeld stoplicht supermarkt theater toren tunnel universiteit vuurtoren winkelcentrum zebrapad ziekenhuis zwembad",
    sport: "badminton basketbal bokshandschoen doelpunt estafette fietsbel finish golfbal handbal hardlopen hockey honkbal judo kampioen karate keeper klimmuur korfbal medaille polsstok roeiboot rugby scheidsrechter schaatsen skiën snowboard speerwerpen sportschool startschot surfplank tafeltennis tennisracket trainer turnen voetbal volleybal waterpolo wedstrijd worstelen yoga zwembroek",
    lichaam: "arm baard been borst buik duim elleboog enkel gezicht hand hart heup hiel hoofd kaak keel kin knie kuit lip long maag mond nagel navel nek neus oog oor oorlel pols rug schouder snor spier tand teen tong vinger voet voorhoofd wang wenkbrauw wimper",
    kleding: "badjas bikini blouse colbert das handschoen hemd hoed jas jurk kousen laars legging muts overall pantoffel pet poncho pyjama regenjas riem rok sandaal sjaal slipper sneaker sok spijkerbroek stropdas sweater trui vest wanten zonnehoed",
    huis: "badkamer balkon bank bed dak deur douche fornuis garage gordijn haard kelder keuken koelkast kussen lamp matras oven plafond raam schoorsteen slaapkamer spiegel stopcontact tafel tapijt toilet trap tuin vensterbank vloer wasmachine wastafel woonkamer zolder",
    feest: "ballonnen cadeautje confetti dansvloer discobal feesthoed jarig kaarsjes kerstboom kerstman krans lampion limonade muziek oliebol optocht paasei pinata serpentine sinterklaas slingers taart toeter verjaardag vuurwerk wensballon",
    mensen: "acteur advocaat astronaut bakker bibliothecaris boer brandweerman chauffeur clown danser detective dokter duiker fotograaf gids goochelaar heks herder ijsverkoper juf kapitein kapper kok koning koningin leraar loodgieter matroos meester monteur muzikant ober opa oma piloot piraat politieagent postbode prinses ridder schilder slager soldaat stewardess tandarts timmerman tovenaar tuinman verpleegster visser zanger"
  };
  for (const [k, txt] of Object.entries(NLX)) {
    const c = NL_WORDS[k] = NL_WORDS[k] || { name: ({ sport: "Sport", lichaam: "Lichaam", kleding: "Kleding", huis: "Huis", feest: "Feest" })[k] || k, w: [] }, have = new Set(c.w.map(w => w[0]));
    txt.split(/\s+/).forEach(w => { if (w && !have.has(w) && /^[a-z-]{3,14}$/.test(w)) { have.add(w); c.w.push([w, ""]); } });
  }
})();

/* ---------- tweede uitbreiding: hoogtes, jaartallen en vragen over elkaar ---------- */
HL_ED.hoogte.items.push(...[["Mount Rainier",4392],["Mount St. Helens",2549],["Mauna Kea",4207],["Kilauea",1247],["Monte Rosa",4634],["Eiger",3967],["Jungfrau",4158],["Säntis",2502],["Pilatus",2128],["Grossvenediger",3657],["Triglav",2864],["Musala",2925],["Gerlachovský štít",2655],["Sněžka",1603],["Galdhøpiggen",2469],["Kebnekaise",2097],["Hvannadalshnúkur",2110],["Carrauntoohil",1039],["Snowdon",1085],["Scafell Pike",978],["Mount Olympus (Cyprus)",1952],["Pico (Azoren)",2351],["Etna (ongeveer)",3350],["Stromboli",924],["Popocatépetl",5426],["Iztaccíhuatl",5230],["Tajumulco",4220],["Chirripó",3821],["Pico Duarte",3098],["Blue Mountain Peak",2256],["Cristóbal Colón",5730],["Nevado del Ruiz",5321],["Cotacachi",4944],["Tungurahua",5023],["Antisana",5753],["Nevado Mismi",5597],["Volcán Osorno",2652],["Villarrica",2847],["Lanín",3747],["Cerro Torre",3128],["Mount Kinabalu",4095],["Fansipan",3147],["Jade Mountain",3952],["Mount Apo",2954],["Mont Cameroun",4040],["Ras Dashen",4550],["Mount Elgon",4321],["Mount Meru",4562],["Mount Stanley",5109],["Mount Sinai",2285],["Bogotá (Monserrate)",3152],["Quito (Pichincha)",4784],["Cusco (Sacsayhuamán)",3701],["Huancavelica",3676],["Juliaca",3824],["Cerro de Pasco",4338],["La Rinconada (Peru)",5100],["Chachapoyas",2335],["Kuélap",3000],["Choquequirao",3050],["Huacachina",400],["Paracas",10],["Nazca",520],["Ica",406],["Moray",3500],["Maras (dorp)",3380],["Chinchero",3762],["Sangalle (Colca)",2180],["Cabanaconde",3287],["Laguna 69",4600],["Pastoruri-gletsjer",5000],["Abra Málaga",4316],["Tres Cruces",3700],["Willis Tower",442],["Chrysler Building",319],["The Shard",310],["Lotte World Tower",555],["Gateway Arch",192],["London Eye",135],["Space Needle",184]].filter(x => x[1] > 0 && !HL_ED.hoogte.items.some(y => y[0] === x[0])));
HL_ED.jaar.items.push(...[["Karel de Grote tot keizer gekroond",800],["Marco Polo vertrekt naar China",1271],["Zwarte Dood in Europa",1347],["Gutenberg drukt zijn Bijbel",1455],["Leonardo schildert de Mona Lisa (begin)",1503],["Michelangelo voltooit het plafond van de Sixtijnse Kapel",1512],["Spaanse stichting van Quito",1534],["Stichting van Buenos Aires (eerste)",1536],["Stichting van Santiago de Chile",1541],["Stichting van Arequipa",1540],["Zilvermijnen van Potosí ontdekt",1545],["Begin van de Tachtigjarige Oorlog",1568],["Shakespeare overlijdt",1616],["Isaac Newton publiceert de Principia",1687],["Eerste stoommachine van Newcomen",1712],["Mozart geboren",1756],["Eerste ballonvaart (gebroeders Montgolfier)",1783],["Napoleon keizer",1804],["Slag bij Trafalgar",1805],["Mexico onafhankelijk",1821],["Chili onafhankelijk (verklaring)",1818],["Argentinië onafhankelijk",1816],["Colombia onafhankelijk (Slag bij Boyacá)",1819],["Ecuador onafhankelijk",1822],["Eerste spoorlijn in Nederland",1839],["Eerste spoorlijn in Peru (Lima–Callao)",1851],["Eerste postzegel ter wereld",1840],["Max Havelaar verschijnt",1860],["Grote Oorlog van de Stille Oceaan begint",1879],["Edison: eerste bruikbare gloeilamp",1879],["Vrijheidsbeeld onthuld",1886],["Eerste auto van Benz",1886],["Eerste Nobelprijzen uitgereikt",1901],["Einstein: relativiteitstheorie",1905],["Roald Amundsen op de zuidpool",1911],["Russische Revolutie",1917],["Einde Eerste Wereldoorlog",1918],["Penicilline ontdekt",1928],["Eerste Elfstedentocht",1909],["Ontdekking van Pluto",1930],["Eerste Oscars uitgereikt",1929],["Hindenburg-ramp",1937],["Oprichting van de Verenigde Naties",1945],["Indonesië roept onafhankelijkheid uit",1945],["Eerste Eurovisie Songfestival",1956],["Gagarin als eerste mens in de ruimte",1961],["Teletekst? Nee: Beatles' eerste single",1962],["Moord op Kennedy",1963],["Eerste Boeing 747 vliegt",1969],["Nederland wint de Elfstedentocht? Nee: Eerste Elfstedentocht gewonnen door Minne Hoekstra",1909],["Eerste Apple-computer",1976],["Eerste cd verkocht",1982],["Ramp met Tsjernobyl",1986],["Kanaaltunnel geopend",1994],["Eerste schaap gekloond (Dolly)",1996],["Wikipedia gestart",2001],["Facebook opgericht",2004],["YouTube opgericht",2005],["Barack Obama president",2009],["Lima: Gastón Acurio's restaurant Astrid y Gastón opent",1994],["Spanje wereldkampioen voetbal",2010],["Eerste Nederlandse astronaut in de ruimte (Wubbo Ockels)",1985],["Rosetta landt op een komeet",2014],["Eerste foto van een zwart gat",2019]].filter(x => !/\?/.test(x[0]) && !HL_ED.jaar.items.some(y => y[0] === x[0])));
KEN.push(...[
  ["Welk ontbijt bestelt {X} in een Peruaans hotel?", ["Eieren met brood", "Vers fruit", "Pannenkoekjes", "Alleen koffie"]],
  ["Wat zou {X} als eerste fotograferen in Cusco?", ["De kathedraal", "Een lama", "Een markt", "Ons samen"]],
  ["Hoe zou {X} een vrije middag in Lima besteden?", ["Aan het strand", "In Barranco", "In een museum", "Eten, eten, eten"]],
  ["Welke kleur poncho kiest {X}?", ["Rood", "Blauw", "Regenboog", "Zwart"]],
  ["Wat zou {X} doen als er een lama op de foto wil?", ["Meteen een selfie", "Voorzichtig aaien", "Weglopen", "De ander naar voren duwen"]],
  ["Hoe vindt {X} het om vroeg op een vliegveld te zijn?", ["Ontspannen", "Prima", "Zonde van de tijd", "Altijd te laat"]],
  ["Wat zou {X} op een onbewoond eiland het meest missen?", ["Bed", "Douche", "Lekker eten", "Internet"]],
  ["Welke vakantie past het best bij {X}?", ["Rondreis", "Stedentrip", "Strandvakantie", "Wintersport"]],
  ["Wat is de lievelingsdag van de week van {X}?", ["Vrijdag", "Zaterdag", "Zondag", "Maandag (echt!)"]],
  ["Wat doet {X} als eerste op een nieuwe plek?", ["Rondlopen", "Iets eten", "Kaart bekijken", "Even liggen"]],
  ["Wat zou {X} kiezen als laatste maaltijd?", ["Pizza", "Sushi", "Moeders kookkunst", "Een groot dessert"]],
  ["Hoe lang kan {X} stil zitten?", ["Uren", "Een uurtje", "Tien minuten", "Geen minuut"]],
  ["Welke taal zou {X} nog willen leren?", ["Italiaans", "Portugees", "Japans", "Quechua"]],
  ["Wat vindt {X} het mooist aan bergen?", ["Het uitzicht", "De rust", "De uitdaging", "De sterrenhemel"]],
  ["Wat vindt {X} het mooist aan de jungle?", ["De dieren", "De geluiden", "Het groen", "Het avontuur"]],
  ["Welke dierengeluid kan {X} het best nadoen?", ["Kat", "Hond", "Uil", "Lama"]],
  ["Wat neemt {X} mee om te lezen?", ["Een roman", "Een reisgids", "Niets", "Een e-reader vol"]],
  ["Hoe goed kan {X} tegen hitte?", ["Heerlijk", "Gaat wel", "Lastig", "Vreselijk"]],
  ["Wat zou {X} op een bucketlist zetten?", ["Noorderlicht zien", "Duiken bij een rif", "Een marathon lopen", "Een berg van 6.000 meter"]],
  ["Wat is het verborgen talent van {X}?", ["Koken", "Zingen", "Tekenen", "Dingen repareren"]],
  ["Wat doet {X} als de ander moe is?", ["Een snack geven", "Rust voorstellen", "Grapjes maken", "Gewoon doorgaan"]],
  ["Welk dessert kiest {X} in Peru?", ["Picarones", "Suspiro limeño", "Lúcuma-ijs", "Alfajores"]],
  ["Hoe reageert {X} op een verkeerde bestelling?", ["Gewoon opeten", "Vriendelijk melden", "De ander laten melden", "Teruggaan"]],
  ["Wat is de beste plek om te slapen voor {X}?", ["Hotelbed", "Tent", "Hangmat", "Overal"]],
  ["Wat zou {X} doen als er een feest in het dorp is?", ["Meedoen", "Even kijken", "Foto's maken", "Vroeg slapen"]],
  ["Wat vindt {X} het spannendst om te proberen?", ["Cuy", "Paragliden", "Spaans praten", "Een nacht in de jungle"]],
  ["Wat zou {X} willen leren van een lokale gids?", ["Planten", "Geschiedenis", "Quechua-woorden", "Recepten"]],
  ["Hoe laat eet {X} het liefst?", ["Vroeg (18 uur)", "Normaal (19 uur)", "Laat (21 uur)", "Wanneer de honger komt"]],
  ["Welke film over Zuid-Amerika zou {X} kiezen?", ["Een avonturenfilm", "Een tekenfilm", "Een documentaire", "Een liefdesfilm"]],
  ["Wat is het lievelingsgetal van {X}?", ["3", "7", "13", "Geen idee"]],
  ["Waar denkt {X} aan bij het woord Peru?", ["Machu Picchu", "Lama's", "Eten", "Bergen"]],
  ["Hoe beschrijft {X} de ander in één woord?", ["Lief", "Grappig", "Avontuurlijk", "Slim"]],
  ["Wat doet {X} als het onweert?", ["Kijken naar de bliksem", "Binnen blijven", "Slapen", "Bang onder de deken"]],
  ["Hoe vaak eet {X} fruit?", ["Elke dag", "Een paar keer per week", "Soms", "Bijna nooit"]],
  ["Wat is het lievelingsvervoer van {X} in de stad?", ["Fiets", "Lopen", "Tram of metro", "Taxi"]],
  ["Welke van deze dieren vindt {X} het schattigst?", ["Alpaca", "Luiaard", "Pinguïn", "Cavia"]],
  ["Wat zou {X} schrijven op een ansichtkaart?", ["Het is hier prachtig!", "Het eten is top!", "We missen jullie!", "Ik schrijf geen kaarten"]],
  ["Hoe vindt {X} kamperen?", ["Geweldig", "Leuk voor even", "Niet mijn ding", "Alleen met glamping"]],
  ["Wat gaat {X} het eerst doen in Machu Picchu?", ["Foto's maken", "Even stil genieten", "De gids volgen", "Een lama zoeken"]],
  ["Hoe goed onthoudt {X} namen?", ["Heel goed", "Redelijk", "Slecht", "Wie ben jij ook alweer?"]],
  ["Wat is voor {X} een goede reden om vroeg op te staan?", ["Een zonsopkomst", "Een vlucht", "Een tocht", "Geen enkele"]],
  ["Hoe kijkt {X} naar regen op vakantie?", ["Gezellig", "Jammer", "Maakt niet uit", "Vreselijk"]],
  ["Wat zou {X} kiezen: zee of bergen?", ["Zee", "Bergen", "Allebei", "Stad"]],
  ["Welke van deze geuren vindt {X} het lekkerst?", ["Verse koffie", "Regen", "Vers brood", "Zonnebrand"]],
  ["Wat gaat {X} het meest missen van thuis?", ["Het bed", "Vrienden", "Huisdier", "Het eten"]],
  ["Wat neemt {X} mee als lievelingsspel?", ["Kaarten", "Een quiz", "Deze app", "Niets, kletsen is genoeg"]],
  ["Hoe zingt {X} onder de douche?", ["Hard en vals", "Zachtjes", "Helemaal niet", "Als een ster"]],
  ["Wat vindt {X} van verrassingsuitjes?", ["Geweldig", "Spannend", "Liever weten", "Niet doen!"]],
  ["Wie van jullie is volgens {X} de beste planner?", ["Ik", "De ander", "Allebei", "Niemand"]],
  ["Wie van jullie praat volgens {X} het best Spaans?", ["Ik", "De ander", "Allebei even goed", "Allebei even slecht"]],
  ["Wie van jullie is volgens {X} het eerst moe?", ["Ik", "De ander", "Tegelijk", "Niemand"]],
  ["Wie van jullie verdwaalt volgens {X} het snelst?", ["Ik", "De ander", "Allebei", "Niemand"]],
  ["Wie van jullie eet volgens {X} het meest?", ["Ik", "De ander", "Allebei veel", "Allebei weinig"]],
  ["Wie van jullie maakt volgens {X} de meeste foto's?", ["Ik", "De ander", "Evenveel", "Niemand"]],
  ["Wie van jullie is volgens {X} het grappigst?", ["Ik", "De ander", "Allebei", "Geen van beiden"]],
  ["Wie van jullie is volgens {X} het dapperst?", ["Ik", "De ander", "Allebei", "Geen van beiden"]],
  ["Wie van jullie slaapt volgens {X} het langst uit?", ["Ik", "De ander", "Allebei", "Niemand"]],
  ["Wie van jullie zegt volgens {X} het eerst sorry?", ["Ik", "De ander", "Allebei snel", "Niemand"]],
  ["Wie van jullie is volgens {X} het meest romantisch?", ["Ik", "De ander", "Allebei", "Geen van beiden"]],
  ["Wie van jullie koopt volgens {X} de meeste souvenirs?", ["Ik", "De ander", "Allebei", "Niemand"]],
  ["Wie van jullie wil volgens {X} het eerst naar huis?", ["Ik", "De ander", "Allebei", "Niemand!"]],
  ["Wie van jullie danst volgens {X} het best?", ["Ik", "De ander", "Allebei", "Geen van beiden"]],
  ["Wie van jullie is volgens {X} het meest geduldig?", ["Ik", "De ander", "Allebei", "Geen van beiden"]],
  ["Wie van jullie vindt volgens {X} de weg het best?", ["Ik", "De ander", "Allebei", "De telefoon"]],
  ["Wie van jullie bestelt volgens {X} het vaakst hetzelfde?", ["Ik", "De ander", "Allebei", "Niemand"]],
  ["Wie van jullie is volgens {X} het eerst wakker?", ["Ik", "De ander", "Tegelijk", "Wisselt"]],
  ["Wie van jullie kletst volgens {X} het meest met vreemden?", ["Ik", "De ander", "Allebei", "Niemand"]],
  ["Wie van jullie kan volgens {X} het best tegen hoogte?", ["Ik", "De ander", "Allebei", "Geen van beiden"]],
  ["Wie van jullie pakt volgens {X} het meest in?", ["Ik", "De ander", "Evenveel", "Niemand"]],
  ["Wie van jullie is volgens {X} het meest avontuurlijk?", ["Ik", "De ander", "Allebei", "Geen van beiden"]]
]);
