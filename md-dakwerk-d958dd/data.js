// MD Dakwerk / Mike Diekmann (Steenwijk). Bron: md-dakwerk.nl (23-12) + Google (4,9 / 10). Stockfoto's van hun site niet gebruikt.
// Postcode weggelaten: site zegt 8331 MP, Google 8331 NC.
window.SITE = {
  naam: "MD Dakwerk", kortNaam: "MD Dakwerk", plaats: "Steenwijk", vak: "Dakdekker",
  logo: "img/logo.png", logoOpFoto: "img/logo.png", logoWit: "img/logo.png", logoVorm: "breed", logoMetNaam: true, logoHoogte: 42,
  kleuren: { brand: "#24211b", accent: "#d9b568", ink: "#181613", bg: "#f5f3ee", paper: "#fdfcf9", sand: "#e9e4d9", line: "#dcd6c9", muted: "#666055" },
  telefoon: "06 23 05 13 28", telefoonIntl: "31623051328", telBel: "+31623051328",
  email: "info@md-dakwerk.nl", adres: ["Tulpstraat 6", "Steenwijk"], kvk: "87307308",
  google: { score: "4,9", aantal: "10" },
  navCta: "Offerte", ctaTekst: "Offerte aanvragen", waTekst: "App Mike", waContact: "Stuur een foto van uw dak",
  voetTekst: "MD Dakwerk uit Steenwijk is gespecialiseerd in platte en licht hellende daken. Voor particulieren en bedrijven in Noordoost-Nederland.",

  hero: { regels: ["Uw dak in", "goede handen."],
    tekst: "Mike Diekmann en zijn mannen leggen, repareren en isoleren platte daken in Steenwijk en omgeving. Met een duidelijke prijs vooraf.",
    foto: "img/hero.jpg", fotoPos: "12% 100%", fotoPosMobiel: "10% 100%", fotoAlt: "Nieuw plat dak in aanbouw, de brander ligt klaar", donker: true,
    punten: ["Meer dan 5 jaar ervaring", "Vrijblijvende offerte", "Persoonlijk contact"] },
  marquee: ["Bitumen", "PVC", "Resitrix (EPDM)", "Dakrenovatie", "Dakisolatie", "Daklekkage", "Dakinspectie", "Carports", "Overkappingen"],
  spoed: { titel: "Lekkage? Bel direct", tekst: "We sporen het lek op en maken uw dak weer waterdicht." },

  intro: { kicker: "Dakdekker uit Steenwijk", tekst: "Een nieuw dak begint met een helder verhaal. Wat is er nodig, wat zijn de keuzes en wat kost het? Dat weet u bij ons vooraf. Daarna zorgen we voor een dak dat jaren meegaat." },

  diensten: { titel: "Wat we voor u doen", tekst: "Alles voor platte en licht hellende daken, en wat eronder hoort.", knop: "Offerte aanvragen",
    items: [
      { naam: "Nieuwe dakbedekking", foto: "img/dak.jpg", pos: "60% 75%", tekst: "Bitumen, PVC of Resitrix. We adviseren welk materiaal het beste bij uw dak past.", punten: ["Bitumen: 20 tot 30 jaar", "PVC: licht en waterdicht", "Resitrix: zonder open vuur"] },
      { naam: "Dakrenovatie", foto: "img/platen.jpg", pos: "50% 55%", tekst: "Is uw dak versleten of poreus? We halen het oude dak eraf en bouwen het weer goed op.", punten: ["Oude lagen verwijderen", "Nieuwe ondergrond", "Nieuwe dakbedekking"] },
      { naam: "Dakisolatie", foto: "img/isolatie.jpg", pos: "50% 40%", tekst: "Warm in de winter, koel in de zomer. Goed te combineren met nieuwe dakbedekking.", punten: ["Lagere energiekosten", "Meer comfort", "PIR, glaswol of steenwol"] },
      { naam: "Daklekkage", foto: "img/blauw.jpg", pos: "50% 50%", tekst: "Water komt vaak ergens anders binnen dan waar u het ziet. Wij zoeken de oorzaak en herstellen die.", punten: ["Lek opsporen", "Vakkundig herstel"], knop: "Lekkage melden" },
      { naam: "Dakinspectie", foto: "img/schaduw.jpg", pos: "50% 60%", tekst: "We controleren dakbedekking, naden, goten en afvoeren. U krijgt een rapport met onze bevindingen.", punten: ["Hele dak bekeken", "Duidelijk rapport"] },
      { naam: "Carports en overkappingen", foto: "img/carport.jpg", pos: "50% 40%", soort: "Carport of overkapping", tekst: "Een droge plek voor de auto of het terras, afgestemd op uw huis. Van ontwerp tot montage.", punten: ["Carport", "Overkapping", "Pergola"] }
    ],
    meer: [ { naam: "Plafonds en wanden", tekst: "Ook binnen kunnen we uw plafond of wanden vernieuwen en isoleren." } ] },

  galerij: { vorm: "recht", kicker: "Projecten", titel: "Ons werk in beeld", tekst: "Eigen daken, van garage tot bedrijfspand.",
    items: [
      { foto: "img/groot.jpg", label: "Groot plat dak", sub: "Lichte dakbedekking" },
      { foto: "img/dak.jpg", label: "Plat dak aan huis", sub: "Nieuwe dakbedekking" },
      { foto: "img/laag.jpg", label: "Eerste laag erop", sub: "Dak in opbouw", pos: "30% 90%" },
      { foto: "img/schaduw2.jpg", label: "Dak tussen twee huizen", sub: "Plat dak" },
      { foto: "img/grijs.jpg", label: "Strakke banen", sub: "Plat dak aan een woning" },
      { foto: "img/platen.jpg", label: "Nieuwe houten ondergrond", sub: "Dakrenovatie" },
      { foto: "img/overkapping.jpg", label: "Overkapping met lichtkoepels", sub: "Terras" },
      { foto: "img/plafond.jpg", label: "Nieuw plafond", sub: "Binnenwerk" }
    ] },

  garantie: { kicker: "Welke dakbedekking?", navNaam: "Materialen", titel: "Bitumen, PVC of Resitrix",
    tekst: "Elk dak vraagt iets anders. Dit zijn de drie materialen waar we mee werken.",
    jaren: [ { jaar: "Bitumen", tekst: "Sterk en betaalbaar. Gaat gemiddeld 20 tot 30 jaar mee." }, { jaar: "PVC", tekst: "Licht, soepel en weinig onderhoud. Niet op elke ondergrond geschikt." }, { jaar: "Resitrix", tekst: "EPDM met bitumen. De banen worden met hete lucht gelast, dus zonder open vuur." } ],
    lijst: { titel: "Dit mag u verwachten", punten: ["Transparante tarieven", "Vrijblijvende offerte", "Persoonlijk contact met Mike", "Netjes en vakkundig werk"] } },

  werkwijze: { titel: "Zonder verrassingen", tekst: "U weet vooraf waar u aan toe bent.", foto: "img/groot.jpg", fotoAlt: "Groot plat dak met lichte dakbedekking", fotoPos: "50% 60%",
    stappen: [ { naam: "Contact", tekst: "Bel of app Mike, of vul het formulier in. Een foto van uw dak helpt al veel." }, { naam: "Dak bekijken", tekst: "We onderzoeken het dak en leggen de keuzes helder aan u voor." }, { naam: "Offerte", tekst: "U krijgt een vrijblijvende offerte met een duidelijke prijs." }, { naam: "Aan het werk", tekst: "We doen wat we hebben afgesproken en laten alles schoon achter." } ] },

  reviews: { titel: "Mike doet wat hij zegt", items: [
      { tekst: "Mike zegt wat hij doet en doet wat hij zegt! Komt zijn beloftes na! Heel fijn!!", naam: "Mirjam S." },
      { tekst: "De werkzaamheden zijn vakkundig en netjes uitgevoerd, volgens afspraak en zonder verrassingen achteraf. Het dak ziet er weer perfect uit en alles is schoon achtergelaten.", naam: "Hilco van B." },
      { tekst: "Nauwkeurig werk afgeleverd. Snelle reactie en meedenkend. Wij zijn blij het resultaat na reparatie en isoleren van ons platte dak.", naam: "Lennart van D." } ] },

  over: { kicker: "Over ons", navNaam: "Over Mike", titel: "Mike Diekmann, uw dakdekker", rol: "MD Dakwerk, Steenwijk",
    tekst: [ "MD Dakwerk is het bedrijf van Mike Diekmann uit Steenwijk. Dakbedekking, onderhoud en renovatie van daken zijn ons vak.", "We houden van korte lijnen. U belt of appt met Mike, hij komt kijken en vertelt u eerlijk wat er nodig is." ],
    foto: "img/dak.jpg", fotoPos: "20% 50%", fotoAlt: "Nieuw plat dak bij een woning", knop: "Stuur Mike een bericht" },

  werkgebied: { titel: "Vanuit Steenwijk", tekst: "We werken in Noordoost-Nederland, onder andere in deze plaatsen.", plaatsen: ["Steenwijk", "Meppel", "Zwolle", "Kampen", "Staphorst", "Dedemsvaart", "Hoogeveen", "Assen", "Emmen", "Heerenveen", "Emmeloord"] },
  faq: [
    { v: "Hoe lang gaat een bitumen dak mee?", a: "Een goed aangebracht bitumen dak gaat gemiddeld 20 tot 30 jaar mee, afhankelijk van de omstandigheden en het onderhoud." },
    { v: "Is er open vuur nodig?", a: "Bitumen wordt meestal gebrand. Wilt u dat liever niet, dan is Resitrix een goed alternatief: die banen worden met hete lucht aan elkaar gelast." },
    { v: "Wat gebeurt er bij een dakinspectie?", a: "We bekijken de dakbedekking, de naden, de goten en de afvoeren. Daarna krijgt u een rapport met onze bevindingen en advies." },
    { v: "Kan ik mijn dak meteen laten isoleren?", a: "Ja. Isolatie en nieuwe dakbedekking zijn goed te combineren." } ],
  band: { foto: "img/groot.jpg", fotoPos: "50% 40%", titel: "Toe aan een nieuw dak?", tekst: "Bel of app Mike voor advies of een vrijblijvende offerte." },
  contact: { titel: "Offerte aanvragen", tekst: "Vertel kort wat er aan uw dak moet gebeuren, of stuur Mike een WhatsApp met een foto.", onderwerpen: ["Nieuwe dakbedekking", "Dakrenovatie", "Dakisolatie", "Daklekkage", "Dakinspectie", "Carport of overkapping"], voorbeeld: "Bijvoorbeeld: plat dak van de garage vernieuwen en isoleren, ongeveer 25 m²" }
};
