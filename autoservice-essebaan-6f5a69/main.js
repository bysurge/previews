// Sjabloon autogarage (23-12). Bouwt de pagina uit window.SITE (data.js). Elke sectie is optioneel en wordt los opgebouwd:
// een fout of ontbrekend veld haalt alleen die sectie weg. Alle velden staan uitgelegd onderin previews/demo-garage/data.js.
// Open/gesloten testen: zet ?nu=2026-12-27T12:00 achter het adres (Nederlandse tijd).
(function () {
  const S = window.SITE || {};
  const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const L = x => Array.isArray(x) ? x.filter(v => v != null && v !== '') : (x ? [x] : []);
  const cijfers = s => String(s || '').replace(/[^\d+]/g, '');
  const naam = S.naam || 'Autogarage', kort = S.kortNaam || naam;
  const intl = S.telefoonIntl ? String(S.telefoonIntl).replace(/\D/g, '') : '';
  const wa = intl && S.whatsapp !== false ? `https://wa.me/${intl}` : null;
  const telNr = cijfers(S.telBel) || cijfers(S.telefoon) || (intl ? '+' + intl : '');
  const tel = telNr ? `tel:${telNr}` : null, telTxt = S.telefoon || telNr;
  const adres = L(S.adres);
  const plaats = S.plaats || (adres.length > 1 ? String(adres[adres.length - 1]).replace(/^\d{4}\s?[A-Z]{2}\s+/, '') : '');
  const route = S.routeLink || (adres.length ? 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent([naam, ...adres].join(', ')) : null);
  const n1 = v => String(v).replace('.', ',');
  const score = S.google ? parseFloat(n1(S.google.score).replace(',', '.')) : 0;
  const G = score >= 4.5 ? S.google : null;                              // onder 4,5: score nergens tonen
  const pos = (p, m) => ` style="--pd:${e(p || '50% 50%')};--pm:${e(m || p || '50% 50%')}"`;

  const svg = (d, extra = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
  const I = {
    ster: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.6l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.3l-5.8 3.1 1.2-6.5L2.6 9.4l6.5-.8z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.25-.12-1.47-.72-1.7-.8s-.39-.12-.56.12-.64.8-.79.97-.29.19-.54.06a6.7 6.7 0 01-3.34-2.92c-.25-.43.25-.4.72-1.34a.45.45 0 00-.02-.43c-.06-.12-.56-1.35-.77-1.85s-.41-.42-.56-.43h-.48a.92.92 0 00-.67.31 2.8 2.8 0 00-.87 2.08 4.9 4.9 0 001 2.6 11.2 11.2 0 004.3 3.8c1.6.69 2.23.75 3.03.63a2.6 2.6 0 001.7-1.2 2.1 2.1 0 00.15-1.2c-.06-.1-.23-.17-.48-.29z"/></svg>',
    tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"/></svg>',
    vink: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    kruis: svg('<path d="M12 5v14M5 12h14"/>')
  };
  const sterren = n => `<span class="sterren" role="img" aria-label="${n} van 5 sterren">${I.ster.repeat(Math.max(1, Math.min(5, Math.round(n))))}</span>`;

  /* ---------- kleur per bedrijf: tekstkleur en contrast worden zelf uitgerekend ---------- */
  const hex = h => { h = String(h).replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const lum = c => { const [r, g, b] = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const zet = (k, v) => document.documentElement.style.setProperty('--' + k, v);
  if (S.kleuren) for (const [k, v] of Object.entries(S.kleuren)) if (v) zet(k, v);
  if (S.logoHoogte) zet('logo-h', S.logoHoogte + 'px');
  try {
    const merk = hex((S.kleuren && S.kleuren.merk) || getComputedStyle(document.documentElement).getPropertyValue('--merk').trim());
    if (merk.every(v => v >= 0)) {
      const inkt = [22, 32, 42];
      zet('op-merk', contrast(merk, [255, 255, 255]) >= 4.5 ? '#ffffff' : '#16202a');
      if (contrast(merk, [255, 255, 255]) < 4.5 && contrast(merk, inkt) < 4.5) zet('op-merk', contrast(merk, [255, 255, 255]) > contrast(merk, inkt) ? '#ffffff' : '#16202a');
      // lichte merkkleur (geel, lichtblauw): grote vlakken worden donker, de kleur zelf blijft op knoppen en roldeur
      const licht = contrast(merk, [255, 255, 255]) < 3;
      zet('vlak', licht ? '#16202a' : 'var(--merk)'); zet('op-vlak', licht ? '#ffffff' : 'var(--op-merk)');
      let t = merk, i = 0;                                              // leesbare variant van de merkkleur op licht
      while (contrast(t, [232, 236, 238]) < 4.6 && i++ < 40) t = t.map(v => Math.round(v * .94));
      zet('merk-tekst', `rgb(${t.join(',')})`);
    }
  } catch (err) { console.warn(err); }

  /* ---------- openingstijden ---------- */
  const D = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];
  const DAG = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  const MND = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  const OT = S.openingstijden;
  // dagwaarde -> lijst blokken [['08:00','12:00'],['13:00','17:30']]; tekst (bv. 'op afspraak') blijft tekst
  const blokken = d => { const v = OT && OT[d]; return !v || typeof v === 'string' ? [] : Array.isArray(v[0]) ? v : v.length === 2 ? [v] : []; };
  const heeftTijden = !!OT && D.some(d => blokken(d).length);
  const min = t => { const [u, m] = t.split(':').map(Number); return u * 60 + m; };
  const iso = d => d.toISOString().slice(0, 10);
  const plus = (d, n) => { const x = new Date(d); x.setUTCDate(x.getUTCDate() + n); return x; };
  const nlNu = () => {                                                   // klok in Nederlandse tijd, waar de bezoeker ook zit
    const test = new URLSearchParams(location.search).get('nu');
    if (/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(test || '')) return { dag: new Date(test.slice(0, 10) + 'T00:00:00Z'), min: min(test.slice(11)) };
    const p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
    return { dag: new Date(`${p.year}-${p.month}-${p.day}T00:00:00Z`), min: +p.hour * 60 + +p.minute };
  };
  const feestdag = d => {
    if (S.feestdagenOpen) return null;
    const j = d.getUTCFullYear(), a = j % 19, b = Math.floor(j / 100), c = j % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), q = h + l - 7 * m + 114;
    const pasen = new Date(Date.UTC(j, Math.floor(q / 31) - 1, (q % 31) + 1));
    const kd = new Date(Date.UTC(j, 3, 27)), koning = kd.getUTCDay() === 0 ? plus(kd, -1) : kd;
    const lijst = { [`${j}-01-01`]: 'Nieuwjaarsdag', [iso(pasen)]: 'Eerste paasdag', [iso(plus(pasen, 1))]: 'Tweede paasdag', [iso(koning)]: 'Koningsdag', [iso(plus(pasen, 39))]: 'Hemelvaartsdag', [iso(plus(pasen, 49))]: 'Eerste pinksterdag', [iso(plus(pasen, 50))]: 'Tweede pinksterdag', [`${j}-12-25`]: 'Eerste kerstdag', [`${j}-12-26`]: 'Tweede kerstdag' };
    return lijst[iso(d)] || null;
  };
  const dichtOp = d => {                                                 // vakantie of feestdag: reden, anders null
    const v = L(S.gesloten).find(x => iso(d) >= x.van && iso(d) <= (x.tot || x.van));
    return v ? (v.reden || 'Vakantie') : feestdag(d);
  };
  const status = () => {
    const { dag, min: nu } = nlNu(), d = D[dag.getUTCDay()], reden = dichtOp(dag);
    const vandaag = reden ? [] : blokken(d);
    const open = vandaag.find(b => nu >= min(b[0]) && nu < min(b[1]));
    if (open) return { open: true, kop: 'Nu open', sub: `tot ${open[1]} uur` };
    const straks = vandaag.find(b => nu < min(b[0]));
    if (straks) return { open: false, kop: 'Nu gesloten', sub: `vandaag open om ${straks[0]} uur` };
    const opAfspraak = !reden && typeof OT[d] === 'string' && !/geslo|dicht/i.test(OT[d]);
    for (let i = 1; i <= 60; i++) {
      const x = plus(dag, i), b = blokken(D[x.getUTCDay()]);
      if (!b.length || dichtOp(x)) continue;
      const wanneer = i === 1 ? 'morgen' : i < 7 ? DAG[x.getUTCDay()] : `${DAG[x.getUTCDay()]} ${x.getUTCDate()} ${MND[x.getUTCMonth()]}`;
      return { open: false, kop: opAfspraak ? `Vandaag ${OT[d]}` : reden ? `Gesloten: ${reden.charAt(0).toLowerCase() + reden.slice(1)}` : 'Nu gesloten', sub: `${wanneer} open om ${b[0][0]} uur` };
    }
    return { open: false, kop: 'Nu gesloten', sub: '' };
  };
  const dagTekst = d => { const b = blokken(d); return b.length ? b.map(x => `${x[0]}\u00a0–\u00a0${x[1]}`).join(' en ') : typeof (OT && OT[d]) === 'string' ? OT[d] : 'gesloten'; };
  const WEEK = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'];
  const vandaagD = () => D[nlNu().dag.getUTCDay()];
  const urenKort = () => {                                               // ma t/m vr samenvoegen als de tijden gelijk zijn
    const g = [];
    WEEK.forEach(d => { const t = dagTekst(d), l = g[g.length - 1]; if (l && l.t === t) l.d.push(d); else g.push({ t, d: [d] }); });
    const nm = x => DAG[D.indexOf(x)], hoofd = s => s.charAt(0).toUpperCase() + s.slice(1);
    return `<dl class="uren">${g.map(x => `<div data-dagen="${x.d.join(' ')}"><dt>${hoofd(nm(x.d[0]))}${x.d.length > 1 ? (x.d.length === 2 ? ' en ' : ' t/m ') + nm(x.d[x.d.length - 1]) : ''}</dt><dd>${e(x.t)}</dd></div>`).join('')}</dl>`;
  };
  const statusHtml = cls => heeftTijden ? `<p class="status ${cls}" data-status><i></i><span><b></b> <span></span></span></p>` : '';

  /* ---------- onderdelen ---------- */
  const H = S.hero || {}, DI = S.diensten || {}, W = S.werkplaats || {}, WW = S.werkwijze || {}, R = S.reviews || {}, O = S.over, OC = S.occasions, F = L(S.faq).filter(f => f.v && f.a), A = S.afspraak || {};
  const diensten = L(DI.items).filter(d => d.naam), fotos = L(W.items).map(f => typeof f === 'string' ? { foto: f } : f).filter(f => f.foto);
  const stappen = L(WW.stappen).filter(s => s.naam), rv = L(R.items).filter(r => r.tekst);
  const hero = H.foto ? H : fotos[0] ? { foto: fotos[0].foto, fotoAlt: fotos[0].alt || fotos[0].label, fotoPos: fotos[0].pos } : {};
  if (!H.foto && fotos.length > 1) fotos.shift();                        // foto staat dan al bovenaan
  const cta = S.ctaTekst || 'Afspraak maken';

  document.title = `${naam} | ${S.titelExtra || (S.vak || 'Autogarage') + (plaats ? ' in ' + plaats : '')}`;
  if (H.tekst) { const m = document.createElement('meta'); m.name = 'description'; m.content = H.tekst; document.head.appendChild(m); }

  // Zonder logo: soortnaam ("Garage", "Autobedrijf") licht, eigen naam vet
  const logotekst = () => { const m = kort.match(/^(auto\s?garage|garagebedrijf|garage|autobedrijf|auto\s?service|autoservice|autocentrum|automobielbedrijf)\s+(.+)$/i); return m ? `<span class="naam"><small>${e(m[1])}</small> ${e(m[2])}</span>` : `<span class="naam">${e(kort)}</span>`; };
  const brand = (wit) => { const b = wit ? S.logoWit : S.logo; return b ? `<img src="${e(b)}" alt="${S.logoMetNaam ? '' : e(naam)}" class="${e(S.logoVorm || 'breed')}">${S.logoMetNaam ? logotekst() : ''}` : logotekst(); };
  const nav = [diensten.length && ['#diensten', DI.navNaam || 'Diensten'], (fotos.length > 1 || (fotos[0] && fotos[0].foto !== hero.foto)) && ['#werkplaats', W.navNaam || 'Werkplaats'], O && ['#over', O.navNaam || 'Over ons'], rv.length && ['#reviews', 'Reviews'],
    F.length && ['#vragen', 'Vragen'], OC && OC.link && [OC.link, OC.navNaam || 'Occasions', true], ['#afspraak', 'Contact']].filter(Boolean);
  const navA = n => `<a href="${e(n[0])}"${n[2] ? ' target="_blank" rel="noopener"' : ''}>${e(n[1])}</a>`;
  const belKnop = (cls = '') => tel ? `<a class="knop ${cls}" href="${tel}">${I.tel}<span>${e(telTxt)}</span></a>` : '';
  const waKnop = (cls = '') => wa ? `<a class="knop ${cls}" href="${wa}" target="_blank" rel="noopener">${I.wa}<span>${e(S.waTekst || 'WhatsApp')}</span></a>` : '';
  const plaat = (id, name) => `<span class="plaat"><i aria-hidden="true">NL</i><input id="${id}" ${name ? `name="${name}"` : ''} type="text" inputmode="text" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="10" placeholder="XX-000-X" data-kenteken></span>`;
  const kop = (t, p) => `<div class="kop">${t ? `<h2>${e(t)}</h2>` : ''}${p ? `<p>${e(p)}</p>` : ''}</div>`;

  const secties = {
    nav: () => `<a class="skip" href="#inhoud">Naar de inhoud</a><header class="nav" id="nav"><div class="wrap nav-in">
  <a class="merk" href="#top" aria-label="${e(naam)}, naar boven">${brand()}</a>
  <nav class="menu" id="menu" aria-label="Menu">${nav.map(navA).join('')}</nav>
  <div class="nav-acties">${tel ? `<a class="nav-tel" href="${tel}" aria-label="Bel ${e(telTxt)}">${I.tel}<span>${e(telTxt)}</span></a>` : ''}<a class="knop vol klein" href="#afspraak">${e(cta)}</a><button class="menuknop" type="button" aria-expanded="false" aria-controls="menu">Menu</button></div>
</div></header>`,

    hero: () => {
      const regels = L(H.regels).length ? L(H.regels) : [`${S.vak || 'Autogarage'}${plaats ? ' in ' + plaats : ''}`];
      return `<section class="hero" id="top"><div class="wrap">
  <div class="h-kop">
    <div>${statusHtml('op-licht')}<h1>${regels.map(r => `<span>${e(r)}</span>`).join(' ')}</h1></div>
    ${H.tekst ? `<p class="h-tekst">${e(H.tekst)}</p>` : ''}
    <div class="knoppen h-knoppen"><a class="knop vol" href="#afspraak">${e(cta)}</a>${belKnop('lijn')}</div>
  </div>
  <div class="gevel${hero.foto ? '' : ' zonder'}">
    ${hero.foto ? `<div class="h-foto">${hero.fotoMobiel ? `<picture><source media="(max-width:899px)" srcset="${e(hero.fotoMobiel)}">` : ''}<img src="${e(hero.foto)}" alt="${e(hero.fotoAlt || '')}" fetchpriority="high"${pos(hero.fotoPos, hero.fotoPosMobiel)}>${hero.fotoMobiel ? '</picture>' : ''}<div class="deur" aria-hidden="true"></div></div>` : ''}
    <aside class="balie" aria-label="Openingstijden en contact">
      ${heeftTijden ? `<div>${statusHtml('groot')}${urenKort()}</div>` : ''}
      <div class="b-bel">${tel ? `<a class="b-tel" href="${tel}">${I.tel}<span>${e(telTxt)}</span></a>` : ''}
        ${adres.length ? `<p>${adres.map(e).join(', ')}${route ? `<br><a href="${e(route)}" target="_blank" rel="noopener">Route naar de garage</a>` : ''}</p>` : ''}</div>
      <form class="b-form" id="balie-form"><label for="k1">Uw kenteken</label><div>${plaat('k1')}<button class="knop wit" type="submit">${e(cta)}</button></div></form>
    </aside>
  </div>
  ${L(H.punten).length ? `<ul class="punten">${L(H.punten).map(p => `<li>${I.vink}<span>${e(p)}</span></li>`).join('')}</ul>` : ''}
</div></section>`;
    },

    keurmerken: () => L(S.keurmerken).length ? `<section class="keur"><div class="wrap">${S.keurmerkenTitel ? `<p>${e(S.keurmerkenTitel)}</p>` : ''}<ul>${L(S.keurmerken).map(x => `<li>${x.logo ? `<img src="${e(x.logo)}" alt="" loading="lazy">` : ''}<span><b>${e(x.naam)}</b>${x.sub ? ` ${e(x.sub)}` : ''}</span></li>`).join('')}</ul></div></section>` : '',

    diensten: () => {
      if (!diensten.length) return '';
      const prijzen = diensten.some(d => d.prijs);
      return `<section class="diensten" id="diensten"><div class="wrap${DI.foto ? ' met-foto' : ''}">
  <div>${kop(DI.titel || 'Waar kunnen we u mee helpen?', DI.tekst)}
  <ul class="bord${prijzen ? ' met-prijs' : ''}">${diensten.map(d => `<li><a href="#afspraak" data-soort="${e(d.naam)}"><h3>${e(d.naam)}</h3>${d.tekst ? `<p>${e(d.tekst)}</p>` : ''}${prijzen ? `<span class="prijs">${d.prijs ? `${d.prijsVoor ? `<small>${e(d.prijsVoor)}</small> ` : ''}${e(d.prijs)}` : `<small>${e(DI.zonderPrijs || 'Prijs op aanvraag')}</small>`}</span>` : ''}<span class="kies">Kies<span class="vo"> ${e(d.naam)}</span></span></a></li>`).join('')}</ul>
  ${DI.noot ? `<p class="noot">${e(DI.noot)}</p>` : ''}</div>
  ${DI.foto ? `<div class="d-foto"><img src="${e(DI.foto)}" alt="${e(DI.fotoAlt || '')}" loading="lazy"${pos(DI.fotoPos, DI.fotoPosMobiel)}></div>` : ''}
</div></section>`;
    },

    werkwijze: () => stappen.length ? `<section class="werkwijze" id="werkwijze"><div class="wrap">
  ${kop(WW.titel || 'Zo gaat het', WW.tekst)}
  <ol style="--n:${stappen.length}">${stappen.map((s, i) => `<li><span class="tijd">${e(s.tijd || i + 1)}</span><h3>${e(s.naam)}</h3>${s.tekst ? `<p>${e(s.tekst)}</p>` : ''}</li>`).join('')}</ol>
</div></section>` : '',

    werkplaats: () => {
      const f = fotos.slice(0, 6); if (!f.length || (f.length === 1 && hero.foto === f[0].foto)) return '';
      return `<section class="werkplaats" id="werkplaats"><div class="wrap">
  ${kop(W.titel || 'In de werkplaats', W.tekst)}
  <div class="fotos n${f.length}">${f.map(x => `<figure><div><img src="${e(x.foto)}" alt="${e(x.alt || x.label || 'Werkplaats')}" loading="lazy"${pos(x.pos)}></div>${x.label ? `<figcaption>${e(x.label)}</figcaption>` : ''}</figure>`).join('')}</div>
</div></section>`;
    },

    over: () => O ? `<section class="over" id="over"><div class="wrap${O.foto ? '' : ' zonder'}">
  ${O.foto ? `<div class="o-foto"><img src="${e(O.foto)}" alt="${e(O.fotoAlt || '')}" loading="lazy"${pos(O.fotoPos, O.fotoPosMobiel)}></div>` : ''}
  <div class="o-tekst"><h2>${e(O.titel || 'Over ' + kort)}</h2>${L(O.tekst).map(p => `<p>${e(p)}</p>`).join('')}
    ${L(O.team).length ? `<ul class="team">${L(O.team).map(t => `<li>${t.foto ? `<img src="${e(t.foto)}" alt="" loading="lazy">` : ''}<span><b>${e(t.naam)}</b>${t.rol ? `<span>${e(t.rol)}</span>` : ''}</span></li>`).join('')}</ul>` : ''}</div>
</div></section>` : '',

    reviews: () => rv.length ? `<section class="reviews" id="reviews"><div class="wrap">
  <div>${kop(R.titel || 'Wat klanten zeggen', R.tekst)}
    ${G ? `<p class="score"><b>${e(n1(G.score))}</b><span>${sterren(score)}${G.aantal ? `<span>${e(G.aantal)} ${+G.aantal === 1 ? 'review' : 'reviews'} op Google</span>` : 'op Google'}</span></p>` : ''}
    ${R.link ? `<p><a class="link" href="${e(R.link)}" target="_blank" rel="noopener">Lees alle reviews</a></p>` : ''}</div>
  <div class="quotes">${rv.map(r => `<blockquote>${sterren(r.sterren || 5)}<p>${e(r.tekst)}</p><footer><b>${e(r.naam || 'Klant')}</b>${r.sub ? `, ${e(r.sub)}` : ''}${R.voorbeeld || r.voorbeeld ? ' <mark>voorbeeldreview</mark>' : ''}</footer></blockquote>`).join('')}</div>
</div></section>` : '',

    occasions: () => OC && OC.link ? `<section class="occasions"><div class="wrap">${OC.foto ? `<img src="${e(OC.foto)}" alt="" loading="lazy"${pos(OC.fotoPos)}>` : ''}<div><h2>${e(OC.titel || 'Op zoek naar een andere auto?')}</h2>${OC.tekst ? `<p>${e(OC.tekst)}</p>` : ''}</div><a class="knop lijn" href="${e(OC.link)}" target="_blank" rel="noopener">${e(OC.knop || 'Bekijk onze occasions')}</a></div></section>` : '',

    faq: () => F.length ? `<section class="faq" id="vragen"><div class="wrap">${kop(S.faqTitel || 'Veelgestelde vragen', S.faqTekst)}
  <div class="acc">${F.map((f, i) => `<details${i ? '' : ' open'}><summary><span>${e(f.v)}</span>${I.kruis}</summary><p>${e(f.a)}</p></details>`).join('')}</div>
</div></section>` : '',

    afspraak: () => {
      const keuzes = L(A.onderwerpen).length ? L(A.onderwerpen) : diensten.length ? [...diensten.map(d => d.naam), 'Iets anders'] : [];
      return `<section class="afspraak" id="afspraak"><div class="wrap">
  <div class="a-info a-kop"><h2>${e(A.titel || 'Afspraak maken')}</h2>${A.tekst ? `<p class="a-lede">${e(A.tekst)}</p>` : ''}
    <div class="a-bel">${belKnop('wit')}${waKnop('rand')}</div>
    ${S.email ? `<p><a href="mailto:${e(S.email)}">${e(S.email)}</a></p>` : ''}
    ${S.telefoon2 ? `<p>Of bel <a href="tel:${cijfers(S.telefoon2)}">${e(S.telefoon2)}</a></p>` : ''}
  </div>
  <form class="form" id="form" novalidate>
    <div class="veld"><label for="k2">Kenteken <small>mag u overslaan</small></label>${plaat('k2', 'kenteken')}</div>
    ${keuzes.length > 1 ? `<fieldset><legend>Waar gaat het om?</legend><div class="keuzes">${keuzes.map(o => `<label><input type="radio" name="soort" value="${e(o)}"><span>${e(o)}</span></label>`).join('')}</div></fieldset>` : ''}
    <div class="rij"><div class="veld"><label for="f-naam">Naam</label><input id="f-naam" name="naam" autocomplete="name" required aria-describedby="note"></div>
    <div class="veld"><label for="f-tel">Telefoonnummer</label><input id="f-tel" name="telefoon" type="tel" autocomplete="tel" required aria-describedby="note"></div></div>
    <div class="veld"><label for="f-wat">Wat is er aan de hand?</label><textarea id="f-wat" name="bericht" rows="4" placeholder="${e(A.voorbeeld || 'Bijvoorbeeld: de auto piept bij het remmen, vooral als hij koud is')}"></textarea></div>
    <button class="knop vol breed" type="submit">${e(A.knop || 'Afspraak aanvragen')}</button>
    <p class="note" id="note" role="status">${e(A.belofte || 'We bellen u terug om een dag en tijd af te spreken.')}</p>
  </form>
  ${adres.length || OT ? `<div class="a-info a-rest">
    ${adres.length ? `<div class="a-blok"><h3>Adres</h3><p>${adres.map(e).join('<br>')}</p>${S.adresExtra ? `<p>${e(S.adresExtra)}</p>` : ''}${route ? `<a class="knop rand" href="${e(route)}" target="_blank" rel="noopener">Plan uw route</a>` : ''}</div>` : ''}
    ${OT ? `<div class="a-blok"><h3>Openingstijden</h3><dl class="uren">${WEEK.map(d => `<div data-dagen="${d}"><dt>${DAG[D.indexOf(d)]}</dt><dd>${e(dagTekst(d))}</dd></div>`).join('')}</dl>${S.openingNoot ? `<p>${e(S.openingNoot)}</p>` : ''}</div>` : ''}
  </div>` : ''}
</div></section>`;
    },

    voet: () => `<footer class="voet"><div class="wrap">
  <a class="merk" href="#top" aria-label="${e(naam)}, naar boven">${brand(true)}</a>
  <nav aria-label="Menu onderaan">${nav.map(navA).join('')}</nav>
  <p>© ${new Date().getFullYear()} ${e(naam)}${S.kvk ? `<span>KvK ${e(S.kvk)}</span>` : ''}${S.btw ? `<span>Btw ${e(S.btw)}</span>` : ''}</p>
</div></footer>
<div class="balk" id="balk">${tel ? `<a href="${tel}">${I.tel}Bellen</a>` : ''}${wa ? `<a href="${wa}" target="_blank" rel="noopener">${I.wa}WhatsApp</a>` : ''}<a class="hoofd" href="#afspraak">${e(cta)}</a></div>`
  };

  const bouw = n => { try { return secties[n](); } catch (err) { console.warn('Sectie overgeslagen:', n, err); return ''; } };
  document.getElementById('app').innerHTML = `${bouw('nav')}<main id="inhoud">${['hero', 'keurmerken', 'diensten', 'werkwijze', 'werkplaats', 'over', 'reviews', 'occasions', 'faq', 'afspraak'].map(bouw).join('\n')}</main>${bouw('voet')}`;
  // witte en grijze stukken wisselen elkaar af, welke blokken er ook zijn
  document.querySelectorAll('.diensten,.werkwijze,.werkplaats,.over,.reviews,.occasions,.faq').forEach((s, i) => s.classList.toggle('wit', i % 2 === 0));

  /* ---------- gedrag, elk los ---------- */
  const veilig = f => { try { f(); } catch (err) { console.warn(err); } };
  const $ = id => document.getElementById(id);
  veilig(() => {
    if (!OT) return;
    const werk = () => {
      const d = vandaagD();
      document.querySelectorAll('[data-dagen]').forEach(r => r.classList.toggle('nu', r.dataset.dagen.split(' ').includes(d)));
      if (!heeftTijden) return;
      const s = status();
      document.querySelectorAll('[data-status]').forEach(p => { p.classList.toggle('open', s.open); p.querySelector('b').textContent = s.kop; p.querySelector('span span').textContent = s.sub; });
    };
    werk(); setInterval(werk, 30000);
  });
  // Kenteken netjes maken: hoofdletters, streepjes op de wissels tussen letters en cijfers (XX-000-X, 00-XXX-0, 00-XX-00)
  const mooi = v => { const r = v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); return r.length < 6 ? r : (r.match(/[A-Z]+|\d+/g) || []).map(g => g.length === 4 ? g.slice(0, 2) + '-' + g.slice(2) : g).join('-'); };
  veilig(() => document.querySelectorAll('[data-kenteken]').forEach(i => i.addEventListener('blur', () => { i.value = mooi(i.value); })));
  veilig(() => $('balie-form').addEventListener('submit', ev => {
    ev.preventDefault(); $('k2').value = mooi($('k1').value);
    $(innerWidth < 900 ? 'form' : 'afspraak').scrollIntoView(); $('f-naam').focus({ preventScroll: true });
  }));
  veilig(() => document.querySelectorAll('[data-soort]').forEach(a => a.addEventListener('click', () => {
    const r = [...document.querySelectorAll('input[name=soort]')].find(x => x.value === a.dataset.soort); if (r) r.checked = true;
  })));
  veilig(() => $('form').addEventListener('submit', ev => {
    ev.preventDefault();
    const n = $('note'), v = [...ev.target.querySelectorAll('[required]')], leeg = v.filter(x => !x.value.trim());
    v.forEach(x => x.setAttribute('aria-invalid', String(!x.value.trim())));
    if (leeg.length) { n.textContent = 'Vul uw naam en telefoonnummer in, dan kunnen we u terugbellen.'; n.className = 'note fout'; leeg[0].focus(); return; }
    n.textContent = 'Dit is een voorbeeldsite: uw aanvraag is ingevuld, maar nog niet verstuurd.'; n.className = 'note goed';
  }));
  veilig(() => {                                                         // menu op telefoon en tablet
    const k = document.querySelector('.menuknop'), n = $('nav'), zet = o => { n.classList.toggle('open', o); k.setAttribute('aria-expanded', o); k.textContent = o ? 'Sluiten' : 'Menu'; };
    k.addEventListener('click', () => zet(!n.classList.contains('open')));
    $('menu').addEventListener('click', ev => { if (ev.target.closest('a')) zet(false); });
    n.addEventListener('keydown', ev => { if (ev.key === 'Escape' && n.classList.contains('open')) { zet(false); k.focus(); } });
  });
  veilig(() => {                                                         // balk onderin (telefoon): pas na de bovenkant, niet over het formulier
    let voorbij = false, bijForm = false;
    const zetBalk = () => document.body.classList.toggle('met-balk', voorbij && !bijForm);
    new IntersectionObserver(([x]) => { voorbij = !x.isIntersecting && x.boundingClientRect.top < 0; zetBalk(); }).observe(document.querySelector('.h-knoppen'));
    new IntersectionObserver(([x]) => { bijForm = x.isIntersecting || x.boundingClientRect.top < 0; zetBalk(); }).observe($('afspraak'));
  });
})();
