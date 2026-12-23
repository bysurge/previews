window.SITE = {
  naam: "EvidentBouw", vak: "Aannemer", plaats: "Zeist",
  logo: "img/logo.png", logoVorm: "breed", logoHoogte: 58,
  kleuren: { accent: "#f39a1d", brand: "#46403a" },
  telefoon: "030 30 30 014", telBel: "+31303030014", email: "info@evidentbouw.nl",
  adres: ["De La Reylaan 34 52", "3707 TM Zeist"],
  voetTekst: "Woningvergroting, renovatie en restauratie in Zeist en de regio Utrecht.",
  google: { score: "5,0", aantal: 29 },
  hero: {
    titel: "Uw huis groter, warmer en nog steeds uzelf",
    tekst: "Wij vergroten, renoveren en restaureren woningen in de regio Utrecht. Duurzaam gebouwd, met respect voor wat er al staat.",
    foto: "img/hero.jpg", fotoPos: "50% 60%", fotoPosMobiel: "45% 50%", fotoAlt: "Hal van een monumentale villa met groen geschilderde trap en lambrisering",
    foto2: "img/hero-2.jpg", foto2Pos: "50% 60%", foto2Alt: "Woning met uitbouw en grote glazen deuren aan de tuin",
    project: { label: "Gerestaureerde trap en hal", sub: "villa uit begin 1900" },
    punten: ["Nooit vooruit betalen", "Eén vast aanspreekpunt", "Bouwen met biobased materialen"]
  },
  projecten: {
    titel: "Huizen waar we aan werkten",
    tekst: "Van een monumentale villa tot een uitbouw met schuine glaswand. Klik op de knoppen voor meer foto's van hetzelfde project.",
    items: [
      { naam: "Monumentale villa uit begin 1900", tekst: "Het hele huis is gerestaureerd met behoud van de originele details. Tegelijk is het geïsoleerd met biobased materialen. Het resultaat is een A+++ energielabel, nog zonder de zonnepanelen mee te rekenen.",
        feiten: [{ label: "Energielabel", tekst: "A+++" }],
        fotos: [
          { foto: "img/villa-keuken.jpg", fase: "Keuken", alt: "Keuken met donker eiland in de villa" },
          { foto: "img/villa-eetkamer.jpg", fase: "Eetkamer", alt: "Eetkamer met houten schuifdeuren en visgraatvloer" },
          { foto: "img/villa-gevel.jpg", fase: "Buitenkant", pos: "50% 45%", alt: "Villa met rood pannendak, balkon en zwarte luiken" } ] },
      { naam: "Uitbouw bij een jaren 30-woning", tekst: "Een ontwerp met Kraal architecten: baksteen, een schuine glaswand en veel licht. De woning is geïsoleerd en krijgt steeds verse lucht.",
        fotos: [ { foto: "img/uitbouw-keuken.jpg", fase: "Binnen", alt: "Keuken met eiland van groen natuursteen onder een daklicht" }, { foto: "img/uitbouw-buiten.jpg", fase: "Buiten", alt: "Bakstenen uitbouw met schuine glaswand en schuifpui" } ] },
      { naam: "Bijgebouw bij een jaren 20-huis", tekst: "Het nieuwe bijgebouw past bij de stijl van het huis. Een glazen gang verbindt oud en nieuw.",
        fotos: [ { foto: "img/bijgebouw-2.jpg", fase: "De verbinding", alt: "Glazen gang tussen het bakstenen huis en het zwarte bijgebouw" }, { foto: "img/bijgebouw.jpg", fase: "Tuinkant", alt: "Zwart houten bijgebouw met witte deuren naast een bakstenen huis" } ] },
      { naam: "Vrijstaande villa van boven tot onder", tekst: "Samen met MAD Interiors is deze eenvoudige woning van beneden tot boven aangepakt.",
        fotos: [
          { foto: "img/meta-bad.jpg", fase: "Wastafel", alt: "Marmeren wastafel met ronde spiegels" },
          { foto: "img/meta-keuken.jpg", fase: "Marmeren blad", alt: "Marmeren blad met een vaas en doorkijk naar de badkamer" },
          { foto: "img/meta-buiten.jpg", fase: "Buitenkant", pos: "50% 55%", alt: "Witte villa met terras en gazon" } ] },
      { naam: "Jaren 30-woning, duurzaam in stijl", tekst: "Een twee-onder-een-kapwoning met warmtepomp en zonnepanelen. De glas-in-loodramen en de sfeer bleven. Energielabel A++, ontwerp met Kraal architecten.",
        fotos: [ { foto: "img/jaren30-keuken.jpg", fase: "Keuken", alt: "Donkere keuken met houten kastenwand" }, { foto: "img/jaren30-deur.jpg", fase: "Voordeur", alt: "Ronde voordeur met glas-in-lood" } ] },
      { naam: "Bakkerij Bbrood", tekst: "Verbouwing van een biologische bakkerij in het centrum van Amsterdam.", plaats: "Amsterdam",
        fotos: [ { foto: "img/bakkerij-1.jpg", fase: "Tijdens het werk", alt: "Twee vakmannen plaatsen wandtegels in de winkel" }, { foto: "img/bakkerij-2.jpg", fase: "Bijna open", alt: "De winkel met houten toonbank en ballonnen" } ] }
    ],
    losTitel: "Ook van ons",
    los: [
      { foto: "img/los-lichtstraat.jpg", label: "Uitbouw met lichtstraten", alt: "Zwarte houten uitbouw met witte deuren aan de tuin" },
      { foto: "img/los-leefkeuken.jpg", label: "Aanbouw voor een leefkeuken", alt: "Lichte aanbouw met lange houten eettafel" },
      { foto: "img/los-villa.jpg", label: "Renovatie van een villa", alt: "Lichte woonkamer met hoge ramen en gele stoel" },
      { foto: "img/los-school.jpg", label: "School geïsoleerd, nieuwe kozijnen", alt: "Schoolgebouw met oranje gevel" },
      { foto: "img/los-paviljoen.jpg", label: "Klimaatpaviljoen De Boswerf", sub: "Zeist", alt: "Houten paviljoen met schuin dak tussen het groen" },
      { foto: "img/los-bad.jpg", label: "Badkamer onder de kap", alt: "Badkamer met vrijstaand bad en dakraam" }
    ]
  },
  diensten: {
    titel: "Wat we voor u doen",
    tekst: "Alle kennis is in huis, van timmerwerk tot afwerking.",
    foto: "img/team.jpg", fotoPos: "50% 70%", fotoAlt: "Het team van EvidentBouw voor de werkplaats in Zeist",
    items: [
      { naam: "Woningvergroting", kort: "Uitbouw", tekst: "Een uitbouw, extra slaapkamer, dakkapel of bijgebouw, op maat gemaakt en passend bij uw huis." },
      { naam: "Renovatie", tekst: "Uw huis opnieuw ingedeeld, geïsoleerd en afgewerkt, met behoud van het karakter." },
      { naam: "Restauratie", tekst: "Onze vakmensen kennen de oude ambachtelijke werkwijzen. Zo blijven de details van een monument bewaard." },
      { naam: "Duurzaam bouwen", kort: "Verduurzamen", tekst: "Biobased isolatie, warmtepomp en zonnepanelen. In de winter makkelijker warm, in de zomer langer koel." },
      { naam: "Zakelijk verbouwen", kort: "Zakelijk", tekst: "Voor winkels, scholen en kantoren. We denken mee over hoe u tijdens de bouw kunt doorwerken." }
    ]
  },
  werkwijze: {
    titel: "Zo verloopt uw verbouwing",
    tekst: "U heeft één projectleider die u op de hoogte houdt.",
    foto: "img/leidingen.jpg", fotoAlt: "Netjes aangelegde leidingen in een technische ruimte",
    stappen: [
      { naam: "Kennismaken", tekst: "We bespreken uw wensen, het budget en wanneer u wilt beginnen." },
      { naam: "Offerte en planning", tekst: "U krijgt een offerte op maat. We nemen die samen door en passen aan waar nodig." },
      { naam: "Vergunningen", tekst: "We adviseren wat er nodig is en brengen u zo nodig in contact met een expert." },
      { naam: "Bouw en afwerking", tekst: "U hoort regelmatig hoe het gaat. De projectleider controleert het werk." },
      { naam: "Oplevering", tekst: "We lopen alles samen na. Ook daarna kunt u ons bellen met vragen." }
    ]
  },
  over: {
    titel: "Dennis, Jesse en een vaste ploeg",
    tekst: [
      "Directeur Dennis van de Kant bespreekt uw wensen en laat zien wat er mogelijk is. Rens van Dijk maakt de kostenraming en Jesse Noordermeer leidt de uitvoering.",
      "We sturen pas een factuur als het werk is begonnen, dus u betaalt nooit vooruit. Afspraken zijn duidelijk en die komen we na."
    ],
    foto: "img/zolder.jpg", fotoPos: "50% 60%", fotoAlt: "Zolder met houten balken tijdens de verbouwing"
  },
  reviews: {
    titel: "Wat klanten op Google schrijven",
    items: [
      { tekst: "Jesse kwam dezelfde middag nog kijken, zag wat er constructief mis was gegaan en heeft een ingenieur een degelijk rapport op laten stellen. … Ze hebben het uitstekend opgelost en tot in detail afgewerkt.", naam: "Jill" },
      { tekst: "Vooral op het gebied van isolatie zijn het absolute toppers. Ook het timmerwerk is van hoog niveau en alles is tot in de puntjes netjes afgewerkt.", naam: "Wendy", plaats: "Maarn" },
      { tekst: "Als klant word je serieus genomen en afspraken worden nagekomen. Er wordt heel netjes gewerkt …", naam: "Grenor" },
      { tekst: "Jullie namen onze zorgen uit handen en vanaf het begin zijn jullie alle afspraken nagekomen, geen vertraging, jullie zorgen dat het geregeld wordt.", naam: "Lois" }
    ]
  },
  faq: [
    { v: "Moet ik vooruit betalen?", a: "Nee. We factureren pas na de start van de werkzaamheden." },
    { v: "Helpt u met de vergunning?", a: "We adviseren welke vergunningen nodig zijn. Als het nodig is, brengen we u in contact met een expert." },
    { v: "Wat zijn biobased materialen?", a: "Materialen met een natuurlijke oorsprong. Er komen bij het verwerken geen schadelijke stoffen vrij en ze zorgen voor een prettig klimaat in huis." },
    { v: "Werkt u ook aan monumenten?", a: "Ja. Restauratie van monumentale panden is een van onze specialiteiten." }
  ],
  werkgebied: { titel: "Waar we werken", tekst: "We zitten in Zeist en werken vooral in de regio Utrecht." },
  contact: { titel: "Vertel ons over uw huis", tekst: "Schrijf kort wat u wilt veranderen. Bellen of mailen mag natuurlijk ook.", voorbeeld: "Bijvoorbeeld: een uitbouw aan de achterkant en betere isolatie" }
};
