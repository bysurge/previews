// Sjabloon wellness (dagspa, privésauna, wellness-B&B / vakantiehuis met sauna en jacuzzi).
// Bouwt de hele pagina uit window.SITE (data.js). Elke sectie is optioneel: sleutel weglaten = sectie weg.
// Alle velden staan uitgelegd in data-voorbeeld.js.
(function () {
  const S = window.SITE;
  const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const euro = n => typeof n === 'number' ? '€ ' + n.toLocaleString('nl-NL', { minimumFractionDigits: n % 1 ? 2 : 0 }) : e(n);

  // ---------- contact- en boeklinks ----------
  const waNr = S.whatsapp !== false && S.telefoonIntl ? S.telefoonIntl : null;
  const waLink = t => waNr ? `https://wa.me/${waNr}${t ? '?text=' + encodeURIComponent(t) : ''}` : null;
  const mailLink = (onderwerp, t) => S.email ? `mailto:${S.email}?subject=${encodeURIComponent(onderwerp || 'Reservering')}${t ? '&body=' + encodeURIComponent(t) : ''}` : null;
  const B = S.boeken || {};
  // Boeklink: eigen boeksysteem > anker (bv. '#huizen') > mailto > WhatsApp
  const boekHref = url => url || B.url || mailLink(`Reservering ${S.naam}`) || waLink('Hallo, ik wil graag reserveren.');
  const extern = h => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '';
  const boekTekst = B.tekst || 'Reserveer';
  const telLink = S.telefoonIntl ? `tel:+${S.telefoonIntl}` : null;

  const I = {
    ster: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.6l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.3l-5.8 3.1 1.2-6.5L2.6 9.4l6.5-.8z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.25-.12-1.47-.72-1.7-.8s-.39-.12-.56.12-.64.8-.79.97-.29.19-.54.06a6.7 6.7 0 01-3.34-2.92c-.25-.43.25-.4.72-1.34a.45.45 0 00-.02-.43c-.06-.12-.56-1.35-.77-1.85s-.41-.42-.56-.43h-.48a.92.92 0 00-.67.31 2.8 2.8 0 00-.87 2.08 4.9 4.9 0 001 2.6 11.2 11.2 0 004.3 3.8c1.6.69 2.23.75 3.03.63a2.6 2.6 0 001.7-1.2 2.1 2.1 0 00.15-1.2c-.06-.1-.23-.17-.48-.29z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5h17v11h-17z M3.5 7l8.5 6 8.5-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0113 0c0 4.9-6.5 11-6.5 11z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    vink: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    kruis: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    min: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    klok: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    kalender: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 10h17M8 3v4M16 3v4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    cadeau: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="9" width="16" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 9h18M12 9v11M12 9c-1.5-3.5-6-4-6-1.5S10 9 12 9zm0 0c1.5-3.5 6-4 6-1.5S14 9 12 9z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    // faciliteit-iconen (fijne lijnen)
    jacuzzi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13h18v2.5a4.5 4.5 0 01-4.5 4.5h-9A4.5 4.5 0 013 15.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="8" cy="9.5" r="1.2" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="12.5" cy="7" r="1" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="16" cy="10" r="1.4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
    sauna: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 20c-1.5-2 1.5-3.5 0-6s1.5-4 0-6M12 20c-1.5-2 1.5-3.5 0-6s1.5-4 0-6M16 20c-1.5-2 1.5-3.5 0-6s1.5-4 0-6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    infrarood: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    bed: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18V7M3 14h18v4M21 14v-2.5A2.5 2.5 0 0018.5 9H11v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="7" cy="11" r="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    boom: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l5 7h-3l4 6H6l4-6H7zM12 16v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    haard: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20c-3.3 0-5.5-2.2-5.5-5 0-3.5 3.5-5 3.5-9 2.5 1.5 3 3.5 3 5 1-.5 1.5-1.5 1.7-2.5 1.8 1.6 2.8 4 2.8 6.5 0 2.8-2.2 5-5.5 5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    auto: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16v-3l2-5h12l2 5v3zM4 16v2.5M20 16v2.5M4 13h16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="7.5" cy="14.5" r=".9" fill="currentColor"/><circle cx="16.5" cy="14.5" r=".9" fill="currentColor"/></svg>',
    handdoek: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16H6zM6 9h12M9 13h6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    keuken: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10h14v9H5zM5 10a7 5 0 0114 0M12 3v2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    koffie: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h11v5a5 5 0 01-5 5h-1a5 5 0 01-5-5zM16 10.5h1.5a2.5 2.5 0 010 5H15M8 3.5c-.8 1 .8 2 0 3M11.5 3.5c-.8 1 .8 2 0 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    tas: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6zM9 8V6.5a3 3 0 016 0V8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    hout: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="7" cy="16" rx="3" ry="3.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7 12.8h11.5a3 3.2 0 010 6.4H7" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="7" cy="16" r="1" fill="currentColor"/></svg>',
    baby: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6 20c.5-4 3-6 6-6s5.5 2 6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    stil: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    dier: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="10" r="1.8" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="10" cy="6.5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="14" cy="6.5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="18" cy="10" r="1.8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M12 11.5c-3 0-5.5 4-5.5 6 0 1.5 1.5 2 3 1.5s3.5-.5 5 0 3 0 3-1.5c0-2-2.5-6-5.5-6z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    vuur: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.6 3-5 3.6-9.4 3 2 4.4 4.6 4.4 6.4 1-.6 1.6-1.6 1.8-2.6 1.6 1.4 2.2 3.4 2.2 5.6 0 3.2-2.4 5.6-6 5.6z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    euro: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 6.5A7 7 0 007 12a7 7 0 0010 5.5M4.5 10.5h9M4.5 13.5h9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    id: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="6" width="17" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="9" cy="11" r="1.8" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M6 15.5c.5-1.3 1.6-2 3-2s2.5.7 3 2M14.5 10.5h3.5M14.5 13.5h3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    g: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 01-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.4-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0012 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 010-4.2V7.1H2.2a11 11 0 000 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.1-3.1A11 11 0 002.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>'
  };
  const ico = n => I[n] || I.vink;

  const H = S.hero, IN = S.intro, R = S.ruimtes, A = S.arrangementen, T = S.tijdsloten, C = S.cadeaubon,
    V = S.verloop, M = S.meenemen, RV = S.reviews, TD = S.tijden, RO = S.route, F = S.faq;

  document.title = `${S.naam} | ${S.titelExtra || ('Wellness in ' + S.plaats)}`;
  if (S.kleuren) for (const [k, v] of Object.entries(S.kleuren)) document.documentElement.style.setProperty('--' + k, v);
  const desc = document.createElement('meta'); desc.name = 'description'; desc.content = H.tekst; document.head.appendChild(desc);

  const stars = (n = 5) => `<span class="stars" aria-hidden="true">${I.ster.repeat(n)}</span>`;
  const rating = S.google ? `<a class="rating" href="${e(S.google.url || '#reviews')}"${extern(S.google.url || '')}>${I.g}<b>${e(S.google.score)}</b>${stars()}<span>${e(S.google.aantal)} reviews op Google</span></a>` : '';

  // ---------- navigatie ----------
  const nav = [R && ['#' + (R.anker || 'ruimtes'), R.navNaam || 'Ruimtes'], A && ['#prijzen', A.navNaam || 'Prijzen'],
    C && ['#cadeaubon', 'Cadeaubon'], M && ['#praktisch', 'Praktisch'], (TD || RO) && ['#contact', 'Route & contact']].filter(Boolean);
  const hoofdBoek = boekHref(B.url || (R ? '#' + (R.anker || 'ruimtes') : null));
  const btnBoek = (cls = 'btn-main', tekst = boekTekst, href = hoofdBoek) => `<a class="btn ${cls}" href="${e(href)}"${extern(href)}>${e(tekst)}</a>`;
  const btnWa = (cls = 'btn-line', t) => waLink() ? `<a class="btn ${cls}" href="${e(waLink(t || S.waTekst))}" target="_blank" rel="noopener">${I.wa}<span>WhatsApp</span></a>` : (S.email ? `<a class="btn ${cls}" href="${e(mailLink('Vraag'))}">${I.mail}<span>Mail ons</span></a>` : '');

  const logo = S.logo ? `<img src="${e(S.logo)}" alt="" class="logo-img">` : '';
  const brand = `${logo}<span class="brand-naam">${e(S.kortNaam || S.naam)}</span>`;

  // ---------- secties ----------
  const sHero = `
<section class="hero" id="top">
  <div class="hero-frame">
    <img class="hero-img" src="${e(H.foto)}" alt="${e(H.fotoAlt || '')}" fetchpriority="high" style="--pd:${H.fotoPos || '50% 50%'};--pm:${H.fotoPosMobiel || H.fotoPos || '50% 50%'}">
  </div>
  <div class="hero-panel">
    ${H.plek ? `<p class="hero-plek">${I.pin}<span>${e(H.plek)}</span></p>` : ''}
    <h1>${e(H.titel)}</h1>
    <p class="hero-tekst">${e(H.tekst)}</p>
    ${H.vanaf ? `<p class="hero-prijs">vanaf <b>${euro(H.vanaf.prijs)}</b> ${e(H.vanaf.eenheid || '')}${H.vanaf.noot ? `<small>${e(H.vanaf.noot)}</small>` : ''}</p>` : ''}
    <div class="btns">${btnBoek('btn-light', H.knop || boekTekst)}${btnWa('btn-ghost')}</div>
    ${rating ? `<div class="hero-rating">${rating}</div>` : ''}
  </div>
</section>`;

  const sIntro = IN ? `
<section class="intro wrap">
  <h2 class="intro-titel">${e(IN.titel)}</h2>
  <div class="intro-tekst">${(Array.isArray(IN.tekst) ? IN.tekst : [IN.tekst]).map(p => `<p>${e(p)}</p>`).join('')}</div>
  ${IN.feiten ? `<ul class="feiten">${IN.feiten.map(f => `<li>${ico(f.icoon)}<span>${e(f.tekst)}</span></li>`).join('')}</ul>` : ''}
</section>` : '';

  const kaart = (it, i) => {
    const fotos = [it.foto, ...(it.fotos || [])].filter(Boolean);
    const href = boekHref(it.boekUrl);
    return `
  <article class="ruimte" id="${e(it.id || 'ruimte-' + i)}">
    <div class="ruimte-media">
      <img class="ruimte-foto" src="${e(fotos[0])}" alt="${e(it.naam)}" loading="lazy" style="--pos:${it.fotoPos || '50% 50%'}">
      ${fotos.length > 1 ? `<div class="duimen" role="group" aria-label="Foto's van ${e(it.naam)}">${fotos.slice(0, 4).map((f, j) => `<button type="button" class="duim${j ? '' : ' aan'}" data-src="${e(f)}" aria-label="Foto ${j + 1}"><img src="${e(f)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
    </div>
    <div class="ruimte-body">
      ${it.plaats ? `<p class="ruimte-plaats">${e(it.plaats)}</p>` : ''}
      <h3>${e(it.naam)}</h3>
      ${it.sfeer ? `<p class="ruimte-sfeer">${e(it.sfeer)}</p>` : ''}
      ${it.faciliteiten ? `<ul class="fac">${it.faciliteiten.map(f => `<li>${ico(f.icoon)}<span>${e(f.tekst)}</span></li>`).join('')}</ul>` : ''}
      ${it.inbegrepen ? `<p class="ruimte-incl">${I.vink}<span>${e(it.inbegrepen)}</span></p>` : ''}
      <div class="ruimte-voet">
        ${it.vanaf != null ? `<p class="prijs"><small>vanaf</small> <b>${euro(it.vanaf)}</b> <small>${e(it.eenheid || R.eenheid || '')}</small></p>` : ''}
        <a class="btn btn-main btn-klein" href="${e(href)}"${extern(href)}>${e(it.knop || R.knop || boekTekst)}</a>
      </div>
    </div>
  </article>`;
  };
  const sRuimtes = R ? `
<section class="ruimtes" id="${e(R.anker || 'ruimtes')}">
  <div class="wrap">
    <div class="kop"><h2>${e(R.titel)}</h2>${R.intro ? `<p>${e(R.intro)}</p>` : ''}</div>
    <div class="ruimte-grid${R.items.length === 1 ? ' een' : ''}">${R.items.map(kaart).join('')}</div>
  </div>
</section>` : '';

  const sPrijzen = A ? `
<section class="prijzen" id="prijzen">
  <div class="wrap">
    <div class="kop"><h2>${e(A.titel)}</h2>${A.intro ? `<p>${e(A.intro)}</p>` : ''}</div>
    <div class="arr-grid n${Math.min(A.items.length, 3)}">
      ${A.items.slice(0, 3).map(a => `
      <article class="arr${a.populair ? ' populair' : ''}">
        ${a.populair ? `<p class="arr-label">${e(typeof a.populair === 'string' ? a.populair : 'Meest gekozen')}</p>` : ''}
        <h3>${e(a.naam)}</h3>
        ${a.duur ? `<p class="arr-duur">${I.klok}<span>${e(a.duur)}</span></p>` : ''}
        <p class="arr-prijs">${a.vanaf ? '<small>vanaf</small> ' : ''}<b>${euro(a.prijs)}</b>${a.eenheid ? ` <small>${e(a.eenheid)}</small>` : ''}</p>
        ${a.inbegrepen ? `<ul>${a.inbegrepen.map(x => `<li>${I.vink}<span>${e(x)}</span></li>`).join('')}</ul>` : ''}
        ${a.extra ? `<p class="arr-extra">${e(a.extra)}</p>` : ''}
        ${btnBoek(a.populair ? 'btn-main' : 'btn-line', a.knop || boekTekst, boekHref(a.boekUrl || B.url || (R ? '#' + (R.anker || 'ruimtes') : null)))}
      </article>`).join('')}
    </div>
    ${A.voetnoot ? `<p class="voetnoot">${e(A.voetnoot)}</p>` : ''}
  </div>
</section>` : '';

  // Tijdsloten: modus 'slots' (privésauna met vaste starttijden) of 'kalender' (verblijf: per ruimte naar de boekingskalender)
  let sTijd = '';
  if (T && T.modus === 'kalender') {
    const lijst = T.items || (R ? R.items.map(r => ({ naam: r.naam, plaats: r.plaats, url: r.boekUrl })) : []);
    sTijd = `
<section class="tijd" id="beschikbaarheid">
  <div class="wrap tijd-in">
    <div class="tijd-tekst">
      <h2>${e(T.titel || 'Bekijk wanneer er plek is')}</h2>
      ${T.tekst ? `<p>${e(T.tekst)}</p>` : ''}
      ${T.inUit ? `<dl class="inuit">${T.inUit.map(r => `<div><dt>${e(r[0])}</dt><dd>${e(r[1])}</dd></div>`).join('')}</dl>` : ''}
    </div>
    <ul class="kal-lijst">${lijst.map(x => { const h = boekHref(x.url); return `<li><a href="${e(h)}"${extern(h)}><span class="kal-naam">${e(x.naam)}</span><span class="kal-plaats">${e(x.plaats || '')}</span><span class="kal-knop">${I.kalender}${e(T.knop || 'Vrije data')}</span></a></li>`; }).join('')}</ul>
  </div>
</section>`;
  } else if (T) {
    sTijd = `
<section class="tijd" id="beschikbaarheid">
  <div class="wrap tijd-in">
    <div class="tijd-tekst">
      <h2>${e(T.titel || 'Kies je moment')}</h2>
      ${T.tekst ? `<p>${e(T.tekst)}</p>` : ''}
      ${T.noot ? `<p class="tijd-noot">${e(T.noot)}</p>` : ''}
    </div>
    <div class="slot-kaart" data-slots>
      ${T.duur ? `<fieldset><legend>Hoe lang?</legend><div class="chips">${T.duur.map((d, i) => `<button type="button" class="chip${i === (T.duurStart || 0) ? ' aan' : ''}" data-duur="${e(d.label)}">${e(d.label)}${d.prijs != null ? `<small>${euro(d.prijs)}</small>` : ''}</button>`).join('')}</div></fieldset>` : ''}
      ${T.personen ? `<fieldset><legend>Met hoeveel personen?</legend><div class="teller"><button type="button" data-p="-1" aria-label="Minder">${I.min}</button><output data-pers>${T.personen.start || 2}</output><button type="button" data-p="1" aria-label="Meer">${I.plus}</button></div>${T.personen.toeslag ? `<small class="toeslag">${e(T.personen.toeslag)}</small>` : ''}</fieldset>` : ''}
      <fieldset><legend>Welke dag?</legend><div class="chips dagen" data-dagen></div></fieldset>
      ${T.tijden && T.tijden.length ? `<fieldset><legend>${e(T.tijdLabel || 'Hoe laat?')}</legend><div class="chips tijden">${T.tijden.map(t => `<button type="button" class="chip" data-tijd="${e(t)}">${e(t)}${(T.piek || []).includes(t) ? '<small>piek</small>' : (T.dal || []).includes(t) ? '<small>dal</small>' : ''}</button>`).join('')}</div></fieldset>` : ''}
      <a class="btn btn-main slot-knop" data-slotknop href="#">${e(T.url ? 'Verder naar boeken' : (waNr ? 'Vraag dit moment aan via WhatsApp' : 'Vraag dit moment aan per mail'))}</a>
    </div>
  </div>
</section>`;
  }

  const sCadeau = C ? `
<section class="cadeau" id="cadeaubon">
  <div class="wrap cadeau-in">
    <div class="bon" aria-hidden="true">
      <span class="bon-naam">${e(S.kortNaam || S.naam)}</span>
      <span class="bon-wat">Cadeaubon</span>
      <span class="bon-bedrag" data-bonbedrag>${C.bedragen ? euro(C.bedragen[C.start || 0]) : ''}</span>
    </div>
    <div class="cadeau-tekst">
      <h2>${e(C.titel || 'Geef rust cadeau')}</h2>
      ${C.tekst ? `<p>${e(C.tekst)}</p>` : ''}
      ${C.bedragen ? `<div class="chips" data-bon>${C.bedragen.map((b, i) => `<button type="button" class="chip${i === (C.start || 0) ? ' aan' : ''}" data-bedrag="${e(typeof b === 'number' ? b : b)}">${euro(b)}</button>`).join('')}</div>` : ''}
      ${C.info ? `<p class="cadeau-info">${e(C.info)}</p>` : ''}
      <a class="btn btn-light" data-bonknop href="${e(C.url || waLink('Hallo, ik wil graag een cadeaubon bestellen.') || mailLink('Cadeaubon'))}"${extern(C.url || 'https:')}>${I.cadeau}<span>${e(C.knop || 'Bestel een cadeaubon')}</span></a>
    </div>
  </div>
</section>` : '';

  const sVerloop = V ? `
<section class="verloop wrap">
  <h2>${e(V.titel || 'Zo verloopt je bezoek')}</h2>
  <ol>${V.stappen.map(s => `<li><h3>${e(s.titel)}</h3><p>${e(s.tekst)}</p></li>`).join('')}</ol>
</section>` : '';

  const lijst = (titel, items, cls) => items && items.length ? `<div class="pr-blok ${cls}"><h3>${e(titel)}</h3><ul>${items.map(x => `<li>${ico(x.icoon)}<span>${e(x.tekst)}</span></li>`).join('')}</ul></div>` : '';
  const sPraktisch = M ? `
<section class="praktisch" id="praktisch">
  <div class="wrap">
    <div class="kop"><h2>${e(M.titel || 'Goed om te weten')}</h2>${M.intro ? `<p>${e(M.intro)}</p>` : ''}</div>
    <div class="pr-grid">
      ${lijst(M.aanwezigTitel || 'Ligt voor je klaar', M.aanwezig, 'aanwezig')}
      ${lijst(M.meenemenTitel || 'Neem zelf mee', M.meenemen, 'mee')}
      ${lijst(M.regelsTitel || 'Huisregels', M.regels, 'regels')}
    </div>
    ${M.bevestiging ? `<p class="voetnoot">${e(M.bevestiging)}</p>` : ''}
  </div>
</section>` : '';

  const sReviews = RV || S.google ? `
<section class="reviews" id="reviews">
  <div class="wrap rv-in">
    <div class="rv-score">
      ${S.google ? `<p class="rv-getal">${e(S.google.score)}</p>${stars()}<p>${e(S.google.aantal)} reviews op Google</p>${S.google.url ? `<a class="link" href="${e(S.google.url)}" target="_blank" rel="noopener">Lees ze op Google</a>` : ''}` : ''}
    </div>
    ${RV && RV.items && RV.items.length ? `<div class="rv-quotes n${Math.min(RV.items.length, 3)}">${RV.items.slice(0, 3).map(r => `<figure><blockquote>${e(r.tekst)}</blockquote><figcaption>${e(r.naam)}${r.bron ? `<span>${e(r.bron)}</span>` : ''}</figcaption></figure>`).join('')}</div>` : ''}
  </div>
</section>` : '';

  // openingstijden: TD.open = { 1: ['10:00','22:00'], ... 0: null } (0 = zondag) geeft "nu open / dicht"
  let nuOpen = '';
  if (TD && TD.open) {
    const d = new Date(), w = TD.open[d.getDay()], hm = d.getHours() * 60 + d.getMinutes();
    const m = s => { const [h, mi] = s.split(':').map(Number); return h * 60 + mi; };
    const open = w && hm >= m(w[0]) && hm < m(w[1]);
    nuOpen = `<p class="nu ${open ? 'open' : 'dicht'}"><i></i>${open ? `Nu open, tot ${e(w[1])}` : 'Nu gesloten'}</p>`;
  }
  const sContact = TD || RO ? `
<section class="contact" id="contact">
  <div class="wrap contact-in">
    <div class="contact-kop">
      <h2>${e((RO && RO.titel) || 'Route en contact')}</h2>
      ${RO && RO.tekst ? `<p>${e(RO.tekst)}</p>` : ''}
      <div class="contact-links">
        ${waNr ? `<a href="${e(waLink(S.waTekst))}" target="_blank" rel="noopener">${I.wa}<span>${e(S.telefoon || 'WhatsApp')}</span></a>` : (telLink ? `<a href="${telLink}">${I.tel}<span>${e(S.telefoon)}</span></a>` : '')}
        ${S.email ? `<a href="mailto:${e(S.email)}">${I.mail}<span>${e(S.email)}</span></a>` : ''}
      </div>
    </div>
    ${TD ? `<div class="tijden-blok"><h3>${e(TD.titel || 'Openingstijden')}</h3>${nuOpen}<dl>${TD.rijen.map(r => `<div><dt>${e(r[0])}</dt><dd>${e(r[1])}</dd></div>`).join('')}</dl>${TD.noot ? `<p class="klein">${e(TD.noot)}</p>` : ''}</div>` : ''}
    ${RO && RO.adressen ? `<div class="adressen"><h3>${e(RO.adressenTitel || 'Adres')}</h3><ul>${RO.adressen.map(a => `<li><div><b>${e(a.naam)}</b><span>${e(a.adres)}</span></div><a class="link" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(a.adres)}" target="_blank" rel="noopener">${I.pin}Route</a></li>`).join('')}</ul>${RO.parkeren ? `<p class="klein">${I.auto}<span>${e(RO.parkeren)}</span></p>` : ''}</div>` : ''}
  </div>
</section>` : '';

  const sFaq = F && F.length ? `
<section class="faq wrap" id="faq">
  <h2>Veelgestelde vragen</h2>
  <div class="faq-lijst">${F.map(q => `<details><summary><span>${e(q.v)}</span>${I.plus}</summary><p>${e(q.a)}</p></details>`).join('')}</div>
</section>` : '';

  const sSlot = `
<section class="slot">
  <div class="wrap slot-in">
    <h2>${e(S.slotTitel || 'Tijd voor rust?')}</h2>
    <div class="btns">${btnBoek('btn-light')}${btnWa('btn-ghost')}</div>
  </div>
</section>`;

  const jaar = new Date().getFullYear();
  const footer = `
<footer class="foot">
  <div class="wrap foot-in">
    <div><p class="foot-naam">${e(S.naam)}</p>${S.slogan ? `<p>${e(S.slogan)}</p>` : ''}</div>
    <div><h3>Contact</h3>${S.email ? `<p><a href="mailto:${e(S.email)}">${e(S.email)}</a></p>` : ''}${S.telefoon ? `<p><a href="${waNr ? e(waLink()) : telLink}">${e(S.telefoon)}</a></p>` : ''}</div>
    ${nav.length ? `<div><h3>Op deze pagina</h3>${nav.map(n => `<p><a href="${n[0]}">${e(n[1])}</a></p>`).join('')}</div>` : ''}
    ${S.kvk || S.adres ? `<div><h3>Gegevens</h3>${S.adres ? `<p>${e(S.adres)}</p>` : ''}${S.kvk ? `<p>KvK ${e(S.kvk)}</p>` : ''}</div>` : ''}
  </div>
  <div class="wrap foot-onder"><span>© ${jaar} ${e(S.naam)}</span></div>
</footer>`;

  const balk = `
<div class="boekbalk" aria-label="Snel reserveren">
  ${H.vanaf ? `<p><small>vanaf</small> <b>${euro(H.vanaf.prijs)}</b> <small>${e(H.vanaf.eenheid || '')}</small></p>` : `<p><b>${e(S.kortNaam || S.naam)}</b></p>`}
  <div>${waNr ? `<a class="rond" href="${e(waLink(S.waTekst))}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a>` : ''}${btnBoek('btn-main btn-klein')}</div>
</div>`;

  document.getElementById('app').innerHTML = `
<header class="nav" id="nav"><div class="wrap nav-in">
  <a class="brand" href="#top" aria-label="${e(S.naam)}">${brand}</a>
  <nav class="menu" aria-label="Menu">${nav.map(n => `<a href="${n[0]}">${e(n[1])}</a>`).join('')}</nav>
  ${btnBoek('btn-main btn-klein nav-cta')}
</div></header>
<main>
${sHero}${sIntro}${sRuimtes}${sPrijzen}${sTijd}${sCadeau}${sVerloop}${sPraktisch}${sReviews}${sContact}${sFaq}${sSlot}
</main>
${footer}${balk}`;

  // ---------- gedrag ----------
  const nv = document.getElementById('nav');
  const onScroll = () => { nv.classList.toggle('vast', scrollY > 40); document.body.classList.toggle('toon-balk', scrollY > innerHeight * 0.6); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // foto's per ruimte wisselen
  document.querySelectorAll('.ruimte').forEach(k => {
    const big = k.querySelector('.ruimte-foto');
    k.querySelectorAll('.duim').forEach(b => b.addEventListener('click', () => {
      big.src = b.dataset.src; k.querySelectorAll('.duim').forEach(x => x.classList.toggle('aan', x === b));
    }));
  });

  // tijdsloten
  const sk = document.querySelector('[data-slots]');
  if (sk) {
    const dagWrap = sk.querySelector('[data-dagen]');
    const namen = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'], mnd = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
    const dicht = T.dichtOp || [];
    const dagen = []; for (let i = 0; dagen.length < 7 && i < 21; i++) { const d = new Date(); d.setDate(d.getDate() + i); if (!dicht.includes(d.getDay())) dagen.push(d); }
    dagWrap.innerHTML = dagen.map((d, i) => `<button type="button" class="chip dag${i ? '' : ' aan'}" data-dag="${namen[d.getDay()]} ${d.getDate()} ${mnd[d.getMonth()]}"><small>${i === 0 ? 'vandaag' : i === 1 && (d - new Date()) < 2 * 864e5 ? 'morgen' : namen[d.getDay()]}</small>${d.getDate()} ${mnd[d.getMonth()]}</button>`).join('');
    const kies = (groep, el) => { groep.querySelectorAll('.chip').forEach(c => c.classList.toggle('aan', c === el)); upd(); };
    sk.querySelectorAll('.chips').forEach(g => g.addEventListener('click', ev => { const c = ev.target.closest('.chip'); if (c) kies(g, c); }));
    const out = sk.querySelector('[data-pers]');
    sk.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => {
      const n = Math.max(T.personen.min || 1, Math.min(T.personen.max || 12, +out.textContent + +b.dataset.p)); out.textContent = n; upd();
    }));
    const knop = sk.querySelector('[data-slotknop]');
    function upd() {
      const duur = sk.querySelector('[data-duur].aan'), dag = sk.querySelector('[data-dag].aan'), tijd = sk.querySelector('[data-tijd].aan');
      const t = `Hallo, ik wil graag ${T.wat || 'reserveren'}${dag ? ' op ' + dag.dataset.dag : ''}${tijd ? (/^\d/.test(tijd.dataset.tijd) ? ' om ' : ' ') + tijd.dataset.tijd.toLowerCase() : ''}${duur ? ' (' + duur.dataset.duur + ')' : ''}${out ? ' met ' + out.textContent + ' personen' : ''}. Is dat moment nog vrij?`;
      const h = T.url || waLink(t) || mailLink(`Reservering ${S.naam}`, t);
      knop.href = h; if (/^https?:/.test(h)) { knop.target = '_blank'; knop.rel = 'noopener'; }
    }
    upd();
  }

  // cadeaubon-bedrag
  const bon = document.querySelector('[data-bon]');
  if (bon) bon.addEventListener('click', ev => {
    const c = ev.target.closest('.chip'); if (!c) return;
    bon.querySelectorAll('.chip').forEach(x => x.classList.toggle('aan', x === c));
    document.querySelector('[data-bonbedrag]').textContent = c.textContent;
    if (!C.url) { const k = document.querySelector('[data-bonknop]'); k.href = waLink(`Hallo, ik wil graag een cadeaubon van ${c.textContent} bestellen.`) || mailLink('Cadeaubon', `Ik wil graag een cadeaubon van ${c.textContent} bestellen.`); }
  });

  requestAnimationFrame(() => document.body.classList.add('klaar'));
})();
