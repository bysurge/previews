window.SITE = {
  naam: "Autobedrijf GEHA",
  vak: "Autobedrijf",
  plaats: "Den Helder",
  kleuren: { merk: "#0b55a4" },
  logo: "img/logo.png", logoHoogte: 52,
  telefoon: "0223 621 008",
  whatsapp: false,
  email: "info@autobedrijfgeha.nl",
  adres: ["Kievitstraat 22", "1781 ZE Den Helder"],
  ctaTekst: "Afspraak maken",
  openingstijden: { ma: ["08:00", "17:00"], di: ["08:00", "17:00"], wo: ["08:00", "17:00"], do: ["08:00", "17:00"], vr: ["08:00", "17:00"], za: ["08:00", "12:00"], zo: null },
  openingNoot: "De carwash is 7 dagen per week open, van 07:00 tot 22:00 uur.",
  hero: {
    regels: ["Onderhoud, APK en wassen", "op één adres in Den Helder"],
    tekst: "Voor alle bekende merken, ook leaseauto's, grote bestelwagens en campers.",
    foto: "img/hero.jpg", fotoPos: "62% 60%", fotoPosMobiel: "72% 60%",
    fotoAlt: "Het pand van Autobedrijf GEHA in Den Helder, met de wasplaatsen ervoor",
    punten: ["Gratis leenfiets tijdens onderhoud", "Leenauto voor € 20 per dag", "Kleine reparatie? U kunt erop wachten"]
  },
  keurmerken: [{ naam: "BOVAG", sub: "lid" }, { naam: "APK-station", sub: "gecertificeerd" }, { naam: "Bosch", sub: "diagnosestation" }],
  diensten: {
    titel: "Waar kunnen we u mee helpen?",
    tekst: "Kies wat u nodig heeft. Dan staat het alvast in het formulier.",
    foto: "img/diensten.jpg", fotoPos: "60% 20%", fotoAlt: "Rode auto op de brug in de werkplaats van GEHA",
    items: [
      { naam: "APK", tekst: "We keuren 3500 auto's per jaar. We controleren onder meer remmen, verlichting en uitstoot." },
      { naam: "Onderhoud", tekst: "Onderhoudsbeurten voor alle bekende merken. Een grote beurt is bij bijna alle merken inclusief APK." },
      { naam: "Reparatie", tekst: "Ook voor grote bestelwagens en campers." },
      { naam: "Banden", tekst: "Zomer- en winterbanden op voorraad. Ook balanceren, uitlijnen en opslag." },
      { naam: "Storing zoeken", tekst: "Met Bosch-diagnoseapparatuur sporen we fouten in de elektronica op." },
      { naam: "Airco", tekst: "Controle en onderhoud, zodat de airco goed blijft werken." },
      { naam: "Accu", tekst: "We testen uw accu. Ook voor auto's met start-stop." }
    ]
  },
  werkplaats: {
    titel: "In onze werkplaats",
    items: [
      { foto: "img/camper.jpg", label: "Ook campers passen op de brug", pos: "30% 50%" },
      { foto: "img/motor.jpg", label: "Gijs bij een motorblok", pos: "88% 50%" },
      { foto: "img/brug.jpg", label: "Auto op de brug", pos: "50% 50%" },
      { foto: "img/banden.jpg", label: "Banden op voorraad", pos: "50% 50%" },
      { foto: "img/wasstraat.jpg", label: "De wasstraat naast de garage", pos: "18% 50%" }
    ]
  },
  over: {
    titel: "De mensen van GEHA",
    foto: "img/gijs.jpg", fotoPos: "50% 20%", fotoPosMobiel: "50% 8%", fotoAlt: "Gijs, eigenaar van Autobedrijf GEHA",
    tekst: ["Gijs is uw aanspreekpunt voor afspraken en planning. In de werkplaats vervangen we alleen wat echt nodig is. Veiligheid gaat daarbij voor."],
    team: [
      { naam: "Gijs", rol: "Eigenaar", foto: "img/t-gijs.jpg" },
      { naam: "Jaap", rol: "Chef werkplaats", foto: "img/t-jaap.jpg" },
      { naam: "Melissa", rol: "1e autotechnicus", foto: "img/t-melissa.jpg" },
      { naam: "Patrick", rol: "1e autotechnicus", foto: "img/t-patrick.jpg" },
      { naam: "Theo", rol: "1e autotechnicus", foto: "img/t-theo.jpg" },
      { naam: "Klaas", rol: "Schoonmaak", foto: "img/t-klaas.jpg" },
      { naam: "Eric", rol: "Carwash", foto: "img/t-eric.jpg" }
    ]
  },
  google: { score: "4,6", aantal: 365 },
  reviews: {
    titel: "Wat klanten zeggen",
    link: "https://www.google.com/maps/place/Autobedrijf+Geha/data=!4m7!3m6!1s0x47cf48025af18033:0xba4f69517f14306b!8m2!3d52.9485294!4d4.7647309!16s%2Fg%2F1td9psn4!19sChIJM4DxWgJIz0cRazAUf1FpT7o",
    items: [
      { naam: "Sandra T.", tekst: "Je kunt hier gewoon tussendoor even geholpen worden, zonder gedoe. De mensen hebben verstand van zaken, zijn vriendelijk en denken echt met je mee.", sterren: 5 },
      { naam: "Andre S.", tekst: "We waren hier op vakantie en hadden een probleem met onze auto. We werden direct geholpen. Zeer vriendelijk personeel.", sterren: 5 },
      { naam: "Sophie", tekst: "Konden ons tussendoor even helpen, denken mee en weten waar ze het over hebben. Iedereen erg aardig en vriendelijk.", sterren: 5 }
    ]
  },
  faq: [
    { v: "Kan ik op mijn auto wachten?", a: "Bij een kleine reparatie wel. Er staat verse koffie klaar." },
    { v: "Hoe kom ik thuis als de auto moet blijven?", a: "Tijdens onderhoud leent u gratis een van onze fietsen. Liever een auto? Onze leenauto kost € 20 per dag." },
    { v: "Mijn auto start niet meer. Wat nu?", a: "Bel 0223 621 008. We komen met de servicewagen naar u toe en slepen de auto zo nodig naar onze werkplaats." },
    { v: "Past mijn bestelwagen in de wasstraat?", a: "Ja, tot 2,50 meter breed en 2,70 meter hoog. Daarnaast zijn er 5 ruime wasplaatsen en 5 stofzuigerplaatsen." }
  ],
  afspraak: {
    titel: "Afspraak maken",
    tekst: "Bel ons of vul het formulier in. Dan bellen we u terug."
  }
};
