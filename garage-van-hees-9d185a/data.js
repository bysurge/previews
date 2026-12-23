// Garage van Hees, Maastricht. Bron: garagevanhees.nl en hun Google-profiel (23-12-2026).
// Tijden van hun eigen site (met middagpauze). Google zegt 08:00-16:30 zonder pauze.
window.SITE = {
  naam: "Garage van Hees",
  vak: "Autogarage",
  plaats: "Maastricht",
  kleuren: { merk: "#b8363d" },
  telefoon: "043 362 9934",
  whatsapp: false,
  email: "info@garagevanhees.nl",
  adres: ["Scharnerweg 137", "6224 JD Maastricht"],
  adresExtra: "De ingang van de garage is aan de Koepelstraat, tegenover huisnummer 15.",
  ctaTekst: "Afspraak maken",
  openingstijden: {
    ma: [["08:00", "12:30"], ["13:00", "16:30"]], di: [["08:00", "12:30"], ["13:00", "16:30"]], wo: [["08:00", "12:30"], ["13:00", "16:30"]],
    do: [["08:00", "12:30"], ["13:00", "16:30"]], vr: [["08:00", "12:30"], ["13:00", "16:30"]], za: null, zo: null
  },
  openingNoot: "APK zonder afspraak: maandag t/m donderdag van 09:00 tot 12:00 en van 13:00 tot 16:00 uur.",
  hero: {
    regels: ["APK zonder afspraak,", "klaar terwijl u wacht"],
    tekst: "Onderhoud en reparatie van alle merken in Maastricht. Gespecialiseerd in Mercedes-Benz.",
    foto: "img/hero.jpg", fotoPos: "50% 45%", fotoPosMobiel: "35% 50%",
    fotoAlt: "Het bakstenen pand van Garage van Hees in Maastricht",
    punten: ["APK voor benzine en diesel", "Star Diagnose voor Mercedes", "Vader en zoon in de werkplaats"]
  },
  diensten: {
    titel: "Waar kunnen we u mee helpen?",
    tekst: "Kies wat u nodig heeft. Dan staat het alvast in het formulier.",
    items: [
      { naam: "APK", tekst: "Zonder afspraak, van maandag t/m donderdag. Wordt de auto afgekeurd, dan krijgt u advies over de reparatie." },
      { naam: "Onderhoud en reparatie", tekst: "Met onderdelen van A-merken, of originele onderdelen als u dat wilt." },
      { naam: "Mercedes-Benz", tekst: "Alle werkzaamheden, met originele Star Diagnose-apparatuur." },
      { naam: "Storing uitlezen", tekst: "Brandt er een lampje op het dashboard? Wij lezen de auto uit." },
      { naam: "Airco", tekst: "Controleren, vullen, reinigen en repareren." },
      { naam: "Banden", tekst: "Zomer-, winter- en all-seasonbanden. Ook lichtmetalen velgen." },
      { naam: "Alarm inbouwen", tekst: "Met of zonder certificaat." }
    ]
  },
  werkplaats: {
    titel: "In en om de werkplaats",
    items: [
      { foto: "img/werkplaats-3.jpg", label: "Hier rijdt u het terrein op", pos: "35% 60%" },
      { foto: "img/werkplaats-2.jpg", label: "Een auto op de brug", pos: "40% 60%" },
      { foto: "img/werkplaats-1.jpg", label: "De werkplaats", pos: "50% 60%" }
    ]
  },
  over: {
    titel: "Nico en Mark, vader en zoon",
    foto: "img/over.jpg", fotoPos: "35% 50%", fotoPosMobiel: "35% 60%", fotoAlt: "Het pand van Garage van Hees, gezien vanaf de straat",
    tekst: [
      "Nico en Mark houden samen de zaak draaiende. Nico zit al meer dan 30 jaar in de autobranche. Hij onderhield onder meer de wagens van verschillende taxibedrijven.",
      "Mark werkte zeven jaar bij Garage Paul Kuijpers en werd daar eerste autotechnicus. Daardoor kent hij ook Volkswagen en Audi goed."
    ]
  },
  google: { score: "4,8", aantal: 147 },
  reviews: {
    titel: "Wat klanten zeggen",
    items: [
      { naam: "Vichjah", tekst: "Ik belde de garage voor iets kleins, omdat ik even zeker wilde weten dat er niets ernstigs aan de hand was. Ik kon gelukkig direct terecht! … Snelle, vakkundige en meedenkende service. Klasse!", sterren: 5 },
      { naam: "Jos", tekst: "Fijne garage en altijd eerlijke en grondige apk e.d. … Fijne wachtruimte met gratis soep, koffie e d. Personeel en eigenaren kundig en aardig.", sterren: 5 },
      { naam: "Mattie", tekst: "Fijne garage waar je ook als klant word behandeld. … Er was een kleine reparatie nodig. Dit werd meteen verholpen, scheelt kosten zei de monteur 👍. Absolute aanrader...", sterren: 4 }
    ]
  },
  occasions: {
    titel: "Op zoek naar een andere auto?",
    tekst: "Voor occasions kunt u terecht bij RvT Auto's.",
    knop: "Bekijk de occasions",
    link: "https://rvtautos.nl"
  },
  afspraak: {
    titel: "Afspraak maken",
    tekst: "Voor de APK hoeft u geen afspraak te maken. Voor ander werk kunt u bellen of het formulier invullen."
  }
};
