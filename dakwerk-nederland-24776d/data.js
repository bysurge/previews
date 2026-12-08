// Dakwerk Nederland (Boxtel). Bron: dakwerknederland.nl (8-12) + Google (4,7 / 126). Eigenaar Dylan Maas (staat op hun over-ons-pagina).
// Alleen eigen foto's (site + Google-profiel). Logo = hun eigen SVG.
window.SITE = {
  naam: "Dakwerk Nederland",
  plaats: "Boxtel",
  vak: "Dakdekker",
  titelExtra: "Schoorsteen verwijderen, nokvorsten en dakwerk vanuit Boxtel",
  logo: "img/logo.svg",
  logoVorm: "breed",
  logoMetNaam: false,
  logoHoogte: 54,
  logoOpFoto: "img/logo-wit.svg",
  logoWit: "img/logo-wit.svg",
  kleuren: { brand: "#1f2226", accent: "#e47a1a" },
  telefoon: "06 8782 1463",
  telefoonIntl: "31687821463",
  email: "info@dakwerknederland.nl",
  adres: ["Nieuwe Nieuwstraat 20 (achter)", "5283 CD Boxtel"],
  kvk: "81502664",
  google: { score: "4,7", aantal: "126" },
  ctaTekst: "Gratis offerte",
  navCta: "Offerte",
  waTekst: "App ons",
  voetTekst: "Dakdekkersbedrijf uit Boxtel. Specialist in schoorstenen verwijderen en nokvorsten, en daarnaast al het andere dakwerk. Waar service heel normaal is.",

  hero: {
    regels: ["Waar service", "heel normaal is."],
    tekst: "Dakwerk Nederland uit Boxtel verwijdert schoorstenen, vernieuwt nokvorsten en vervangt complete pannendaken. Een klein, hecht team, met persoonlijk contact van offerte tot oplevering.",
    foto: "img/hero.jpg", fotoPos: "50% 40%", fotoPosMobiel: "64% 45%",
    fotoAlt: "Twee dakdekkers van Dakwerk Nederland halen een oud pannendak eraf",
    donker: true,
    punten: ["Tot 12 jaar garantie", "Vrijblijvend langs voor de offerte", "VCA-gecertificeerd"]
  },

  marquee: ["Schoorsteen verwijderen", "Schoorsteen renovatie", "Nokvorsten", "Pannendaken", "Dakbedekking", "Daklekkage", "Dakinspectie", "Lood- en zinkwerk", "Dakgoten"],

  spoed: {
    titel: "Daklekkage?",
    tekst: "Bel of app ons. We zoeken de oorzaak en lossen het gericht op, zodat de schade beperkt blijft."
  },

  intro: {
    kicker: "Over Dakwerk Nederland",
    tekst: "Een dakdekkersbedrijf met liefde voor het vak. We komen altijd eerst kijken, maken de offerte samen met u en werken alleen met de beste materialen.",
    stats: [
      { getal: "4,7", label: "Gemiddeld op Google, uit 126 reviews" },
      { getal: "12 jaar", label: "Garantie, in de meeste gevallen" },
      { getal: "Gratis", label: "Offerte, we komen vrijblijvend langs" },
      { getal: "NL", label: "Vanuit Boxtel door heel Nederland" }
    ]
  },

  keurmerken: [
    { naam: "VCA", sub: "Veilig werken", logo: "img/vca.png" }
  ],
  keurmerkenTitel: "Veilig en vakkundig",

  voorNa: {
    titel: "Onze specialiteiten, voor en na",
    tekst: "Sleep over de foto. Links hoe we het dak aantroffen, rechts hoe we het achterlieten.",
    items: [
      { naam: "Schoorsteen verwijderd", voor: "img/sch-voor.jpg", na: "img/sch-na.jpg" },
      { naam: "Nokvorsten vernieuwd", voor: "img/nok-voor.jpg", na: "img/nok-na.jpg" }
    ]
  },

  diensten: {
    titel: "Wat we voor uw dak doen",
    tekst: "Van één schoorsteen tot een compleet nieuw pannendak. U krijgt altijd eerst een eerlijk advies.",
    items: [
      { naam: "Schoorsteen verwijderen", soort: "Schoorsteen verwijderen", foto: "img/schoorsteen-weg.jpg", pos: "50% 45%",
        tekst: "Onze specialiteit. Met de juiste ervaring en apparatuur slopen we uw schoorsteen veilig, desgewenst ook het kanaal op zolder en de verdiepingen eronder.",
        punten: ["Veilige demontage en afvoer", "Controle van de dakconstructie", "Dak netjes en waterdicht dicht"] },
      { naam: "Schoorsteen renovatie", soort: "Schoorsteen renovatie", foto: "img/schoorsteen-reno.jpg", pos: "50% 40%",
        tekst: "Wilt u de schoorsteen houden? We inspecteren lood, voegen, stenen en bovenplaat, en bespreken samen wat nodig is.",
        punten: ["Opnieuw invoegen en impregneren", "Lood vervangen of herstellen", "Ook kanalen vegen"] },
      { naam: "Nokvorsten", soort: "Nokvorsten", foto: "img/nok.jpg", pos: "50% 50%",
        tekst: "Nokvorsten vastzetten met flexibele dakmortel, of volledig vervangen op een stormvaste nokbalk met ondervorst.",
        punten: ["Vastzetten of vervangen", "Stormvast op een nokbalk", "Tot 12 jaar garantie"] },
      { naam: "Pannendak vervangen", soort: "Pannendak vervangen", foto: "img/pannendak.jpg", pos: "50% 35%",
        tekst: "Een compleet nieuw pannendak: nieuwe folie, tengels, panlatten en dakpannen, inclusief alle dakdetails en zinkwerk.",
        punten: ["Dampopen onderdakfolie", "Keramische of betonnen pannen", "Losse pannen ook mogelijk"] },
      { naam: "Plat dak en dakbedekking", soort: "Dakbedekking", foto: "img/platdak.jpg", pos: "50% 50%",
        tekst: "Bitumen, EPDM, PVC of zink: we adviseren welke dakbedekking bij uw dak past en brengen hem vakkundig aan.",
        punten: ["Bitumen, EPDM en PVC", "Garages, erkers en overkappingen", "Ook renovatie van bestaand dak"] },
      { naam: "Daklekkage en inspectie", soort: "Dakinspectie", foto: "img/inspectie.jpg", pos: "50% 50%",
        tekst: "We controleren pannen, nok, schoorsteen, lood, goten en aansluitingen, vinden de oorzaak en lossen die gericht op.",
        punten: ["Oorzaak opsporen", "Advies over onderhoud", "Ook dakgoten en lood- en zinkwerk"] }
    ]
  },

  galerij: {
    vorm: "mozaiek", kicker: "Projecten",
    titel: "Recent op het dak",
    tekst: "Een greep uit ons werk, van Boxtel tot ver daarbuiten.",
    items: [
      { foto: "img/p-zonnepanelen.jpg", label: "Pannendak vernieuwd", sub: "Woning met zonnepanelen", pos: "50% 45%" },
      { foto: "img/p-pannen.jpg", label: "Strak gelegd", sub: "Nieuwe pannen en goot", pos: "50% 50%" },
      { foto: "img/p-schoorsteen.jpg", label: "Schoorsteen gesloopt", sub: "Rood pannendak", pos: "40% 50%" },
      { foto: "img/p-lift.jpg", label: "Met eigen materieel", sub: "Pannendak", pos: "50% 40%" },
      { foto: "img/p-metselwerk.jpg", label: "Schoorsteen afbreken", sub: "Laag voor laag", pos: "50% 35%" }
    ]
  },

  werkwijze: {
    titel: "Zo werken we",
    tekst: "Geen misverstanden: u weet vooraf precies wat er gebeurt en wat het kost.",
    stappen: [
      { naam: "Vrijblijvend langs", tekst: "Na uw aanvraag komen we altijd eerst kijken op uw dak." },
      { naam: "Samen de offerte", tekst: "Heldere offerte met alle werkzaamheden en prijzen, samen met u opgesteld." },
      { naam: "Vakkundig uitgevoerd", tekst: "Met de beste materialen, veilig en netjes." },
      { naam: "Ook daarna", tekst: "Onze service loopt door tot ver na het project." }
    ]
  },

  garantie: {
    kicker: "Garantie", navNaam: "Garantie",
    titel: "Tot 12 jaar garantie",
    tekst: "Omdat we alleen met de kwalitatief beste materialen werken, kunnen we in de meeste gevallen tot 12 jaar garantie geven. Op het vastzetten van nokvorsten meestal 8 jaar.",
    lijst: {
      titel: "Waar u op kunt rekenen",
      punten: [
        "Altijd eerst vrijblijvend langs",
        "Offerte samen opgesteld, alles duidelijk vooraf",
        "Alleen kwaliteitsmaterialen",
        "Werken volgens de geldende normen",
        "Alles netjes achtergelaten",
        "Service tot ver na het project"
      ]
    }
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Tijdens het opmaken van de offerte maakte hij netjes de tijd en bespraken we de wensen die ik had. … Ook de uitvoering is top. Ze werken hard en netjes en ze zijn zeer beleefd.", naam: "Jeroen M." },
      { tekst: "Dylan en zijn team hebben 3 schoorstenen eraf gehaald … De communicatie verliep zeer goed en de offerte was ook erg duidelijk.", naam: "Tom B." },
      { tekst: "Ze hebben hard gewerkt en waren netjes en beleefd. Ze hebben alles netjes achtergelaten en het dak zit weer mooi dicht!", naam: "Cindy L." },
      { tekst: "De mannen van dakwerk Nederland hebben onze open haard en schoorsteen verwijderd en het dak weer keurig dichtgemaakt. Het contact met Dylan was prettig en hij dacht graag met ons mee.", naam: "Ester v.d. W." }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Een klein, hecht team uit Boxtel",
    rol: "Eigenaar: Dylan Maas",
    tekst: [
      "Dakwerk Nederland is een klein, ervaren en gemotiveerd team. Persoonlijk contact en service staan centraal: Dylan komt zelf langs voor de offerte en denkt met u mee.",
      "We zijn gespecialiseerd in schoorstenen en nokvorsten, en doen daarnaast al het andere werk aan pannendaken en platte daken. Trots sponsor en business partner van FC Den Bosch."
    ],
    foto: "img/p-steiger.jpg", fotoPos: "75% 50%", fotoAlt: "Dakwerk Nederland bij een dakrenovatie met steiger",
    knop: "App Dylan"
  },

  werkgebied: {
    titel: "Vanuit Boxtel, door heel Nederland",
    tekst: "We zijn gevestigd in Boxtel en hebben een vaste klantenkring in heel Brabant. Maar ook daarbuiten staan we graag voor u klaar.",
    plaatsen: ["Boxtel", "Den Bosch", "Eindhoven", "Tilburg", "Breda", "Helmond", "Oss", "Utrecht", "Rotterdam", "Den Haag", "Dordrecht", "Arnhem", "Haarlem", "Hilversum", "Roermond"]
  },

  faq: [
    { v: "Komt u eerst kijken?", a: "Ja. Na een offerteaanvraag komen we altijd vrijblijvend langs om het dak te bekijken. Zo weten we precies wat er moet gebeuren." },
    { v: "Kan de schoorsteen ook binnen weg?", a: "Ja. We verwijderen de schoorsteen op het dak en desgewenst ook het kanaal op zolder en de verdiepingen eronder, en maken alles netjes dicht." },
    { v: "Vastzetten of vervangen van de nok?", a: "Zijn de nokpannen nog goed, dan zetten we ze vast met flexibele dakmortel. Anders vervangen we de nok, het liefst op een stormvaste nokbalk." },
    { v: "Hoeveel garantie krijg ik?", a: "In de meeste gevallen tot 12 jaar, omdat we alleen met de beste materialen werken." },
    { v: "Werken jullie ook buiten Brabant?", a: "Ja, we werken door heel Nederland. Bel of app ons gerust." }
  ],

  band: {
    foto: "img/band.jpg", fotoPos: "50% 50%",
    titel: "Klaar voor een dak zonder zorgen?",
    tekst: "Vraag een gratis offerte aan. We komen vrijblijvend langs."
  },

  contact: {
    titel: "Vraag een gratis offerte aan",
    tekst: "Vertel kort om wat voor dak of klus het gaat. We nemen snel contact met u op en komen vrijblijvend langs.",
    formTitel: "Uw aanvraag",
    onderwerpen: ["Schoorsteen verwijderen", "Schoorsteen renovatie", "Nokvorsten", "Pannendak", "Plat dak", "Daklekkage", "Anders"],
    voorbeeld: "Bijvoorbeeld: schoorsteen weg op een rijtjeswoning, ook het kanaal op zolder",
    belofte: "We nemen snel contact met u op."
  }
};
