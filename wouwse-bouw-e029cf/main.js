// Sjabloon aannemer / verbouwbedrijf (23-12). Bouwt de hele pagina uit window.SITE (data.js).
// Elke sectie is optioneel en wordt los opgebouwd: een fout of ontbrekend veld haalt alleen die sectie weg, nooit de pagina.
// Alle velden staan uitgelegd onderin vakmensen/previews/demo-aannemer/data.js.
// Inspiratie en ontwerpkeuzes: vakmensen/sjabloon-aannemer-INSPIRATIE.md
(function () {
  const S = window.SITE || {};
  const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const L = x => Array.isArray(x) ? x.filter(v => v != null && v !== '') : (x ? [x] : []);
  const cijfers = s => String(s || '').replace(/[^\d+]/g, '');

  // WhatsApp alleen bij een 06-nummer. Een vast nummer geeft nooit een WhatsApp-knop, ook niet als het in telefoonIntl staat.
  const intl = String(S.telefoonIntl || '').replace(/\D/g, '');
  const wa = S.whatsapp !== false && /^316\d{8}$/.test(intl) ? `https://wa.me/${intl}` : null;
  const telNr = cijfers(S.telBel) || (intl ? '+' + intl : cijfers(S.telefoon));
  const tel = telNr ? `tel:${telNr}` : null;
  const telTekst = S.telefoon || telNr;
  const naam = S.naam || 'Verbouwbedrijf', vak = S.vak || 'Aannemer';
  const score = S.google ? parseFloat(String(S.google.score).replace(',', '.')) : 0;
  const G = S.google && score >= 4.5 ? S.google : null;             // onder 4,5: score nergens tonen
  const pos = p => p ? ` style="object-position:${e(p)}"` : '';
  const img = (src, alt, extra = '') => `<img src="${e(src)}" alt="${e(alt || '')}" ${extra}>`;

  const H = S.hero || {}, P = S.projecten || {}, D = S.diensten, W = S.werkwijze, O = S.over, R = S.reviews,
    WG = S.werkgebied, C = S.contact || {};

  // Projecten: met verhaal, duur of meerdere foto's = groot getoond. Alleen een foto = in het fotoraster eronder.
  const alle = L(P.items).map(x => ({ ...x, fotos: L(x.fotos).length ? L(x.fotos).map(f => typeof f === 'string' ? { foto: f } : f) : (x.foto ? [{ foto: x.foto, pos: x.pos, alt: x.alt }] : []) })).filter(x => x.fotos.length);
  const verhalen = alle.filter(x => x.tekst || x.duur || x.fotos.length > 1);
  const losAlle = [...alle.filter(x => !verhalen.includes(x)).map(x => ({ foto: x.fotos[0].foto, alt: x.fotos[0].alt, label: x.naam, sub: x.plaats })), ...L(P.los)]
    .map(x => typeof x === 'string' ? { foto: x } : x).filter(x => x.foto);
  // Staat de hero-foto ook in het raster, dan daar weglaten (zolang er genoeg overblijft).
  const heroFoto = H.foto || (verhalen[0] && verhalen[0].fotos.at(-1).foto) || (losAlle[0] && losAlle[0].foto);
  const los = losAlle.length > 3 ? losAlle.filter(x => x.foto !== heroFoto) : losAlle;
  const dItems = D ? L(D.items).filter(x => x.naam) : [];
  const stappen = W ? L(W.stappen).filter(x => x.naam) : [];
  const rItems = R ? L(R.items).filter(x => x.tekst) : [];
  const faq = L(S.faq).filter(f => f.v && f.a);

  // Kleuren. Tekst op de accentkleur wordt zelf licht of donker gekozen, zodat elke huiskleur leesbaar blijft.
  const wortel = document.documentElement.style, kl = S.kleuren || {};
  for (const [key, v] of Object.entries(kl)) if (v) wortel.setProperty('--' + key, v);
  const licht = hex => {
    const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex || ''); if (!m) return 1;
    const [r, g, b] = m.slice(1).map(h => { const c = parseInt(h, 16) / 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; });
    return .2126 * r + .7152 * g + .0722 * b;
  };
  if (kl.accent) wortel.setProperty('--op-accent', licht(kl.accent) > .2 ? '#1b2429' : '#ffffff');
  if (S.logoHoogte) wortel.setProperty('--logo-h', S.logoHoogte + 'px');

  document.title = `${naam} | ${S.titelExtra || (vak + (S.plaats ? ' in ' + S.plaats : ''))}`;
  if (H.tekst) { const d = document.createElement('meta'); d.name = 'description'; d.content = H.tekst; document.head.appendChild(d); }

  const metNaam = !S.logo || (S.logoMetNaam ?? S.logoVorm !== 'breed');
  const merk = (logo = S.logo) => `<a class="merk${naam.length > 24 ? ' lang' : ''}" href="#top" aria-label="${e(naam)}, naar boven">${logo ? img(logo, '', `class="${e(S.logoVorm || '')}"`) : ''}${metNaam ? `<span><b>${e(S.kortNaam || naam)}</b>${S.logo ? '' : `<small>${e(S.logoSub || vak + (S.plaats ? ' in ' + S.plaats : ''))}</small>`}</span>` : ''}</a>`;
  const nav = [(verhalen.length || los.length) && ['#projecten', 'Projecten'], dItems.length && ['#diensten', 'Diensten'],
    stappen.length && ['#werkwijze', 'Werkwijze'], O && ['#over', O.navNaam || 'Over ons'], rItems.length && ['#reviews', 'Reviews'],
    faq.length && ['#vragen', 'Vragen'], ['#contact', 'Contact']].filter(Boolean);
  const cta = S.ctaTekst || 'Offerte aanvragen';
  const tweede = wa ? `<a class="knop lijn" href="${wa}" target="_blank" rel="noopener">${e(S.waTekst || 'Stuur een WhatsApp')}</a>`
    : tel ? `<a class="knop lijn" href="${tel}">Bel ${e(telTekst)}</a>` : '';
  const kop = (titel, tekst) => `<div class="kop"><h2>${e(titel)}</h2>${tekst ? `<p class="lood">${e(tekst)}</p>` : ''}</div>`;

  const secties = {
    nav: () => `<a class="sla-over" href="#inhoud">Naar de inhoud</a><header class="nav" id="nav"><div class="wrap nav-in">
  ${merk()}
  <nav class="menu" id="menu" aria-label="Hoofdmenu">${nav.map(n => `<a href="${n[0]}"${n[0] === '#contact' ? ' class="alleen-mobiel"' : ''}>${e(n[1])}</a>`).join('')}</nav>
  ${tel ? `<a class="nav-tel" href="${tel}">${e(telTekst)}</a>` : ''}
  <a class="knop vol nav-cta" href="#contact">${e(S.navCta || 'Offerte aanvragen')}</a>
  <button class="menu-knop" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
</div></header>`,

    hero: () => {
      const foto = heroFoto;
      const vorm = !foto ? 'geen' : H.foto2 ? 'twee' : 'een';
      const pr = H.project, bij = pr && (pr.label || pr.sub);
      return `<section class="hero ${vorm}" id="top"><div class="wrap hero-in">
  <div class="hero-kop"><h1>${e(H.titel || L(H.regels).join(' ') || naam)}</h1></div>
  <div class="hero-zij">${H.tekst ? `<p class="lood">${e(H.tekst)}</p>` : ''}<div class="knoppen"><a class="knop vol" href="#contact">${e(cta)}</a>${tweede}</div></div>
  ${foto ? `<figure class="hero-foto"><picture>${H.fotoMobiel ? `<source media="(max-width:699px)" srcset="${e(H.fotoMobiel)}">` : ''}${img(foto, H.fotoAlt, `fetchpriority="high" style="--pd:${e(H.fotoPos || '50% 50%')};--pm:${e(H.fotoPosMobiel || H.fotoPos || '50% 50%')}"`)}</picture>
    ${bij ? `<figcaption class="maat"><i></i><span>${pr.label ? `<b>${e(pr.label)}</b>` : ''}${pr.label && pr.sub ? ', ' : ''}${e(pr.sub || '')}</span><i></i></figcaption>` : ''}</figure>` : ''}
  ${vorm === 'twee' ? `<div class="hero-foto2">${img(H.foto2, H.foto2Alt, pos(H.foto2Pos).trim())}</div>` : ''}
</div></section>`;
    },

    feiten: () => {
      const f = L(H.punten);
      if (!f.length && !G) return '';
      return `<div class="feiten"><div class="wrap"><ul>${G ? `<li><b>${e(String(G.score).replace('.', ','))}</b> op Google${G.aantal ? ` (${e(G.aantal)} ${G.aantal == 1 ? 'review' : 'reviews'})` : ''}</li>` : ''}${f.map(x => `<li>${e(x)}</li>`).join('')}</ul></div></div>`;
    },

    projecten: () => {
      if (!verhalen.length && !los.length) return '';
      const feiten = p => [['Plaats', p.plaats], ['Duur', p.duur], ['Jaar', p.jaar], ...L(p.feiten).map(f => [f.label, f.tekst])].filter(f => f[1]);
      const kaart = (p, i, groot) => {
        const n = p.fotos.length, id = 'pr' + i, ff = feiten(p);
        return `<article class="project ${groot ? 'groot' : 'half'}" data-project>
  <div class="pr-beeld"><div class="pr-lijst">${p.fotos.map((f, j) => `<button type="button" class="zoom${j === n - 1 ? ' aan' : ''}" id="${id}-${j}" data-groot="${e(f.foto)}"${j === n - 1 ? '' : ' inert'} aria-label="Foto groter bekijken: ${e(f.alt || p.naam || 'project')}">${img(f.foto, f.alt || p.naam, 'loading="lazy"' + pos(f.pos))}</button>`).join('')}</div>
  ${n > 1 ? `<div class="ketting" role="group" aria-label="Fases van dit project">${p.fotos.map((f, j) => `<button type="button" aria-pressed="${j === n - 1}" data-fase="${id}-${j}">${e(f.fase || `Foto ${j + 1}`)}</button>`).join('')}</div>` : ''}</div>
  <div class="pr-tekst">${p.naam ? `<h3>${e(p.naam)}</h3>` : ''}${p.tekst ? `<p>${e(p.tekst)}</p>` : ''}
  ${ff.length ? `<dl>${ff.map(f => `<div><dt>${e(f[0])}</dt><dd>${e(f[1])}</dd></div>`).join('')}</dl>` : ''}</div></article>`;
      };
      // Ritme: groot, twee halve, groot, twee halve ... Blijft er een over, dan wordt die groot.
      const uit = []; let i = 0;
      while (i < verhalen.length) {
        uit.push(kaart(verhalen[i], i, true)); i++;
        if (i + 1 < verhalen.length) { uit.push(`<div class="paar">${kaart(verhalen[i], i, false)}${kaart(verhalen[i + 1], i + 1, false)}</div>`); i += 2; }
      }
      // Fotoraster in rijen van gelijke hoogte: elke foto houdt zijn eigen verhouding.
      const r = { 1: [1], 2: [2], 3: [3], 4: [2, 2], 5: [2, 3], 6: [3, 3], 7: [2, 3, 2], 8: [3, 2, 3], 9: [3, 3, 3] }[Math.min(los.length, 9)] || [];
      let k = 0;
      const rijen = r.map(n => `<div class="rij n${n}">${los.slice(k, k += n).map(f => `<figure><button type="button" class="zoom" data-groot="${e(f.foto)}" aria-label="Foto groter bekijken${f.label ? ': ' + e(f.label) : ''}">${img(f.foto, f.alt || f.label, 'data-los')}</button>${f.label || f.sub ? `<figcaption>${f.label ? `<b>${e(f.label)}</b>` : ''}${f.sub ? `<span>${e(f.sub)}</span>` : ''}</figcaption>` : ''}</figure>`).join('')}</div>`).join('');
      return `<section class="projecten" id="projecten"><div class="wrap">
  ${kop(P.titel || 'Werk dat we hebben opgeleverd', P.tekst)}
  ${uit.join('')}
  ${rijen ? `<div class="raster">${verhalen.length ? `<h3>${e(P.losTitel || 'Ook van ons')}</h3>` : ''}${rijen}</div>` : ''}
</div></section>`;
    },

    diensten: () => dItems.length ? `<section class="diensten" id="diensten"><div class="wrap dn-in">
  <div class="dn-links">${kop(D.titel || 'Wat we voor u doen', D.tekst)}${D.foto ? `<div class="dn-foto">${img(D.foto, D.fotoAlt, 'loading="lazy"' + pos(D.fotoPos))}</div>` : ''}</div>
  <ul class="dn-lijst">${dItems.map(d => `<li><h3>${e(d.naam)}</h3>${d.tekst ? `<p>${e(d.tekst)}</p>` : ''}</li>`).join('')}</ul>
</div></section>` : '',

    werkwijze: () => stappen.length ? `<section class="werkwijze" id="werkwijze"><div class="wrap">
  <div class="ww-kop${W.foto ? ' met' : ''}">${kop(W.titel || 'Zo verloopt uw verbouwing', W.tekst)}${W.foto ? `<div class="ww-foto">${img(W.foto, W.fotoAlt, 'loading="lazy"' + pos(W.fotoPos))}</div>` : ''}</div>
  <ol class="stappen${stappen.some(s => s.duur) ? ' met-duur' : ''}" style="--n:${Math.min(stappen.length, 6)}">${stappen.map((s, i) => `<li><p class="duur">${e(s.duur || '')}</p><h3>${i + 1}. ${e(s.naam)}</h3>${s.tekst ? `<p>${e(s.tekst)}</p>` : ''}</li>`).join('')}</ol>
</div></section>` : '',

    over: () => {
      if (!O) return '';
      const km = L(S.keurmerken);
      return `<section class="over" id="over"><div class="wrap ov-in${O.foto ? '' : ' zonder'}">
  ${O.foto ? `<div class="ov-foto">${img(O.foto, O.fotoAlt, 'loading="lazy"' + pos(O.fotoPos))}</div>` : ''}
  <div class="ov-tekst"><h2>${e(O.titel || 'Over ' + naam)}</h2>${L(O.tekst).map(p => `<p>${e(p)}</p>`).join('')}
  ${O.naam ? `<p class="ov-naam"><b>${e(O.naam)}</b>${O.rol ? `<br>${e(O.rol)}` : ''}</p>` : ''}
  ${km.length ? `<ul class="keur">${km.map(x => `<li>${x.logo ? img(x.logo, x.naam, 'loading="lazy"') : `<b>${e(x.naam)}</b>`}${x.sub ? `<span>${e(x.sub)}</span>` : ''}</li>`).join('')}</ul>` : ''}</div>
</div></section>`;
    },

    reviews: () => {
      if (!rItems.length) return '';
      const [a, ...rest] = rItems.slice(0, 4);
      const q = (r, c = '') => `<figure class="${c}"><blockquote>${e(r.tekst)}</blockquote><figcaption><b>${e(r.naam || '')}</b>${r.plaats ? `, ${e(r.plaats)}` : ''}${r.sterren ? `, ${e(r.sterren)} van 5 sterren` : ''}${r.noot ? `<span class="noot">${e(r.noot)}</span>` : ''}</figcaption></figure>`;
      return `<section class="reviews" id="reviews"><div class="wrap">${kop(R.titel || 'Wat klanten zeggen', R.tekst)}
  <div class="rv-in${rest.length ? '' : ' een'}">${q(a, 'eerste')}${rest.length ? `<div class="rv-rest">${rest.map(r => q(r)).join('')}</div>` : ''}</div>
</div></section>`;
    },

    vragen: () => {
      const pl = WG ? L(WG.plaatsen) : [];
      if (!faq.length && !WG) return '';
      const gebied = WG ? `<div class="gebied"><h3>${e(WG.titel || 'Waar we werken')}</h3>${WG.tekst ? `<p>${e(WG.tekst)}</p>` : ''}${pl.length ? `<p>${pl.map(e).join(', ')}.</p>` : ''}</div>` : '';
      return `<section class="vragen" id="vragen"><div class="wrap vr-in${faq.length ? '' : ' alleen'}">
  ${faq.length ? kop(S.faqTitel || 'Vragen die we vaak krijgen') : ''}
  ${faq.length ? `<div class="vr-lijst">${faq.map((f, i) => `<details${i ? '' : ' open'}><summary>${e(f.v)}</summary><p>${e(f.a)}</p></details>`).join('')}</div>` : ''}
  ${gebied}
</div></section>`;
    },

    contact: () => {
      const soort = L(C.onderwerpen).length ? L(C.onderwerpen) : (dItems.length ? [...dItems.slice(0, 6).map(d => d.kort || d.naam), 'Iets anders'] : []);
      const rij = (l, v, h, x = '') => `<div><dt>${l}</dt><dd>${h ? `<a href="${h}"${x}>${e(v)}</a>` : e(v)}</dd></div>`;
      return `<section class="contact" id="contact"><div class="wrap ct-in">
  <div class="ct-links">${kop(C.titel || 'Vertel ons wat u wilt verbouwen', C.tekst)}
  <dl>${tel ? rij('Bellen', telTekst, tel) : ''}${S.telefoon2 ? rij('Of bel', S.telefoon2, 'tel:' + cijfers(S.telefoon2)) : ''}${wa ? rij('WhatsApp', S.waContact || 'Stuur een bericht of foto', wa, ' target="_blank" rel="noopener"') : ''}${S.email ? rij('E-mail', S.email, 'mailto:' + e(S.email)) : ''}${S.adres ? rij('Adres', L(S.adres).join(', ')) : ''}${L(S.openingstijden).length ? rij('Bereikbaar', L(S.openingstijden).join(', ')) : ''}</dl></div>
  <form class="form" id="form" novalidate>
    ${soort.length > 1 ? `<fieldset><legend>Wat wilt u laten doen?</legend><div class="keuzes">${soort.map((o, i) => `<label><input type="radio" name="soort" value="${e(o)}"${i ? '' : ' checked'}><span>${e(o)}</span></label>`).join('')}</div></fieldset>` : ''}
    <label for="f-bericht">Uw plan in het kort<textarea id="f-bericht" name="bericht" rows="4" required placeholder="${e(C.voorbeeld || 'Bijvoorbeeld: aanbouw van 3 meter achter het huis, met een schuifpui')}"></textarea></label>
    <div class="veld2"><label for="f-naam">Naam<input id="f-naam" name="naam" required autocomplete="name"></label><label for="f-plaats">Plaats<input id="f-plaats" name="plaats" autocomplete="address-level2"></label></div>
    <div class="veld2"><label for="f-email">E-mailadres<input id="f-email" type="email" name="email" required autocomplete="email"></label><label for="f-tel">Telefoonnummer (mag leeg)<input id="f-tel" type="tel" name="tel" autocomplete="tel"></label></div>
    <button class="knop vol" type="submit">${e(C.knop || 'Aanvraag versturen')}</button>
    <p class="melding" id="melding" role="status">${e(C.belofte || '')}</p>
  </form>
</div></section>`;
    },

    voet: () => `<footer class="voet"><div class="wrap vt-in">
  <div>${S.logoWit ? merk(S.logoWit) : S.logo && S.logoVorm === 'breed' ? `<p class="vt-naam">${e(naam)}</p>` : merk()}${S.voetTekst ? `<p>${e(S.voetTekst)}</p>` : ''}</div>
  <nav aria-label="Menu onderaan">${nav.map(n => `<a href="${n[0]}">${e(n[1])}</a>`).join('')}</nav>
  <div>${tel ? `<a href="${tel}">${e(telTekst)}</a>` : ''}${S.email ? `<a href="mailto:${e(S.email)}">${e(S.email)}</a>` : ''}${L(S.adres).map(a => `<span>${e(a)}</span>`).join('')}${S.kvk ? `<span>KvK ${e(S.kvk)}</span>` : ''}</div>
</div></footer>
<dialog class="licht" id="licht" aria-label="Foto groot"><button type="button" class="knop" id="licht-dicht">Sluiten</button><img alt=""></dialog>`
  };

  const bouw = n => { try { return secties[n](); } catch (err) { console.warn('Sectie overgeslagen:', n, err); return ''; } };
  document.getElementById('app').innerHTML = `${bouw('nav')}<main id="inhoud" tabindex="-1">${['hero', 'feiten', 'projecten', 'diensten', 'werkwijze', 'over', 'reviews', 'vragen', 'contact'].map(bouw).join('\n')}</main>${bouw('voet')}`;

  // Gedrag, elk los: een fout hier raakt de rest niet.
  const $$ = (q, w = document) => [...w.querySelectorAll(q)];
  const veilig = f => { try { f(); } catch (err) { console.warn(err); } };
  const bijLaden = (im, f) => im.complete && im.naturalWidth ? f() : im.addEventListener('load', f, { once: true });

  veilig(() => {                                                     // mobiel menu
    const nav$ = document.getElementById('nav'), b = nav$.querySelector('.menu-knop');
    const zet = open => { nav$.classList.toggle('open', open); b.setAttribute('aria-expanded', open); b.textContent = open ? 'Sluiten' : 'Menu'; };
    b.addEventListener('click', () => zet(!nav$.classList.contains('open')));
    $$('#menu a').forEach(a => a.addEventListener('click', () => zet(false)));
    addEventListener('keydown', ev => { if (ev.key === 'Escape' && nav$.classList.contains('open')) { zet(false); b.focus(); } });
  });
  veilig(() => $$('[data-fase]').forEach(b => b.addEventListener('click', () => {   // fases van een project
    const doel = document.getElementById(b.dataset.fase);
    $$('.zoom', doel.parentNode).forEach(z => { z.classList.toggle('aan', z === doel); z.inert = z !== doel; });
    $$('[data-fase]', b.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b));
  })));
  veilig(() => $$('img[data-los]').forEach(im => bijLaden(im, () => {               // fotoraster: echte verhouding
    const fig = im.closest('figure'), rij = fig.parentNode;
    fig.dataset.v = Math.min(2, Math.max(.7, im.naturalWidth / im.naturalHeight));
    const vs = $$('figure', rij).map(f => +f.dataset.v || 1.5), som = vs.reduce((a, b) => a + b, 0);
    const min = rij.classList.contains('n1') ? 1.9 : 2.2, f = som < min ? min / som : 1;   // niet te hoog worden
    $$('figure', rij).forEach((x, i) => x.style.setProperty('--v', (vs[i] * f).toFixed(3)));
  })));
  veilig(() => $$('.project.groot').forEach(p => $$('img', p).slice(-1).forEach(im => bijLaden(im, () => {
    if (im.naturalWidth < 1500) p.classList.add('smal');             // kleine foto: niet schermbreed oprekken
  }))));
  veilig(() => {                                                     // foto groot bekijken
    const d = document.getElementById('licht'), im = d.querySelector('img');
    $$('[data-groot]').forEach(b => b.addEventListener('click', () => { im.src = b.dataset.groot; im.alt = b.querySelector('img').alt; d.showModal(); }));
    d.addEventListener('click', ev => { if (ev.target !== im) d.close(); });
  });
  veilig(() => document.getElementById('form').addEventListener('submit', ev => {
    ev.preventDefault();
    const f = ev.target, n = document.getElementById('melding');
    const fout = $$('[required]', f).filter(x => !x.value.trim() || !x.checkValidity());
    $$('[required]', f).forEach(x => x.setAttribute('aria-invalid', fout.includes(x)));
    n.className = 'melding ' + (fout.length ? 'fout' : 'goed');
    n.textContent = fout.length ? 'Vul uw plan, naam en een geldig e-mailadres in.' : 'Dit is een voorbeeldsite. Uw aanvraag is nog niet verstuurd.';
    if (fout.length) fout[0].focus();
  }));
})();
