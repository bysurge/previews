// 't Venne (Lochem): alle inhoud van tvenne.nl (10-12-2026), inclusief hun pdf's "Informatie sauna/massage",
// pizza-arrangement, outdoor-soep-arrangement en ontbijt. Verblijf boeken via hun eigen link naar vakantieadressen.nl
// (huiscode 1953), indeling en faciliteiten van die pagina. Verblijfsprijzen staan nergens vast, dus weggelaten.
// Google-score en aantal: aangeleverd (4,4 / 46). Foto's: allemaal van hun eigen site.
const VERBLIJF = 'https://www.vakantieadressen.nl/nl/woning/Gelderland-14-personen-Lochem/1953';
window.SITE = {
  naam: "'t Venne",
  plaats: 'Lochem',
  titelExtra: 'Sauna, massage en groepsaccommodatie in Lochem',
  slogan: 'Gewoon bijzonder',
  email: 'info@tvenne.nl',
  telefoon: '0573 25 19 16',
  telefoonIntl: '31573251916',
  whatsapp: false,
  adres: 'Koopmansweg 2, 7241 RG Lochem',

  kleuren: { kalk: '#f0ede4', berk: '#e4dfd0', papier: '#faf8f2', brand: '#2f4a2c', 'brand-2': '#3d5b37', accent: '#a9582f', inkt: '#20251d', zacht: '#5e6556' },

  boeken: { url: '#beschikbaarheid', tekst: 'Reserveer de sauna' },
  google: { score: '4,4', aantal: 46, url: "https://www.google.com/maps/search/?api=1&query=Appartementen+Boerderij+Sauna+'t+Venne+Lochem" },

  hero: {
    foto: 'img/hero.jpg', fotoAlt: 'Ochtendnevel over het weiland en de laan bij ’t Venne',
    fotoPos: '62% 55%', fotoPosMobiel: '58% 50%',
    plek: 'Lochem, onder de Paaschberg',
    titel: 'Dé plek om heerlijk tot rust te komen',
    tekst: 'Een Finse en infrarood sauna, een weldadige massage en een groepsaccommodatie voor 14 personen, in een stiltegebied op loopafstand van Lochem.',
    vanaf: { prijs: 30, eenheid: 'p.p. voor 4 uur sauna', noot: 'Ook als u niet bij ons overnacht. Voor 2 tot 6 personen.' },
    knop: 'Reserveer de sauna'
  },

  intro: {
    titel: 'Uitkijken over het Achterhoekse coulisselandschap',
    tekst: [
      '’t Venne ligt net buiten en op loopafstand van het gezellige stadje Lochem, onder de Paaschberg. Gelegen in een stiltegebied geniet u van de prachtige natuur, met volop wandel- en fietsmogelijkheden.',
      'Geniet van de heerlijke sauna of laat u lekker masseren. In onze stilte- en inspiratietuin vindt u zitjes en ligstoelen tussen bloemen, vlinders en kabbelend water. En vindt u één dagje te kort? Blijf dan bij ons overnachten.'
    ],
    feiten: [
      { icoon: 'sauna', tekst: 'Finse en infrarood sauna, ook voor dagbezoekers' },
      { icoon: 'stil', tekst: 'In een stiltegebied, na 22.00 uur rust op het terrein' },
      { icoon: 'boom', tekst: 'Stilte- en inspiratietuin met een grascirkel voor yoga en meditatie' },
      { icoon: 'bed', tekst: 'Groepsaccommodatie voor 14 personen' }
    ]
  },

  ruimtes: {
    anker: 'aanbod', navNaam: 'Sauna & verblijf',
    titel: 'Sauna, verblijf en ruimte voor bezinning',
    intro: 'Kom een dagdeel ontspannen in de sauna, blijf een weekend met familie of vrienden, of organiseer zelf een workshop of retraite.',
    knop: 'Meer informatie',
    items: [
      {
        id: 'sauna', naam: 'Sauna', plaats: 'Ook voor dagbezoekers',
        foto: 'img/sauna-1.jpg', fotos: ['img/sauna-2.jpg', 'img/uitzicht.jpg', 'img/sauna-3.jpg'], fotoPos: '50% 50%',
        sfeer: 'Wilt u even heerlijk tot rust komen en lichamelijk ontspannen? Kom genieten in onze Finse en/of infrarood sauna.',
        faciliteiten: [
          { icoon: 'sauna', tekst: 'Finse sauna' },
          { icoon: 'infrarood', tekst: 'Infraroodsauna' },
          { icoon: 'klok', tekst: '4 uur, voor 2 tot 6 personen' },
          { icoon: 'koffie', tekst: 'Drankjes, lunch of daghap erbij' },
          { icoon: 'handdoek', tekst: 'Handdoeken en badjas te huur' },
          { icoon: 'boom', tekst: 'Stilte- en inspiratietuin' }
        ],
        vanaf: 30, eenheid: 'p.p. voor 4 uur', boekUrl: '#beschikbaarheid', knop: 'Kies uw moment'
      },
      {
        id: 'verblijf', naam: 'Groepsaccommodatie', plaats: 'Tot 14 personen',
        foto: 'img/verblijf-1.jpg', fotos: ['img/verblijf-2.jpg', 'img/verblijf-3.jpg', 'img/verblijf-4.jpg'], fotoPos: '50% 55%',
        sfeer: 'Drie appartementen onder één dak, elk met een eigen voordeur en van alle gemakken voorzien. Buiten volop ruimte, mooie vergezichten en boerderijdieren.',
        faciliteiten: [
          { icoon: 'bed', tekst: '7 slaapkamers voor 2 personen' },
          { icoon: 'keuken', tekst: '3 woonkamers en 3 keukens' },
          { icoon: 'handdoek', tekst: '4 badkamers' },
          { icoon: 'baby', tekst: '2 kinderstoelen en 2 ledikanten' },
          { icoon: 'boom', tekst: 'Speeltuin, skelters en fietsjes' },
          { icoon: 'sauna', tekst: 'Sauna tegen gereduceerd tarief' }
        ],
        inbegrepen: 'Ook alleen een 2-, 4- of 8-persoons accommodatie? Bel ons gerust.',
        boekUrl: VERBLIJF, knop: 'Bekijk vrije data'
      },
      {
        id: 'activiteitenruimte', naam: 'Activiteitenruimte', plaats: 'Workshops, yoga en retraites',
        foto: 'img/ruimte-1.jpg', fotos: ['img/ruimte-2.jpg', 'img/ruimte-3.jpg'], fotoPos: '50% 50%',
        sfeer: 'Op ’t Venne is ruimte voor bezinnende en verdiepende activiteiten. Huur de ruimte voor een vergadering, workshop of yogales, ook in combinatie met een verblijf.',
        faciliteiten: [
          { icoon: 'stil', tekst: 'Individuele en groepsretraites' },
          { icoon: 'koffie', tekst: 'Koffie en thee tijdens uw activiteit' },
          { icoon: 'keuken', tekst: 'Catering van biologische producten, soms uit eigen tuin' },
          { icoon: 'kalender', tekst: 'Ook meerdaags, met overnachting' }
        ],
        boekUrl: 'tel:+31573251916', knop: 'Bel voor de mogelijkheden'
      }
    ]
  },

  arrangementen: {
    navNaam: 'Prijzen',
    titel: 'Sauna en massage',
    intro: 'De sauna is af te huren voor minimaal 2 en maximaal 6 personen. U hoeft hiervoor geen gast te zijn van onze accommodatie.',
    items: [
      { naam: 'Sauna', duur: '4 uur', prijs: 30, eenheid: 'per persoon',
        inbegrepen: ['Finse en/of infrarood sauna', 'Voor 2 tot 6 personen', 'Ook zonder overnachting'],
        extra: 'Set handdoeken (badlaken en handdoek) € 7,50, badjas € 7,50. Accommodatiegasten betalen een gereduceerd tarief.',
        knop: 'Kies uw moment', boekUrl: '#beschikbaarheid' },
      { naam: '10-badenkaart', duur: '10 keer 4 uur sauna', prijs: 270, eenheid: 'totaal',
        inbegrepen: ['Niet persoonsgebonden', 'Finse en/of infrarood sauna'],
        knop: 'Vraag de kaart aan', boekUrl: "mailto:info@tvenne.nl?subject=10-badenkaart%20't%20Venne" },
      { naam: 'Massage', duur: '30 of 60 minuten', prijs: 25, eenheid: 'per half uur',
        inbegrepen: ['Bij Debbie, holistisch massagetherapeut sinds 2007', 'In overleg een passende massagevorm', 'Om te ontspannen of bij klachten'],
        extra: '60 minuten € 50. Bel Debbie voor een afspraak: 06 34 87 09 94.',
        knop: 'Bel Debbie', boekUrl: 'tel:+31634870994' }
    ],
    voetnoot: 'Iets eten of drinken bij de sauna? Koffie € 2,50, kaneelcake van de Lochemse bakker € 3,00, lunch vanaf € 5,50 en ’s avonds een daghap voor € 15,00. Geef uw wensen graag vooraf door.'
  },

  tijdsloten: {
    modus: 'slots',
    titel: 'Kies uw saunamoment',
    tekst: 'U huurt de sauna voor 4 uur, met minimaal 2 en maximaal 6 personen. Kies een dag en een dagdeel en vraag het moment aan per mail, of bel ons op 0573 25 19 16.',
    noot: 'Wilt u eten of drinken erbij? Geef uw eet- en drinkwensen bij de reservering aan.',
    wat: 'de sauna reserveren',
    duur: [{ label: '4 uur', prijs: '€ 30 p.p.' }], duurStart: 0,
    personen: { start: 2, min: 2, max: 6, toeslag: '€ 30 per persoon' },
    tijdLabel: 'Welk dagdeel?',
    tijden: ['Overdag', '’s Avonds']
  },

  verloop: {
    titel: 'Zo verloopt uw saunabezoek',
    stappen: [
      { titel: 'Reserveer', tekst: 'Vraag uw moment aan per mail of telefoon, voor 2 tot 6 personen.' },
      { titel: 'Geef uw wensen door', tekst: 'Wij werken met verse producten en zijn tegen voedselverspilling. Laat daarom vooraf weten wat u wilt eten of drinken.' },
      { titel: 'Vier uur ontspannen', tekst: 'Geniet van de Finse en/of infrarood sauna en rust uit in de stilte- en inspiratietuin.' },
      { titel: 'Massage erbij', tekst: 'Laat u behandelen met een weldadige massage. Bel Debbie voor een afspraak.' }
    ]
  },

  meenemen: {
    titel: 'Goed om te weten',
    aanwezigTitel: 'Te huur of te bestellen',
    aanwezig: [
      { icoon: 'handdoek', tekst: 'Set handdoeken (badlaken en handdoek) € 7,50' },
      { icoon: 'handdoek', tekst: 'Badjas € 7,50' },
      { icoon: 'koffie', tekst: 'Koffie, thee met verse munt of gember, frisdrank, bier en wijn' },
      { icoon: 'keuken', tekst: 'Tosti, broodje gezond, maaltijdsalade of verse soep' }
    ],
    meenemenTitel: 'Tijdens uw verblijf',
    meenemen: [
      { icoon: 'koffie', tekst: 'Ontbijtbuffet € 12,50, kinderen 4 t/m 12 jaar € 10,50' },
      { icoon: 'vuur', tekst: 'Pizza bakken in de steenoven of het outdoor-soep-arrangement' },
      { icoon: 'vink', tekst: 'Fietsen huren vanaf € 12,50 per dag' }
    ],
    regelsTitel: 'Huisregels',
    regels: [
      { icoon: 'stil', tekst: 'Na 22.00 uur graag stil op het buitenterrein' },
      { icoon: 'stil', tekst: 'Geen elektronische geluidsdragers buiten de vakantiehuizen' },
      { icoon: 'stil', tekst: 'Niet geschikt voor groepen die uitbundig en ’s nachts willen feesten' }
    ]
  },

  reviews: {
    items: [
      { tekst: 'Wat een heerlijke plek! Rust buiten in de prachtige tuinen, mooie omgeving. Heerlijke massage. Gezellig samen pizza gebakken, goed verzorgd.', naam: 'Betsy', bron: 'Gast, cijfer 10' },
      { tekst: 'Met een gezelschap van 14 personen hebben we een heerlijke week gehad op deze fantastische plek. Het overtrof onze verwachtingen!', naam: 'Marjolein', bron: 'Gast, cijfer 10' },
      { tekst: 'Geweldig familieweekend in ’t Venne & mooie omgeving gehad! Bevlogen eigenaars die je graag meer vertellen over de omgeving.', naam: 'Joke', bron: 'Gast, cijfer 9' }
    ]
  },

  route: {
    titel: 'Route en contact',
    tekst: 'Op zoek naar een plek om tot rust te komen, een groepsaccommodatie of een wellnessdag? Neem gerust contact met ons op. Lochem ligt op 1,7 km, dus u kunt het centrum zo te voet bereiken.',
    adressenTitel: 'Adres',
    adressen: [{ naam: "'t Venne", adres: 'Koopmansweg 2, 7241 RG Lochem' }]
  },

  faq: [
    { v: 'Moet ik bij u overnachten om de sauna te gebruiken?', a: 'Nee. De sauna is af te huren voor minimaal 2 tot maximaal 6 personen, ook als u geen gast bent van onze accommodatie. Voor accommodatiegasten geldt een gereduceerd tarief; neem hiervoor contact op met de beheerder.' },
    { v: 'Wat kost de sauna?', a: 'Voor 4 uur betaalt u € 30 per persoon. Een 10-badenkaart kost € 270 en is niet persoonsgebonden. Een set handdoeken of een badjas huurt u voor € 7,50.' },
    { v: 'Kan ik bij de sauna iets eten of drinken?', a: 'Ja. Komt u in de avonduren, dan serveren wij een daghap voor € 15,00. Voor een lunch kunnen wij ook zorgen, zoals een tosti, broodje gezond, maaltijdsalade of verse soep. Omdat wij met verse producten werken, vragen we u uw eet- en drinkwensen vooraf door te geven.' },
    { v: 'Hoe maak ik een afspraak voor een massage?', a: 'Bel Debbie op 06 34 87 09 94. In overleg wordt een passende massagevorm gekozen. Een half uur kost € 25, een uur € 50.' },
    { v: 'Kan ik ook een kleiner deel van de accommodatie huren?', a: 'Ja. Wilt u alleen een 2-, 4- of 8-persoons accommodatie huren, neem dan telefonisch contact met ons op via 0573 25 19 16.' },
    { v: 'Kan ik ontbijt bijboeken?', a: 'Ja. Het team van ’t Venne zet een gevarieerd ontbijtbuffet voor u klaar: € 12,50 per volwassene en € 10,50 voor kinderen van 4 t/m 12 jaar. Geef het aan bij uw boeking, samen met eventuele dieetwensen.' },
    { v: 'Welke activiteiten kan ik nog meer doen?', a: 'Bijvoorbeeld pizza bakken in een echte steenoven (€ 19,50 p.p., kinderen 4 t/m 10 jaar € 15,00) of het outdoor-soep-arrangement in de houtgestookte pan (€ 13,50 p.p., kinderen € 10,00, vanaf 10 deelnemers). Ook kunt u fietsen huren vanaf € 12,50 per dag, en wandel- en fietsroutes zijn bij ons verkrijgbaar.' },
    { v: 'Is ’t Venne geschikt voor feesten?', a: 'Nee. Om voldoende rust te waarborgen vragen we onze gasten na 22.00 uur stil te zijn op het buitenterrein, en elektronische geluidsdragers buiten de vakantiehuizen zijn niet toegestaan.' }
  ],

  slotTitel: 'Even heerlijk tot rust komen?'
};
