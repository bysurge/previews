// Sem Rossen Dakwerken (Cuijk). Bron: semrossendakwerken.nl (21-12) + Google (4,9 / 7).
// Alleen eigen foto's van zijn site en Google-profiel (de Pexels-foto op zijn homepage is bewust niet gebruikt).
window.SITE = {
  naam: "Sem Rossen Dakwerken",
  kortNaam: "Sem Rossen",
  plaats: "Cuijk",
  vak: "Dakdekker",
  titelExtra: "Specialist in platte daken uit Cuijk",
  logo: "img/logo.png",
  logoVorm: "breed",
  logoMetNaam: false,
  logoWit: "img/logo-wit.png",
  logoHoogte: 52,
  kleuren: { brand: "#0c3a6b", accent: "#35a7e0", ink: "#0b2648", bg: "#f2f5f8", paper: "#fafcfd", sand: "#e2e9f0", line: "#d3dce5", muted: "#566472" },
  telefoon: "06 38 19 77 43",
  telefoonIntl: "31638197743",
  telBel: "+31638197743",
  email: "srdakrenovatie@gmail.com",
  adres: ["Zilveresdoorn 47", "5432 KH Cuijk"],
  google: { score: "4,9", aantal: "7" },
  navCta: "Offerte aanvragen",
  ctaTekst: "Offerte aanvragen",
  waTekst: "App Sem",
  waContact: "Stuur een foto van uw dak",
  voetTekst: "Sem Rossen Dakwerken uit Cuijk is gespecialiseerd in platte daken: nieuwe daken, renovatie, onderhoud en reparatie.",

  hero: {
    regels: ["Uw platte dak,", "strak en waterdicht."],
    tekst: "Sem Rossen Dakwerken is gespecialiseerd in platte daken. Voor een nieuw dak, renovatie, onderhoud of een lekkage, bij uw woning of bedrijfspand.",
    foto: "img/hero.jpg", fotoPos: "50% 37%", fotoPosMobiel: "72% 40%",
    fotoAlt: "Dakdekker van Sem Rossen Dakwerken brandt een rol bitumen op een plat dak",
    donker: true,
    punten: ["Specialist in platte daken", "Woning en bedrijfspand", "Vrijblijvende offerte"]
  },

  marquee: ["Platte daken", "Bitumen dakbedekking", "Dakrenovatie", "Overlagen", "Onderhoud", "Lekkage", "Houtrot", "Lichtkoepels", "Lood- en zinkwerk"],

  spoed: {
    titel: "Lekkage of schade aan uw dak?",
    tekst: "Wacht niet te lang. Zo voorkomt u hoge kosten en vervelende verrassingen."
  },

  intro: {
    kicker: "Dakwerken uit Cuijk",
    tekst: "Een plat dak staat of valt met de details: de randen, de hoeken en de aansluiting op de gevel. Juist daar maken we het verschil, met goede materialen en een nette afwerking. Hoe groot of klein uw dak ook is."
  },

  diensten: {
    titel: "Wat we doen",
    tekst: "Platte daken zijn ons vak. Van een compleet nieuw dak tot een snelle reparatie.",
    knop: "Offerte aanvragen",
    items: [
      { naam: "Nieuw plat dak", foto: "img/water.jpg", pos: "50% 60%",
        tekst: "Een nieuw, waterdicht dak van bitumen dakbedekking. Voor uw huis, aanbouw, overkapping of bedrijfspand.",
        punten: ["Bitumen dakbedekking", "Woning en bedrijfspand", "Groot en klein"] },
      { naam: "Dakrenovatie", foto: "img/renovatie.jpg", pos: "50% 60%",
        tekst: "Is uw dak op leeftijd? We beoordelen of een nieuwe laag over de oude kan, of dat slopen beter is.",
        punten: ["Overlagen als het kan", "Slopen als het beter is", "Eerlijk advies vooraf"] },
      { naam: "Lekkage en houtrot", foto: "img/herstel.jpg", pos: "50% 50%", soort: "Lekkage of schade",
        tekst: "Water binnen, schade of een vermoeden van houtrot? We zoeken uit wat er speelt en maken het weer in orde.",
        punten: ["Lekkages", "Schade aan het dak", "Houtrot"], knop: "Lekkage melden" },
      { naam: "Onderhoud", foto: "img/rand.jpg", pos: "50% 40%",
        tekst: "Laat uw dak nakijken voordat er problemen ontstaan. Zo komt u niet voor verrassingen te staan.",
        punten: ["Controle van uw dak", "Kleine reparaties", "Advies"] },
      { naam: "Lichtkoepels", foto: "img/koepel-2.jpg", pos: "40% 45%",
        tekst: "Een lichtkoepel in uw platte dak, rondom netjes en waterdicht aangesloten op de dakbedekking.",
        punten: ["Lichtkoepels", "Strakke opstanden", "Waterdicht aangesloten"] },
      { naam: "Randen en aansluitingen", foto: "img/gevel.jpg", pos: "60% 60%", soort: "Iets anders",
        tekst: "De plekken waar het op aankomt: dakranden, hoeken en de overgang naar de gevel. Daar nemen we de tijd voor.",
        punten: ["Dakranden", "Hoeken en opstanden", "Aansluiting op de gevel"] }
    ],
    meer: [
      { naam: "Pannen- en leien daken", tekst: "Ook voor renovatie en onderhoud van een schuin dak kunt u bij ons terecht." },
      { naam: "Lood- en zinkwerk", tekst: "Lood- en zinkwerk aan uw dak nemen we mee." }
    ]
  },

  galerij: {
    vorm: "recht", kicker: "Projecten",
    titel: "Ons werk in beeld",
    tekst: "Een selectie van platte daken die we hebben gemaakt of gerenoveerd. Allemaal eigen werk.",
    items: [
      { foto: "img/dakramen.jpg", label: "Plat dak met dakramen", sub: "Bitumen dakbedekking", pos: "50% 40%" },
      { foto: "img/koepel-1.jpg", label: "Dak met lichtkoepel", sub: "Strak rondom afgewerkt" },
      { foto: "img/overkapping.jpg", label: "Dak van een overkapping", sub: "Bitumen dakbedekking" },
      { foto: "img/groot-2.jpg", label: "Groot plat dak", sub: "Met dakdoorvoeren", pos: "60% 50%" },
      { foto: "img/aanbouw.jpg", label: "Dak langs de gevel", sub: "Schuine vorm op maat" },
      { foto: "img/koepel-2.jpg", label: "Grote lichtkoepel", sub: "Opstand in bitumen", pos: "40% 50%" },
      { foto: "img/balkon.jpg", label: "Plat dak tussen twee gevels", sub: "Bitumen dakbedekking" },
      { foto: "img/gevel.jpg", label: "Smalle strook langs de gevel", sub: "Aansluiting op metselwerk", pos: "70% 50%" },
      { foto: "img/water.jpg", label: "Plat dak met doorvoer", sub: "Bitumen dakbedekking" },
      { foto: "img/groot-1.jpg", label: "Groot dakvlak", sub: "Bitumen dakbedekking", pos: "60% 50%" },
      { foto: "img/balken.jpg", label: "Houten balklaag", sub: "Tijdens het werk" }
    ]
  },

  garantie: {
    kicker: "Zo dekken we uw dak", navNaam: "Methode",
    titel: "Branden waar het kan, brandveilig waar het moet",
    tekst: "Dakbedekking brengen we meestal aan met de brandmethode. Dat geeft nog altijd het beste en meest zekere waterdichte resultaat. Is er op uw dak of bij een detail risico op brand? Dan gebruiken we zelfklevende bitumen en lassen we de banen met hete lucht aan elkaar. Zonder open vuur dus.",
    lijst: {
      titel: "Overlagen of slopen?",
      tekst: "Soms kan een nieuwe laag direct over de oude dakbedekking. We beoordelen dat altijd eerst. Slopen is vaak beter als:",
      punten: ["er vocht tussen de oude lagen zit", "het dak al een of meer keer is overlaagd", "het dakpakket te dik of te zwaar wordt"]
    }
  },

  werkwijze: {
    titel: "Van eerste appje tot waterdicht dak",
    tekst: "U weet vooraf wat we gaan doen en waarom.",
    foto: "img/overkapping.jpg", fotoAlt: "Plat dak met nieuwe bitumen dakbedekking", fotoPos: "50% 45%",
    stappen: [
      { naam: "Contact", tekst: "Bel, app of vul het formulier in. Een foto van uw dak helpt al veel." },
      { naam: "Dak beoordelen", tekst: "We bekijken de staat van het dak en of overlagen mogelijk is." },
      { naam: "Advies en offerte", tekst: "U hoort welke oplossing bij uw dak past en krijgt een vrijblijvende offerte." },
      { naam: "Uitvoering", tekst: "We leggen het dak en werken randen, hoeken en aansluitingen zorgvuldig af." }
    ]
  },

  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { tekst: "Gelukkig was Sem er snel en heeft hij binnen een dag alles opgelost tegen een hele redelijke prijs. … Wij zijn blij!", naam: "Irene D." },
      { tekst: "Super klantvriendelijk. Denkt mee, reageert direct en heeft ontzettend netjes werk afgeleverd voor een goede prijs. Zeker aan te bevelen.", naam: "Anita L." },
      { tekst: "Super fijne samenwerking met Sem Rossen Dakwerken gehad! Erg goede werkzaamheden geleverd en fijne communicatie.", naam: "MalteNoud CG" }
    ]
  },

  over: {
    kicker: "Over ons", navNaam: "Over ons",
    titel: "Goed werk zit in de details",
    rol: "Sem Rossen Dakwerken, Cuijk",
    tekst: [
      "Sem Rossen Dakwerken is gespecialiseerd in platte daken. We werken met hoogwaardige materialen die passen bij uw dak, van een kleine aanbouw tot een groot bedrijfsdak.",
      "Waar we ons mee onderscheiden, is de afwerking. Een dakrand, een hoek of een lichtkoepel moet niet alleen waterdicht zijn, maar er ook strak uitzien."
    ],
    foto: "img/branden.jpg", fotoPos: "45% 40%", fotoAlt: "Dakdekker aan het werk met de brander op een plat dak",
    knop: "Stuur Sem een bericht"
  },

  faq: [
    { v: "Kan er een nieuwe laag over mijn oude dak?", a: "Soms wel. We beoordelen eerst of dat mogelijk is. Zit er vocht tussen de lagen of is het dak al eerder overlaagd, dan is slopen in veel gevallen beter." },
    { v: "Wat als er brandgevaar is op mijn dak?", a: "Dan gebruiken we zelfklevende bitumen. De banen worden met hete lucht aan elkaar gelast, dus zonder open vuur." },
    { v: "Wanneer moet ik mijn dak laten nakijken?", a: "Als het dak ouder wordt, of als u schade, lekkage of houtrot ziet of vermoedt. Wacht in dat laatste geval niet te lang: snel handelen voorkomt hoge kosten." },
    { v: "Doen jullie ook schuine daken?", a: "Ja. Platte daken zijn onze specialiteit, maar u kunt ook bij ons terecht voor pannen- en leien daken en voor lood- en zinkwerk." },
    { v: "Is een offerte vrijblijvend?", a: "Ja. Neem gerust contact op voor vragen, advies of een vrijblijvende offerte." }
  ],

  band: {
    foto: "img/dakramen.jpg", fotoPos: "50% 30%",
    titel: "Weer zeker van een droog dak?",
    tekst: "Bel of app gerust. We denken graag met u mee."
  },

  contact: {
    titel: "Offerte aanvragen",
    tekst: "Vertel kort wat er aan uw dak speelt, of stuur direct een WhatsApp met een foto.",
    onderwerpen: ["Nieuw plat dak", "Dakrenovatie", "Lekkage of schade", "Onderhoud", "Lichtkoepels", "Iets anders"],
    voorbeeld: "Bijvoorbeeld: plat dak van de aanbouw vernieuwen, ongeveer 20 m²",
    belofte: "We nemen zo snel mogelijk contact met u op."
  }
};

// Instagram (het sjabloon heeft hier geen veld voor): link in de contactlijst en de footer.
addEventListener("DOMContentLoaded", () => {
  const url = "https://instagram.com/semrossendakwerken/";
  const ico = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/></g><circle cx="16.4" cy="7.6" r="1" fill="currentColor"/></svg>';
  const lijst = document.querySelector(".ct-list");
  if (lijst) lijst.insertAdjacentHTML("beforeend", `<li><a href="${url}" target="_blank" rel="noopener">${ico}<span><small>Instagram</small>@semrossendakwerken</span></a></li>`);
  const kol = document.querySelectorAll(".ft-cols > div")[1];
  if (kol) kol.insertAdjacentHTML("beforeend", `<a href="${url}" target="_blank" rel="noopener">Instagram</a>`);
});
