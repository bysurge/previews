// Sjabloon badkamerrenovatie (17-12). Bouwt de pagina uit window.SITE (data.js), zelfde schema als sjabloon-schilder.
// Elke sectie is optioneel en wordt los opgebouwd: een fout of ontbrekend veld haalt alleen die sectie weg, nooit de pagina.
// Extra velden (allemaal optioneel): *woord* in koppen = schuin accent; hero.project {label, sub} = bijschrift op de
// hero-foto; voorNa.items[].sub = regel onder de slider (bv. "Dordrecht · 9 werkdagen"); werkwijze.stappen[].duur;
// reviews.items[].plaats; plaatsen (los, als werkgebied ontbreekt). Google-score wordt alleen getoond vanaf 4,5.
// Inspiratie: vakmensen/sjabloon-badkamer-INSPIRATIE.md
(function () {
  const S = window.SITE || {};
  const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const k = s => e(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');            // koppen: *woord* = schuin accent
  const plat = s => String(s ?? '').replace(/\*/g, '');
  const L = x => Array.isArray(x) ? x.filter(v => v != null && v !== '') : (x ? [x] : []);
  const wa = S.telefoonIntl && S.whatsapp !== false ? `https://wa.me/${String(S.telefoonIntl).replace(/\D/g, '')}` : null;
  const telNr = S.telBel || (S.telefoonIntl ? '+' + String(S.telefoonIntl).replace(/\D/g, '') : (S.telefoon ? String(S.telefoon).replace(/[^\d+]/g, '') : ''));
  const tel = telNr ? `tel:${telNr}` : null;
  const naam = S.naam || 'Badkamerspecialist', kort = S.kortNaam || naam;
  const score = S.google ? parseFloat(String(S.google.score).replace(',', '.')) : 0;
  const G = S.google && score >= 4.5 ? S.google : null;                   // onder 4,5: score nergens tonen
  const n1 = v => String(v).replace('.', ',');

  const I = {
    ster: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.6l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.3l-5.8 3.1 1.2-6.5L2.6 9.4l6.5-.8z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.25-.12-1.47-.72-1.7-.8s-.39-.12-.56.12-.64.8-.79.97-.29.19-.54.06a6.7 6.7 0 01-3.34-2.92c-.25-.43.25-.4.72-1.34a.45.45 0 00-.02-.43c-.06-.12-.56-1.35-.77-1.85s-.41-.42-.56-.43h-.48a.92.92 0 00-.67.31 2.8 2.8 0 00-.87 2.08 4.9 4.9 0 001 2.6 11.2 11.2 0 004.3 3.8c1.6.69 2.23.75 3.03.63a2.6 2.6 0 001.7-1.2 2.1 2.1 0 00.15-1.2c-.06-.1-.23-.17-.48-.29z"/></svg>',
    tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5h17v11h-17z M3.5 7l8.5 6 8.5-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0113 0c0 4.9-6.5 11-6.5 11z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    pijl: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    greep: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    vink: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    druppel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5c3 4 6 7.4 6 10.6a6 6 0 01-12 0c0-3.2 3-6.6 6-10.6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    g: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 01-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.4-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0012 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 010-4.2V7.1H2.2a11 11 0 000 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.1-3.1A11 11 0 002.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>'
  };
  const sterren = (n = 5) => `<span class="stars" aria-label="${n} sterren">${I.ster.repeat(Math.max(1, Math.min(5, n)))}</span>`;

  const H = S.hero || {}, M = S.intro, DI = S.diensten, V = S.voorNa, GA = S.galerij, W = S.werkwijze, GU = S.garantie,
    R = S.reviews, O = S.over, F = L(S.faq), B = S.band, C = S.contact || {};
  const WG = S.werkgebied || (S.plaatsen ? { titel: 'Werkgebied', plaatsen: S.plaatsen } : null);
  const vItems = V ? L(V.items).filter(x => x.voor && x.na) : [];
  const gItems = GA ? L(GA.items).filter(x => x.foto) : [];
  const dItems = DI ? L(DI.items).filter(x => x.naam) : [];
  const stappen = W ? L(W.stappen).filter(x => x.naam) : [];
  const rItems = R ? L(R.items).filter(x => x.tekst) : [];

  // Titel, kleuren, beschrijving
  document.title = `${naam} · ${S.titelExtra || ((S.vak || 'Badkamerspecialist') + (S.plaats ? ' in ' + S.plaats : ''))}`;
  if (S.kleuren) for (const [key, v] of Object.entries(S.kleuren)) if (v) document.documentElement.style.setProperty('--' + key, v);
  if (S.logoHoogte) document.documentElement.style.setProperty('--logo-h', S.logoHoogte + 'px');
  if (H.tekst) { const d = document.createElement('meta'); d.name = 'description'; d.content = H.tekst; document.head.appendChild(d); }

  // Hero-foto: eigen foto, anders eerste projectfoto of 'na'-foto
  const heroFoto = H.foto || (gItems[0] && gItems[0].foto) || (vItems[0] && vItems[0].na) || null;

  const logoBron = S.logoKlein || S.logo;
  const brand = () => `${logoBron ? `<img src="${e(logoBron)}" alt="" class="${e(S.logoVorm || '')}">` : ''}${S.logoMetNaam === false && logoBron ? '' : `<span>${e(kort)}</span>`}`;
  const nav = [vItems.length && ['#voor-na', 'Voor en na'], gItems.length && ['#projecten', (GA && GA.navNaam) || 'Projecten'],
    dItems.length && ['#diensten', (DI && DI.navNaam) || 'Diensten'], stappen.length && ['#werkwijze', (W && W.navNaam) || 'Werkwijze'],
    GU && ['#garantie', GU.navNaam || 'Garantie'], O && ['#over', O.navNaam || 'Over ons'], ['#contact', 'Contact']].filter(Boolean);
  const tweedeKnop = (licht) => wa ? `<a class="btn ${licht ? 'btn-glas' : 'btn-lijn'}" href="${wa}" target="_blank" rel="noopener">${I.wa}<span>${e(S.waTekst || 'WhatsApp')}</span></a>`
    : tel ? `<a class="btn ${licht ? 'btn-glas' : 'btn-lijn'}" href="${tel}">${I.tel}<span>${e(S.telefoon || 'Bellen')}</span></a>` : '';
  const knoppen = (licht) => `<a class="btn ${licht ? 'btn-licht' : 'btn-vol'}" href="#contact">${e(S.ctaTekst || 'Vraag een offerte aan')}</a>${tweedeKnop(licht)}`;
  const kicker = (t, cls = '') => t ? `<p class="kicker ${cls}">${e(t)}</p>` : '';
  const kop = (kick, titel, tekst, cls = '') => `<div class="sk ${cls}"><div>${kicker(kick)}${titel ? `<h2>${k(titel)}</h2>` : ''}</div>${tekst ? `<p class="lede">${k(tekst)}</p>` : ''}</div>`;
  const pos = p => p ? ` style="object-position:${e(p)}"` : '';

  const secties = {
    nav: () => `<header class="nav" id="nav"><div class="wrap nav-in">
  <a class="merk" href="#top" aria-label="${e(naam)}">${brand()}</a>
  <nav class="menu" aria-label="Menu">${nav.map(n => `<a href="${n[0]}">${e(n[1])}</a>`).join('')}</nav>
  <div class="nav-acties">${tel ? `<a class="nav-tel" href="${tel}" aria-label="Bel ${e(S.telefoon || '')}">${I.tel}<span>${e(S.telefoon || 'Bellen')}</span></a>` : ''}<a class="btn btn-vol btn-klein" href="#contact">${e(S.navCta || 'Offerte')}</a></div>
</div></header>`,

    hero: () => {
      const regels = L(H.regels).length ? L(H.regels) : [S.titelExtra || naam];
      const rating = G ? `<a class="h-score" href="#reviews"><span class="g">${I.g}</span>${sterren()}<span><b>${e(n1(G.score))}</b> uit ${e(G.aantal)} Google-${G.aantal == 1 ? 'review' : 'reviews'}</span></a>`
        : H.badge ? `<p class="h-score"><span class="g vink">${I.vink}</span><span>${e(H.badge)}</span></p>` : '';
      const foto = heroFoto ? `<div class="h-foto">${H.fotoMobiel ? `<picture><source media="(max-width:860px)" srcset="${e(H.fotoMobiel)}">` : ''}<img src="${e(heroFoto)}" alt="${e(H.fotoAlt || '')}" fetchpriority="high" style="--pd:${e(H.fotoPos || '50% 50%')};--pm:${e(H.fotoPosMobiel || H.fotoPos || '50% 50%')}">${H.fotoMobiel ? '</picture>' : ''}
        ${H.project && H.project.label ? `<p class="h-bijschrift"><b>${e(H.project.label)}</b>${H.project.sub ? `<span>${e(H.project.sub)}</span>` : ''}</p>` : ''}</div>` : '';
      return `<section class="hero${heroFoto ? '' : ' zonder-foto'}" id="top">${foto}
  <div class="h-tekst"><div class="h-in">${rating}
    <h1>${regels.map(r => `<span>${k(r)}</span>`).join(' ')}</h1>
    ${H.tekst ? `<p class="h-lede">${e(H.tekst)}</p>` : ''}
    <div class="btns">${knoppen(false)}</div>
    ${L(H.punten).length ? `<ul class="h-punten">${L(H.punten).map(p => `<li>${I.vink}${e(p)}</li>`).join('')}</ul>` : ''}
  </div></div>
</section>`;
    },

    strook: () => L(S.marquee).length ? `<div class="strook"><div class="wrap"><ul>${L(S.marquee).map(m => `<li>${e(m)}</li>`).join('')}</ul></div></div>` : '',

    spoed: () => S.spoed ? `<section class="spoed"><div class="wrap spoed-in">
  <span class="spoed-ico">${I.druppel}</span><p><b>${e(S.spoed.titel)}</b>${S.spoed.tekst ? `<span>${e(S.spoed.tekst)}</span>` : ''}</p>
  <div class="btns">${tel ? `<a class="btn btn-licht" href="${tel}">${I.tel}<span>${e(S.spoed.knop || ('Bel ' + (S.telefoon || '')))}</span></a>` : ''}${wa ? `<a class="btn btn-glas" href="${wa}" target="_blank" rel="noopener">${I.wa}<span>Stuur een foto</span></a>` : ''}</div>
</div></section>` : '',

    intro: () => M && (M.tekst || L(M.stats).length) ? `<section class="intro"><div class="wrap intro-in">
  <div>${kicker(M.kicker)}${M.tekst ? `<p class="statement">${k(M.tekst)}</p>` : ''}</div>
  ${L(M.stats).length ? `<dl class="stats">${L(M.stats).map(s => `<div><dt>${e(s.getal)}</dt><dd>${e(s.label)}</dd></div>`).join('')}</dl>` : ''}
</div></section>` : '',

    keurmerken: () => L(S.keurmerken).length ? `<section class="keur"><div class="wrap keur-in"><p class="kicker">${e(S.keurmerkenTitel || 'Erkend en gecertificeerd')}</p><ul>${L(S.keurmerken).map(x => `<li>${x.logo ? `<img src="${e(x.logo)}" alt="${e(x.naam)}" loading="lazy">` : ''}<span>${e(x.naam)}${x.sub ? `<small>${e(x.sub)}</small>` : ''}</span></li>`).join('')}</ul></div></section>` : '',

    voorNa: () => {
      if (!vItems.length) return '';
      const x = vItems[0];
      return `<section class="vn" id="voor-na"><div class="wrap">
  ${kop(V.kicker || 'Voor en na', V.titel || 'Van oud naar nieuw', V.tekst, 'licht')}
  ${vItems.length > 1 ? `<div class="tabs" role="tablist">${vItems.map((v, i) => `<button class="tab" role="tab" aria-selected="${i === 0}" data-i="${i}">${e(v.naam || ('Project ' + (i + 1)))}</button>`).join('')}</div>` : ''}
  <div class="slider" id="slider" style="--pos:50%">
    <img class="na" src="${e(x.na)}" alt="${e(x.naam || 'Badkamer')}, na">
    <img class="voor" src="${e(x.voor)}" alt="${e(x.naam || 'Badkamer')}, voor">
    <span class="lbl l">Voor</span><span class="lbl r">Na</span><span class="bar"></span><span class="knop">${I.greep}</span>
    <input type="range" min="0" max="100" value="50" aria-label="Schuif tussen voor en na">
  </div>
  <p class="vn-sub" id="vn-sub"><b>${e(x.naam || '')}</b>${x.sub ? `<span>${e(x.sub)}</span>` : ''}</p>
  ${V.paar && V.paar.voor && V.paar.na ? `<div class="paar"><figure><img src="${e(V.paar.voor)}" alt="Voor" loading="lazy"><figcaption>Voor</figcaption></figure><figure><img src="${e(V.paar.na)}" alt="Na" loading="lazy"><figcaption>Na</figcaption></figure>${V.paar.tekst ? `<p>${e(V.paar.tekst)}</p>` : ''}</div>` : ''}
</div></section>`;
    },

    projecten: () => {
      if (!gItems.length) return '';
      const fig = (d, cls = '') => `<figure class="${cls}"><div class="pf"><img src="${e(d.foto)}" alt="${e(d.alt || d.label || 'Project')}" loading="lazy"${pos(d.pos)}></div>${d.label || d.sub ? `<figcaption>${d.label ? `<b>${e(d.label)}</b>` : ''}${d.sub ? `<span>${e(d.sub)}</span>` : ''}</figcaption>` : ''}</figure>`;
      const [a, ...rest] = gItems.slice(0, 7), zij = rest.slice(0, 2), onder = rest.slice(2);
      return `<section class="projecten" id="projecten"><div class="wrap">
  ${kop(GA.kicker || 'Projecten', GA.titel || 'Recent opgeleverd', GA.tekst)}
  <div class="pj-top${zij.length ? '' : ' enkel'}">${fig(a, 'groot')}${zij.length ? `<div class="pj-zij n${zij.length}">${zij.map(d => fig(d)).join('')}</div>` : ''}</div>
  ${onder.length ? `<div class="pj-rest n${onder.length}">${onder.map(d => fig(d)).join('')}</div>` : ''}
</div></section>`;
    },

    diensten: () => {
      if (!dItems.length) return '';
      return `<section class="diensten" id="diensten"><div class="wrap">
  ${kop(DI.kicker || 'Diensten', DI.titel || 'Wat we voor u doen', DI.tekst)}
  <ol class="d-lijst">${dItems.map((d, i) => `<li class="d-rij${d.foto ? '' : ' zonder'}">
    ${d.foto ? `<div class="d-foto"><img src="${e(d.foto)}" alt="${e(d.naam)}" loading="lazy"${pos(d.pos)}></div>` : ''}
    <div class="d-nr">${String(i + 1).padStart(2, '0')}</div>
    <div class="d-txt"><h3>${e(d.naam)}</h3>${d.tekst ? `<p>${e(d.tekst)}</p>` : ''}${L(d.punten).length ? `<ul>${L(d.punten).map(p => `<li>${I.vink}${e(p)}</li>`).join('')}</ul>` : ''}
      <a class="link" href="#contact" data-soort="${e(d.soort || d.naam)}">${e(d.knop || DI.knop || 'Offerte aanvragen')} ${I.pijl}</a></div>
  </li>`).join('')}</ol>
  ${L(DI.meer).length ? `<div class="d-meer">${L(DI.meer).map(d => `<div><b>${e(d.naam)}</b>${d.tekst ? `<p>${e(d.tekst)}</p>` : ''}</div>`).join('')}</div>` : ''}
</div></section>`;
    },

    werkwijze: () => {
      if (!stappen.length) return '';
      return `<section class="werkwijze" id="werkwijze"><div class="wrap">
  <div class="ww-kop${W.foto ? ' met-foto' : ''}">${kop(W.kicker || 'Werkwijze', W.titel || 'Zo verloopt uw verbouwing', W.tekst)}
    ${W.foto ? `<div class="ww-foto"><img src="${e(W.foto)}" alt="${e(W.fotoAlt || '')}" loading="lazy"${pos(W.fotoPos)}></div>` : ''}</div>
  <ol class="stappen n${Math.min(stappen.length, 6)}">${stappen.map((s, i) => `<li><span class="st-nr">${i + 1}</span>${s.duur ? `<span class="st-duur">${e(s.duur)}</span>` : ''}<h3>${e(s.naam)}</h3>${s.tekst ? `<p>${e(s.tekst)}</p>` : ''}</li>`).join('')}</ol>
</div></section>`;
    },

    garantie: () => {
      if (!GU) return '';
      const jaren = L(GU.jaren).filter(j => j.jaar), lijst = GU.lijst && L(GU.lijst.punten).length ? GU.lijst : null;
      if (!jaren.length && !lijst && !GU.tekst) return '';
      return `<section class="garantie" id="garantie"><div class="wrap gu-in">
  <div>${kicker(GU.kicker || 'Garantie')}<h2>${k(GU.titel || 'Zekerheid na de oplevering')}</h2>${GU.tekst ? `<p class="lede">${e(GU.tekst)}</p>` : ''}
    ${jaren.length ? `<ul class="jaren">${jaren.map(j => `<li><b>${e(j.jaar)}</b><span>${e(j.tekst)}</span></li>`).join('')}</ul>` : ''}</div>
  ${lijst ? `<div class="gu-lijst"><h3>${e(lijst.titel || 'Altijd inbegrepen')}</h3>${lijst.tekst ? `<p>${e(lijst.tekst)}</p>` : ''}<ul>${L(lijst.punten).map(p => `<li>${I.vink}${e(p)}</li>`).join('')}</ul>
    ${L(GU.merken).length ? `<p class="merken">${e(GU.merkenTekst || 'Wij werken met')} <b>${L(GU.merken).map(e).join('</b>, <b>')}</b>.</p>` : ''}</div>` : ''}
</div></section>`;
    },

    reviews: () => {
      if (!rItems.length) return '';
      const [eerste, ...rest] = rItems;
      const voet = r => `<footer><b>${e(r.naam || '')}</b>${r.plaats ? `<span>${e(r.plaats)}</span>` : ''}${sterren(r.sterren || 5)}</footer>`;
      return `<section class="reviews" id="reviews"><div class="wrap">
  <div class="sk"><div>${kicker(R.kicker || 'Reviews')}<h2>${k(R.titel || 'Wat klanten zeggen')}</h2></div>
  ${G ? `<div class="score"><span class="g">${I.g}</span><b>${e(n1(G.score))}</b><div>${sterren()}<small>${e(G.aantal)} ${G.aantal == 1 ? 'review' : 'reviews'} op Google</small></div></div>` : ''}</div>
  <blockquote class="q-groot"><p>${e(eerste.tekst)}</p>${voet(eerste)}</blockquote>
  ${rest.length ? `<div class="q-rest n${Math.min(rest.length, 3)}">${rest.map(r => `<blockquote><p>${e(r.tekst)}</p>${voet(r)}</blockquote>`).join('')}</div>` : ''}
</div></section>`;
    },

    over: () => {
      if (!O) return '';
      const tekst = L(O.tekst);
      return `<section class="over" id="over"><div class="wrap ov-in${O.foto ? '' : ' zonder'}">
  ${O.foto ? `<div class="ov-foto"><img src="${e(O.foto)}" alt="${e(O.fotoAlt || '')}" loading="lazy"${pos(O.fotoPos)}>${O.badge ? `<span class="badge${O.badgeVrij ? ' vrij' : ''}"><img src="${e(O.badge)}" alt="" loading="lazy"></span>` : ''}</div>` : ''}
  <div class="ov-txt">${kicker(O.kicker || 'Over ons')}<h2>${k(O.titel || naam)}</h2>${O.rol ? `<p class="rol">${e(O.rol)}</p>` : ''}${tekst.map(p => `<p>${e(p)}</p>`).join('')}
    <div class="btns">${wa ? `<a class="btn btn-vol" href="${wa}" target="_blank" rel="noopener">${I.wa}<span>${e(O.knop || 'Stuur een bericht')}</span></a>` : `<a class="btn btn-vol" href="#contact">${e(O.knop || 'Neem contact op')}</a>`}</div></div>
</div></section>`;
    },

    gebied: () => {
      const pl = WG ? L(WG.plaatsen) : [];
      if (!WG && !F.length) return '';
      return `<section class="gebied"><div class="wrap gb-in${F.length ? '' : ' alleen'}">
  ${WG ? `<div>${kicker('Werkgebied')}<h2>${k(WG.titel || 'Werkgebied')}</h2>${WG.tekst ? `<p class="lede">${e(WG.tekst)}</p>` : ''}${pl.length ? `<ul class="plaatsen">${pl.map(p => `<li>${I.pin}${e(p)}</li>`).join('')}</ul>` : ''}</div>`
        : `<div>${kicker('Vragen')}<h2>Veelgestelde vragen</h2></div>`}
  ${F.length ? `<div class="acc">${WG ? `<h3 class="acc-kop">Veelgestelde vragen</h3>` : ''}${F.filter(f => f.v).map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${e(f.v)}<i></i></summary><p>${e(f.a)}</p></details>`).join('')}</div>` : ''}
</div></section>`;
    },

    band: () => B && B.titel ? `<section class="band${B.foto ? '' : ' zonder'}">${B.foto ? `<img src="${e(B.foto)}" alt="" loading="lazy"${pos(B.fotoPos)}>` : ''}<div class="wrap"><h2>${k(B.titel)}</h2>${B.tekst ? `<p>${e(B.tekst)}</p>` : ''}<div class="btns">${knoppen(true)}</div></div></section>` : '',

    contact: () => {
      const onderwerpen = L(C.onderwerpen).length ? L(C.onderwerpen) : [...dItems.slice(0, 5).map(d => d.soort || d.naam), 'Iets anders'];
      return `<section class="contact" id="contact"><div class="wrap ct-in">
  <div>${kicker('Contact')}<h2>${k(C.titel || 'Offerte aanvragen')}</h2>${C.tekst ? `<p class="lede">${e(C.tekst)}</p>` : ''}
    <ul class="ct-lijst">
      ${wa ? `<li><a href="${wa}" target="_blank" rel="noopener">${I.wa}<span><small>WhatsApp</small>${e(S.waContact || 'Stuur een bericht')}</span></a></li>` : ''}
      ${tel ? `<li><a href="${tel}">${I.tel}<span><small>Bellen</small>${e(S.telefoon || telNr)}</span></a></li>` : ''}
      ${S.telefoon2 ? `<li><a href="tel:${e(String(S.telefoon2).replace(/[^\d+]/g, ''))}">${I.tel}<span><small>Of bel</small>${e(S.telefoon2)}</span></a></li>` : ''}
      ${S.email ? `<li><a href="mailto:${e(S.email)}">${I.mail}<span><small>E-mail</small>${e(S.email)}</span></a></li>` : ''}
      ${S.adres ? `<li><div>${I.pin}<span><small>Adres</small>${L(S.adres).map(e).join(', ')}</span></div></li>` : ''}
    </ul></div>
  <form class="form" id="form" novalidate>
    <h3>${e(C.formTitel || 'Vertel ons over uw badkamer')}</h3>
    ${onderwerpen.length > 1 ? `<fieldset class="chips"><legend>Waar gaat het om?</legend>${onderwerpen.map((o, i) => `<label><input type="radio" name="soort" value="${e(o)}"${i === 0 ? ' checked' : ''}><span>${e(o)}</span></label>`).join('')}</fieldset>` : ''}
    <div class="rij2"><label>Naam<input name="naam" required autocomplete="name"></label><label>Plaats<input name="plaats" autocomplete="address-level2"></label></div>
    <div class="rij2"><label>E-mailadres<input type="email" name="email" required autocomplete="email"></label><label>Telefoonnummer<input type="tel" name="tel" autocomplete="tel"></label></div>
    <label>Wat wilt u laten doen?<textarea name="bericht" rows="4" required placeholder="${e(C.voorbeeld || 'Bijvoorbeeld: badkamer van 2 bij 3 meter, bad eruit en een inloopdouche erin')}"></textarea></label>
    <button class="btn btn-vol" type="submit">Verstuur aanvraag ${I.pijl}</button>
    <p class="note" id="note">${e(C.belofte || 'We nemen zo snel mogelijk contact met u op.')}</p>
  </form>
</div></section>`;
    },

    voet: () => `<footer class="voet"><div class="wrap">
  <div class="vt-top">
    <div class="vt-merk"><a class="merk" href="#top">${S.logoWit ? `<img src="${e(S.logoWit)}" alt="${e(naam)}" class="breed wit">` : brand()}</a>${S.voetTekst || H.tekst ? `<p>${e(S.voetTekst || H.tekst)}</p>` : ''}</div>
    <div class="vt-kol"><h4>Menu</h4>${nav.map(n => `<a href="${n[0]}">${e(n[1])}</a>`).join('')}</div>
    <div class="vt-kol"><h4>Contact</h4>${tel ? `<a href="${tel}">${e(S.telefoon || telNr)}</a>` : ''}${S.email ? `<a href="mailto:${e(S.email)}">${e(S.email)}</a>` : ''}${wa ? `<a href="${wa}" target="_blank" rel="noopener">WhatsApp</a>` : ''}</div>
    ${S.adres || S.kvk ? `<div class="vt-kol"><h4>Gegevens</h4>${L(S.adres).map(a => `<span>${e(a)}</span>`).join('')}${S.kvk ? `<span>KvK ${e(S.kvk)}</span>` : ''}</div>` : ''}
  </div>
  <div class="vt-bot"><span>© ${new Date().getFullYear()} ${e(naam)}</span>${S.plaats ? `<span>${e(S.vak || 'Badkamerspecialist')} in ${e(S.plaats)}</span>` : ''}</div>
</div></footer>
${wa ? `<a class="fab" id="fab" href="${wa}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a>` : ''}`
  };

  const volgorde = ['nav', 'hero', 'strook', 'spoed', 'intro', 'keurmerken', 'voorNa', 'projecten', 'diensten', 'werkwijze', 'garantie', 'reviews', 'over', 'gebied', 'band', 'contact', 'voet'];
  const html = volgorde.map(n => { try { return secties[n](); } catch (err) { console.warn('Sectie overgeslagen:', n, err); return ''; } });
  const navHtml = html.shift(), voetHtml = html.pop();
  document.getElementById('app').innerHTML = `${navHtml}<main>${html.join('\n')}</main>${voetHtml}`;
  requestAnimationFrame(() => document.body.classList.add('geladen'));

  // Gedrag (elk los, zodat een fout hier de pagina niet raakt)
  const veilig = f => { try { f(); } catch (err) { console.warn(err); } };
  veilig(() => {
    const nav$ = document.getElementById('nav'), fab = document.getElementById('fab');
    const onScroll = () => { if (nav$) nav$.classList.toggle('vast', scrollY > 24); if (fab) fab.classList.toggle('show', scrollY > 600); };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  });
  veilig(() => {
    const sl = document.getElementById('slider'); if (!sl) return;
    const r = sl.querySelector('input'), set = v => sl.style.setProperty('--pos', v + '%'), sub = document.getElementById('vn-sub');
    r.addEventListener('input', () => set(r.value));
    document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => {
      const x = vItems[+t.dataset.i]; if (!x) return;
      document.querySelectorAll('.tab').forEach(b => b.setAttribute('aria-selected', b === t));
      sl.querySelector('.voor').src = x.voor; sl.querySelector('.na').src = x.na; r.value = 50; set(50);
      if (sub) sub.innerHTML = `<b>${e(x.naam || '')}</b>${x.sub ? `<span>${e(x.sub)}</span>` : ''}`;
    }));
  });
  veilig(() => document.querySelectorAll('[data-soort]').forEach(a => a.addEventListener('click', () => {
    const r = [...document.querySelectorAll('input[name="soort"]')].find(x => x.value === a.dataset.soort); if (r) r.checked = true;
  })));
  veilig(() => document.getElementById('form').addEventListener('submit', ev => {
    ev.preventDefault();
    const f = ev.target, n = document.getElementById('note');
    const leeg = [...f.querySelectorAll('[required]')].filter(x => !x.value.trim());
    f.querySelectorAll('[required]').forEach(x => x.classList.toggle('err', !x.value.trim()));
    if (leeg.length) { n.textContent = 'Vul uw naam, e-mailadres en vraag in.'; n.className = 'note bad'; leeg[0].focus(); return; }
    n.textContent = 'Bedankt! Dit is een voorbeeld, dus er is nog niets verstuurd.'; n.className = 'note ok';
  }));
})();
