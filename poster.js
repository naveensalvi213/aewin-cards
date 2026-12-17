/* Aewin Automates poster editor 2.0 — the counter poster shops print for the first signup.
   Element model (logo, hero image, texts, QR, reward, shapes, stickers) rendered by one canvas renderer,
   so the preview is exactly what gets printed. Needs renderer.js + scene.js. */
const PW = 600, PH = 848;
const PFMT = [['A4', 21], ['A5', 14.8], ['A6', 10.5], [() => T('Tischaufsteller', 'Table tent'), 14.8]];   // the table tent: two A5 faces on one A4 sheet, folded
const fmtName = i => typeof PFMT[i][0] === 'function' ? PFMT[i][0]() : PFMT[i][0];
const PTPL = () => [T('Klar', 'Clean'), T('Stempel', 'Stamp'), 'Hero', 'Glow'];
const PFONT = () => [[T('Modern', 'Modern'), '"Funnel Display", "Geist", Arial, sans-serif', -2.5], [T('Elegant', 'Elegant'), '"Instrument Serif", Georgia, serif', -1], [T('Klar', 'Plain'), '"Geist", Arial, sans-serif', -1.5]];
const PCOL = cfg => [{bg:cfg.bg, fg:cfg.fg, ac:cfg.glow}, {bg:'#F4EFE6', fg:'#1B1A17', ac:cfg.glow}, {bg:'#FFFFFF', fg:'#0E0E10', ac:'#2340D6'}, {bg:'#0B0B0D', fg:'#F3F1EC', ac:'#D2FB3C'}, {bg:'#0F3B2E', fg:'#F2EBD9', ac:'#E8B84A'}, {bg:'#FF5A36', fg:'#1A0B06', ac:'#1A0B06'}];
const PSTICK = () => [['stamp', T('Stempel', 'Stamp')], ['scan', T('Hier scannen', 'Scan here')], ['new', T('Neu', 'New')], ['free', T('Gratis', 'Free')], ['star', T('Stern', 'Star')]];
/* the poster's own texts in the language of the shop's customers (not the dashboard language); one entry = 16 languages */
const PLANGS = ['de', 'en', 'fr', 'it', 'es', 'pt', 'nl', 'pl', 'cs', 'sk', 'hu', 'hr', 'sl', 'ro', 'tr', 'ru'];
const PLN = {de: 'Deutsch', en: 'English', fr: 'Français', it: 'Italiano', es: 'Español', pt: 'Português', nl: 'Nederlands', pl: 'Polski', cs: 'Čeština', sk: 'Slovenčina', hu: 'Magyar', hr: 'Hrvatski', sl: 'Slovenščina', ro:'Română', tr:'Türkçe', ru:'Русский'};
const PTX_ = {
  head: ['Deine Stempelkarte.', 'Your stamp card.', 'Ta carte de fidélité.', 'La tua carta fedeltà.', 'Tu tarjeta de sellos.', 'O teu cartão de carimbos.', 'Jouw stempelkaart.', 'Twoja karta z pieczątkami.', 'Tvoje věrnostní karta.', 'Tvoja vernostná karta.', 'A pecsétgyűjtő kártyád.', 'Tvoja kartica vjernosti.', 'Tvoja kartica zvestobe.', 'Cardul tău de fidelitate.', 'Damga kartın.', 'Ваша карта лояльности.'],
  sub: ['Scannen, ins Wallet legen, fertig.', 'Scan, add to Wallet, done.', 'Scanne, ajoute au Wallet, c’est fait.', 'Scansiona, aggiungi al Wallet, fatto.', 'Escanea, añade a Wallet y listo.', 'Lê o código, adiciona à Wallet, pronto.', 'Scannen, in je Wallet zetten, klaar.', 'Zeskanuj, dodaj do Wallet, gotowe.', 'Naskenuj, přidej do Wallet, hotovo.', 'Naskenuj, pridaj do Wallet, hotovo.', 'Szkenneld, tedd a Walletbe, kész.', 'Skeniraj, dodaj u Wallet, gotovo.', 'Skeniraj, dodaj v Wallet, končano.', 'Scanează, adaugă în Wallet, gata.', 'Tara, Wallet’a ekle, bitti.', 'Сканируйте, добавьте в Wallet, готово.'],
  foot: ['KEINE APP NÖTIG', 'NO APP NEEDED', 'AUCUNE APPLI NÉCESSAIRE', 'NESSUNA APP NECESSARIA', 'SIN DESCARGAR APPS', 'SEM PRECISAR DE APP', 'GEEN APP NODIG', 'BEZ APLIKACJI', 'BEZ APLIKACE', 'BEZ APLIKÁCIE', 'NEM KELL ALKALMAZÁS', 'BEZ APLIKACIJE', 'BREZ APLIKACIJE', 'FĂRĂ APLICAȚIE', 'UYGULAMA GEREKMEZ', 'БЕЗ ПРИЛОЖЕНИЯ'],
  stamps: [{other: 'Stempel'}, {one: 'stamp', other: 'stamps'}, {one: 'tampon', other: 'tampons'}, {one: 'timbro', other: 'timbri'}, {one: 'sello', other: 'sellos'}, {one: 'carimbo', other: 'carimbos'}, {one: 'stempel', other: 'stempels'}, {one: 'pieczątka', few: 'pieczątki', other: 'pieczątek'}, {one: 'razítko', few: 'razítka', other: 'razítek'}, {one: 'pečiatka', few: 'pečiatky', other: 'pečiatok'}, {other: 'pecsét'}, {one: 'pečat', few: 'pečata', other: 'pečata'}, {one: 'žig', two: 'žiga', few: 'žigi', other: 'žigov'}, {one: 'ștampilă', few: 'ștampile', other: 'de ștampile'}, {other: 'damga'}, {one: 'штамп', few: 'штампа', many: 'штампов', other: 'штампа'}],
  scan: ['HIER SCANNEN', 'SCAN HERE', 'SCANNE ICI', 'SCANSIONA QUI', 'ESCANEA AQUÍ', 'LÊ AQUI', 'SCAN HIER', 'ZESKANUJ', 'NASKENUJ', 'NASKENUJ', 'SZKENNELD', 'SKENIRAJ', 'SKENIRAJ', 'SCANEAZĂ', 'BURAYI TARA', 'СКАНИРУЙТЕ'],
  new: ['NEU', 'NEW', 'NOUVEAU', 'NUOVO', 'NUEVO', 'NOVO', 'NIEUW', 'NOWOŚĆ', 'NOVINKA', 'NOVINKA', 'ÚJ', 'NOVO', 'NOVO', 'NOU', 'YENİ', 'НОВИНКА'],
  free: ['GRATIS', 'FREE', 'GRATUIT', 'GRATIS', 'GRATIS', 'GRÁTIS', 'GRATIS', 'ZA DARMO', 'ZDARMA', 'ZADARMO', 'INGYEN', 'BESPLATNO', 'BREZPLAČNO', 'GRATUIT', 'ÜCRETSİZ', 'БЕСПЛАТНО']
};
const plang = l => PLANGS.includes(l) ? l : 'de';
function PTX(l, k, n){ let v = PTX_[k][PLANGS.indexOf(plang(l))]; if (v && typeof v === 'object') { let c = 'other'; try { c = new Intl.PluralRules(plang(l)).select(n); } catch(e){} v = v[c] || v.other; } return v; }
/* the reward name in a language: the shop's AI translation while it belongs to the current text (same rule as the server) */
function rewardIn(cfg, l){ const t = cfg.rewardI18n, src = t && (t._from === 'de' ? cfg.reward0 : cfg.rewardEn); if (t && t._src && t._src === src && t[l]) return t[l]; return l === 'de' ? (cfg.reward0 || cfg.reward) : (cfg.rewardEn || cfg.reward); }
const rewardLine = (cfg, l) => `${cfg.total} ${PTX(l, 'stamps', cfg.total)} = ${rewardIn(cfg, l)}`;
const footLine = l => `APPLE WALLET · GOOGLE WALLET · ${PTX(l, 'foot')}`;
const HEXP = /^#[0-9a-f]{6}$/i;
/* the poster colours: one of the sets, or the shop's own three colours */
const colOf = (m, cfg) => m.col === -1 && m.cc && HEXP.test(m.cc.bg) && HEXP.test(m.cc.fg) && HEXP.test(m.cc.ac) ? m.cc : PCOL(cfg)[m.col] || PCOL(cfg)[0];
/* images: uploaded ones live in memory (data) or in the shop's storage (https); loading ones redraw when ready */
const peWaits = [];
function peImg(key){ if (!key) return null; let im = peImgs[key];
  if (!im && /^https:\/\//.test(key)) { im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => peWaits.forEach(f => { try { f(); } catch(e){} }); im.src = key; peImgs[key] = im; }
  return im && im.complete && im.naturalWidth ? im : null; }
let peId = 1;
const el = (type, o) => ({id:peId++, type, x:.5, y:.5, w:.4, h:0, rot:0, ...o});
function posterTemplate(tpl, cfg, lang){
  const l = plang(lang || (typeof L !== 'undefined' ? L : 'de')), head = PTX(l, 'head'), sub = PTX(l, 'sub');
  const A = [el('logo', {x:.27, y:.075, w:.46}), el('text', {role:'head', text:head, x:.5, y:.215, w:.86, size:66, align:'left'}), el('text', {role:'sub', text:sub, x:.5, y:.33, w:.86, size:21, align:'left', alpha:.75}),
    el('qr', {x:.5, y:.6, w:.4}), el('reward', {x:.5, y:.835, w:.5}), el('text', {role:'foot', text:footLine(l), x:.5, y:.955, w:.9, size:13, align:'center', alpha:.55, caps:true})];
  if (tpl === 1) A.splice(0, 0, el('sticker', {kind:'stamp', x:.86, y:.17, w:.5, rot:-.3, alpha:.12}), el('sticker', {kind:'stamp', x:.12, y:.9, w:.36, rot:.4, alpha:.08}));
  if (tpl === 2) { A.splice(0, 0, el('hero', {x:.5, y:.2, w:1, h:.4})); A[1] = el('logo', {x:.27, y:.075, w:.46, onHero:true}); A[2] = el('text', {role:'head', text:head, x:.5, y:.49, w:.86, size:56, align:'left'}); A[3] = el('text', {role:'sub', text:sub, x:.5, y:.575, w:.86, size:20, align:'left', alpha:.75}); A[4] = el('qr', {x:.5, y:.735, w:.27}); A[5] = el('reward', {x:.5, y:.885, w:.5}); }
  if (tpl === 3) { A[0] = el('logo', {x:.5, y:.08, w:.46, center:true}); A[1].align = A[2].align = 'center'; A.splice(0, 0, el('shape', {kind:'glow', x:.5, y:.6, w:1.3, h:.9})); }
  A.forEach(e => { if (e.type === 'text' && e.role) e.auto = true; });   // a default text follows the poster language until someone edits it
  return A;
}
const posterModel = (cfg, lang) => ({v:2, tpl:0, col:0, cc:null, font:0, fmt:1, lang:plang(lang || (typeof L !== 'undefined' ? L : 'de')), lang2:null, els:posterTemplate(0, cfg, lang), sel:null});
/* the default text of a role in a language (head, sub, foot, second-language line) */
function roleText(role, l, l2){ if (role === 'head') return PTX(l, 'head'); if (role === 'sub') return PTX(l, 'sub'); if (role === 'foot') return footLine(l); if (role === 'bi') return `${PTX(l2, 'head')} ${PTX(l2, 'sub')}`; return null; }
/* a saved poster from an older version or another device: keep what is valid, fill in the rest */
function posterSane(o, cfg, lang){
  const m = posterModel(cfg, lang); if (!o || typeof o !== 'object' || !Array.isArray(o.els)) return m;
  const types = ['logo', 'text', 'qr', 'reward', 'hero', 'shape', 'sticker'], num = (v, a, b, d) => Number.isFinite(+v) ? Math.max(a, Math.min(b, +v)) : d;
  const els = o.els.filter(e => e && types.includes(e.type)).slice(0, 60).map(e => ({...e, id:peId++, x:num(e.x, -.2, 1.2, .5), y:num(e.y, -.2, 1.2, .5), w:num(e.w, .02, 1.6, .4), h:num(e.h, 0, 1.2, 0), rot:num(e.rot, -7, 7, 0),
    ...(e.type === 'text' ? {text:String(e.text || '').slice(0, 120), size:num(e.size, 8, 140, 24)} : {}), ...(e.img && !/^https:\/\//.test(e.img) ? {img:null} : {})}));
  if (!els.some(e => e.type === 'qr')) els.push(el('qr', {x:.5, y:.6, w:.4}));   // the QR code is the point of the poster
  return {...m, tpl:num(o.tpl, 0, 3, 0) | 0, col:o.col === -1 ? -1 : num(o.col, 0, 5, 0) | 0, cc:o.cc && HEXP.test(o.cc.bg) && HEXP.test(o.cc.fg) && HEXP.test(o.cc.ac) ? {bg:o.cc.bg, fg:o.cc.fg, ac:o.cc.ac} : null,
    font:num(o.font, 0, 2, 0) | 0, fmt:num(o.fmt, 0, PFMT.length - 1, 1) | 0, lang:plang(o.lang || m.lang), lang2:o.lang2 && PLANGS.includes(o.lang2) && o.lang2 !== o.lang ? o.lang2 : null, els};
}
/* the model as it is saved: no selection, no in-memory images */
const posterSave = m => ({v:2, tpl:m.tpl, col:m.col, cc:m.cc, font:m.font, fmt:m.fmt, lang:m.lang, lang2:m.lang2, els:m.els.map(e => { const o = {...e}; delete o.id; if (o.img && !/^https:\/\//.test(o.img)) delete o.img; return o; })});

/* ---------- renderer ---------- */
const peImgs = {};
function drawPoster(c, m, cfg, o = {}){
  const col = colOf(m, cfg), k = o.scale || 1, F = PFONT()[m.font] || PFONT()[0], b0 = o.bleed || 0, ox = o.x || 0, oy = o.y || 0, lang = m.lang || (typeof L !== 'undefined' ? L : 'de');
  c.save(); c.setTransform(k, 0, 0, k, ox * k, oy * k);   // o.bleed: extra margin (poster units) painted around the page for print shops
  c.fillStyle = col.bg; c.fillRect(-b0, -b0, PW + 2 * b0, PH + 2 * b0);
  const ink = e => e.color === 'ac' ? col.ac : HEXP.test(e.color || '') ? e.color : col.fg;
  const bb = {};
  for (const e of m.els) {
    const cx = e.x * PW, cy = e.y * PH, w = e.w * PW; c.save(); c.globalAlpha = e.alpha == null ? 1 : e.alpha;
    if (e.type === 'hero') { const h = e.h * PH; let x0 = cx - w / 2, y0 = cy - h / 2, wb = w, hb = h; const r = e.w < .98 ? 22 : 0;
      if (b0 && r === 0) { if (x0 <= 1) { x0 -= b0; wb += b0; } if (x0 + wb >= PW - 1) wb += b0; if (y0 <= 1) { y0 -= b0; hb += b0; } }   // a full-width image runs into the bleed
      c.beginPath(); rrect(c, x0, y0, wb, hb, r); c.clip();
      const im = peImg(e.img); if (im) { cover(c, im, x0, y0, wb, hb); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x0, y0, wb, hb); }
      else { c.fillStyle = col.ac; c.fillRect(x0, y0, wb, hb); c.globalAlpha = .16; c.fillStyle = lum(col.ac) > .6 ? '#000' : '#fff'; for (let yy = 0; yy < 7; yy++) for (let xx = 0; xx < 9; xx++) { c.save(); c.translate(x0 + xx * 80 + (yy % 2) * 40 - 14, y0 + yy * 64 - 8); c.scale(1.3, 1.3); G[glyphOf(cfg.glyph)](c); c.restore(); } }
      bb[e.id] = [Math.max(0, x0), Math.max(0, y0), Math.min(PW, x0 + wb), Math.min(PH, y0 + hb)]; }
    else if (e.type === 'shape') { const h = (e.h || e.w) * PH;
      if (e.kind === 'glow') { const g = c.createRadialGradient(cx, cy, 10, cx, cy, w / 2); g.addColorStop(0, col.ac + '70'); g.addColorStop(1, col.ac + '00'); c.fillStyle = g; c.fillRect(cx - w / 2, cy - h / 2, w, h); bb[e.id] = [cx - w * .25, cy - h * .25, cx + w * .25, cy + h * .25]; }
      else { c.fillStyle = HEXP.test(e.color || '') ? e.color : col.ac; c.translate(cx, cy); c.rotate(e.rot); c.beginPath(); if (e.kind === 'circle') c.arc(0, 0, w / 2, 0, 7); else rrect(c, -w / 2, -w * .3, w, w * .6, w * .08); c.fill(); bb[e.id] = [cx - w / 2, cy - (e.kind === 'circle' ? w / 2 : w * .3), cx + w / 2, cy + (e.kind === 'circle' ? w / 2 : w * .3)]; } }
    else if (e.type === 'sticker') { c.translate(cx, cy); c.rotate(e.rot);
      if (e.kind === 'stamp') { const im = stampImg({...cfg, stamp:{...cfg.stamp, ink:col.ac, style:'ink'}}, 1); c.drawImage(im, -w / 2, -w / 2, w, w); }
      else if (e.kind === 'scan') { const fillc = HEXP.test(e.color || '') ? e.color : col.ac, t = PTX(lang, 'scan'); c.fillStyle = fillc; c.font = `700 ${w * .16}px ${SANS}`; setLS(c, `${w * .012}px`);
        const tw = Math.max(w * .78, c.measureText(t).width + w * .3), th = w * .34; c.beginPath(); rrect(c, -tw / 2, -th / 2, tw, th, th / 2); c.fill();
        c.beginPath(); c.moveTo(-w * .09, th / 2 - 1); c.lineTo(w * .09, th / 2 - 1); c.lineTo(0, th / 2 + w * .13); c.closePath(); c.fill();   // the pointer to the QR code below
        c.fillStyle = lum(fillc) > .6 ? '#111' : '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 0, w * .012); setLS(c, '0px'); bb[e.id] = [cx - tw / 2, cy - th / 2, cx + tw / 2, cy + th / 2 + w * .13]; }
      else { c.fillStyle = e.kind === 'star' ? '#F5C542' : HEXP.test(e.color || '') ? e.color : col.ac; c.beginPath(); const n = 14; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, r = (i % 2 ? .4 : .5) * w; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill();
        c.fillStyle = lum(c.fillStyle) > .6 ? '#111' : '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${w * (e.kind === 'star' ? .42 : .2)}px ${SANS}`; if (e.kind === 'star') { c.save(); const kk = w * .5 / 40; c.translate(-20 * kk, -20 * kk); c.scale(kk, kk); G.star(c); c.restore(); } else c.fillText(e.kind === 'new' ? PTX(lang, 'new') : PTX(lang, 'free'), 0, w * .02); }
      if (e.kind !== 'scan') bb[e.id] = [cx - w / 2, cy - w / 2, cx + w / 2, cy + w / 2]; }
    else if (e.type === 'logo') { const onTop = e.onHero ? (lum(col.ac) > .6 ? '#111' : '#fff') : col.fg, s = 54 * (e.w / .46), im = peImg(e.img);
      c.font = `600 ${22 * (e.w / .46)}px ${SANS}`; const tw = c.measureText(cfg.shop).width, total = s + 14 * (e.w / .46) + tw, x0 = e.center ? cx - total / 2 : cx - w / 2;
      if (im) { c.save(); c.beginPath(); c.arc(x0 + s / 2, cy, s / 2, 0, 7); c.clip(); cover(c, im, x0, cy - s / 2, s, s); c.restore(); }
      else drawLogoMark(c, {...cfg, fg:onTop, bg:e.onHero ? col.ac : col.bg}, x0, cy - s / 2, s, true);
      c.fillStyle = onTop; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(cfg.shop, x0 + s + 14 * (e.w / .46), cy + 1); bb[e.id] = [x0, cy - s / 2, x0 + total, cy + s / 2]; }
    else if (e.type === 'text') { const role = e.role, fam = role === 'head' ? F[1] : SANS, wt = role === 'head' ? (m.font === 1 ? 400 : 600) : 500, lh = e.size * (role === 'head' ? .98 : 1.3);
      c.fillStyle = ink(e); c.textBaseline = 'alphabetic'; c.font = `${wt} ${e.size}px ${fam}`; setLS(c, role === 'head' ? F[2] + 'px' : e.caps ? '1.6px' : '0px');
      const x0 = cx - w / 2, ax = e.align === 'center' ? cx : x0; c.textAlign = e.align; const words = (e.text || ' ').split(' '), lines = []; let line = '';
      words.forEach(wd => { const t = line ? line + ' ' + wd : wd; if (c.measureText(t).width > w && line) { lines.push(line); line = wd; } else line = t; }); lines.push(line);
      const top = cy - lines.length * lh / 2; lines.forEach((l, i) => c.fillText(l, ax, top + (i + .78) * lh)); setLS(c, '0px'); bb[e.id] = [x0, top, x0 + w, top + lines.length * lh]; }
    else if (e.type === 'qr') { const s = w; c.shadowColor = 'rgba(0,0,0,.18)'; c.shadowBlur = 30; c.shadowOffsetY = 10; c.fillStyle = '#fff'; c.beginPath(); rrect(c, cx - s * .59, cy - s * .59, s * 1.18, s * 1.18, s * .1); c.fill(); c.shadowColor = 'transparent';
      drawQR(c, cx - s / 2, cy - s / 2, s, 31 + cfg.shop.length); bb[e.id] = [cx - s * .59, cy - s * .59, cx + s * .59, cy + s * .59]; }
    else if (e.type === 'reward') { const light = lum(col.bg) > .6, rt = rewardLine(cfg, lang), sz = 19 * (e.w / .5); c.font = `600 ${sz}px ${SANS}`; const rw = c.measureText(rt).width + sz * 2.3, rh = sz * 2.3;
      c.fillStyle = light ? col.fg : col.ac; c.beginPath(); rrect(c, cx - rw / 2, cy - rh / 2, rw, rh, rh / 2); c.fill(); c.fillStyle = lum(c.fillStyle) > .6 ? '#111' : '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(rt, cx, cy + 1); bb[e.id] = [cx - rw / 2, cy - rh / 2, cx + rw / 2, cy + rh / 2]; }
    c.restore();
  }
  c.save(); c.globalAlpha = .05; c.globalCompositeOperation = 'overlay'; c.fillStyle = c.createPattern(grain, 'repeat'); c.fillRect(-b0, -b0, PW + 2 * b0, PH + 2 * b0); c.restore();
  if (o.guides) { c.strokeStyle = '#FF2D8A'; c.lineWidth = 1.5; c.setLineDash([6, 6]); if (o.guides.v) { c.beginPath(); c.moveTo(PW / 2, 0); c.lineTo(PW / 2, PH); c.stroke(); } if (o.guides.h != null) { c.beginPath(); c.moveTo(0, o.guides.h * PH); c.lineTo(PW, o.guides.h * PH); c.stroke(); } c.setLineDash([]); }
  c.restore(); return bb;
}

/* ---------- editor ---------- */
function mountPosterEditor(root, getCfg, opts = {}){
  let cfg = getCfg(), m = opts.initial ? posterSane(opts.initial, cfg, opts.lang) : posterModel(cfg, opts.lang), bb = {}, guides = null, hist = [], fut = [];
  const snap = () => JSON.stringify({...m, sel:null});
  const changed = () => { if (opts.onChange) try { opts.onChange(posterSave(m)); } catch(e){ console.error(e); } };
  const commit = () => { hist.push(snap()); if (hist.length > 60) hist.shift(); fut = []; tools(); changed(); };
  const restore = j => { const sel = m.sel; m = JSON.parse(j); m.sel = m.els.some(e => e.id === sel) ? sel : null; all(); changed(); };
  root.classList.add('pe'); root.tabIndex = 0;
  root.innerHTML = `<div class="pe-side">
      <div class="pe-tabs" role="tablist"></div>
      <div class="pe-pane" data-pane="0"><div class="pe-lbl" data-t="tpl"></div><div class="pe-tpls"></div><div class="pe-lbl" data-t="col"></div><div class="pe-cols"></div><div class="pe-cc"></div><div class="pe-lbl" data-t="lang"></div><div class="pe-langs"></div><div class="pe-lbl" data-t="font"></div><div class="pe-fonts"></div><div class="pe-lbl" data-t="fmt"></div><div class="pe-fmt"></div></div>
      <div class="pe-pane" data-pane="1"><div class="pe-lbl" data-t="add"></div><div class="pe-add"></div><div class="pe-lbl" data-t="brand"></div><div class="pe-up"><label class="pe-btn"><span data-t="logo"></span><input type="file" accept="image/*" data-up="logo" hidden></label><label class="pe-btn"><span data-t="hero"></span><input type="file" accept="image/*" data-up="hero" hidden></label></div><p class="pe-hint" data-t="uphint"></p></div>
      <div class="pe-pane" data-pane="2"><div class="pe-props"></div></div>
    </div>
    <div class="pe-stage"><div class="pe-tools"></div><div class="pe-paper"><canvas width="${PW * 2}" height="${PH * 2}"></canvas><div class="pe-sel"><i></i><i></i><i></i><i></i></div></div>
      <div class="pe-bar"><span class="pe-ok"></span><button class="pe-exp" type="button"></button></div><span class="pe-demo" aria-live="polite"></span></div>
    <div class="pe-cursor" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 3l14 8-6 1.5L10 19z" fill="#111" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg></div>`;
  const $q = s => root.querySelector(s), cv = $q('canvas'), cx = cv.getContext('2d'), paper = $q('.pe-paper'), sel = $q('.pe-sel'), cur = $q('.pe-cursor');
  let pane = 0;
  const TX = () => ({tpl:T('Vorlage', 'Template'), col:T('Farben', 'Colours'), font:T('Schrift', 'Typeface'), fmt:T('Format', 'Format'), add:T('Einfügen', 'Insert'), brand:T('Marke', 'Brand'), logo:T('Logo hochladen', 'Upload logo'), hero:T('Hero-Bild hochladen', 'Upload hero image'), lang:T('Sprache des Posters', 'Poster language'), uphint:T('PNG oder JPG. Das Hero-Bild füllt die obere Fläche, dein Logo ersetzt das Symbol.', 'PNG or JPG. The hero image fills the top area, your logo replaces the symbol.')});
  const tabs = () => { const n = [T('Design', 'Design'), T('Elemente', 'Elements'), T('Auswahl', 'Selection')]; $q('.pe-tabs').innerHTML = n.map((x, i) => `<button type="button" role="tab" aria-selected="${pane === i}" data-tab="${i}" class="${pane === i ? 'on' : ''}">${x}</button>`).join('');
    root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => setPane(+b.dataset.tab)); root.querySelectorAll('.pe-pane').forEach(p => p.classList.toggle('on', +p.dataset.pane === pane)); };
  const setPane = i => { pane = i; tabs(); };
  const labels = () => { const L2 = TX(); root.querySelectorAll('[data-t]').forEach(e => e.textContent = L2[e.dataset.t]); $q('.pe-exp').textContent = T('Druckfertig exportieren', 'Export print-ready'); };
  const thumbs = () => { $q('.pe-tpls').innerHTML = PTPL().map((n, i) => `<button type="button" data-tpl="${i}" class="${m.tpl === i ? 'on' : ''}"><canvas width="120" height="170"></canvas><span>${n}</span></button>`).join('');
    root.querySelectorAll('[data-tpl]').forEach((b, i) => { drawPoster(b.querySelector('canvas').getContext('2d'), {...m, tpl:i, els:posterTemplate(i, cfg, m.lang)}, cfg, {scale:120 / PW}); b.onclick = () => applyTpl(i); }); };
  const applyTpl = i => { const keep = {}; m.els.forEach(e => { if (e.type === 'text' && e.role && !e.auto) keep[e.role] = e.text; if (e.type === 'hero' && e.img) keep.hero = e.img; if (e.type === 'logo' && e.img) keep.logo = e.img; });
    m.tpl = i; m.els = posterTemplate(i, cfg, m.lang); m.els.forEach(e => { if (e.type === 'text' && keep[e.role]) { e.text = keep[e.role]; e.auto = false; } if (e.type === 'hero' && keep.hero) e.img = keep.hero; if (e.type === 'logo' && keep.logo) e.img = keep.logo; });
    if (i === 1 && m.col === 0) m.col = 1; m.sel = null; if (m.lang2) addBi(m.lang2); commit(); all(); };
  /* poster language: default texts follow, edited texts stay; the optional second language adds one line under the subline */
  const setLangP = l => { m.lang = plang(l); m.els.forEach(e => { if (e.type === 'text' && e.auto && e.role !== 'bi') { const t = roleText(e.role, m.lang); if (t) e.text = t; } });
    if (m.lang2 === m.lang) setLang2(null, true); else if (m.lang2) addBi(m.lang2); commit(); all(); };
  const addBi = l2 => { const old = m.els.find(e => e.role === 'bi'), ref = m.els.find(e => e.role === 'sub') || m.els.find(e => e.role === 'head');
    if (old && !old.auto) return; const t = roleText('bi', m.lang, l2);
    if (old) { old.text = t; return; }
    m.els.push(el('text', {role:'bi', auto:true, text:t, x:ref ? ref.x : .5, y:Math.min(.97, (ref ? ref.y : .3) + .055), w:ref ? ref.w : .86, size:16, align:ref ? ref.align : 'center', alpha:.6})); };
  const setLang2 = (l2, quiet) => { m.lang2 = l2 && l2 !== m.lang ? l2 : null; if (m.lang2) addBi(m.lang2); else m.els = m.els.filter(e => e.role !== 'bi'); if (!quiet) { commit(); all(); } };
  const chips = () => {
    const cc = m.cc || {...colOf(m, cfg)};
    $q('.pe-cols').innerHTML = PCOL(cfg).map((c, i) => `<button type="button" data-col="${i}" class="${m.col === i ? 'on' : ''}" style="background:linear-gradient(135deg,${c.bg} 55%,${c.ac} 55%)" aria-label="${c.bg}"></button>`).join('')
      + `<button type="button" data-col="-1" class="pe-own ${m.col === -1 ? 'on' : ''}" style="background:conic-gradient(#EE3B1F,#E8B84A,#2F9E73,#2340D6,#8B5CF6,#EE3B1F)" title="${T('Eigene Farben', 'Own colours')}" aria-label="${T('Eigene Farben', 'Own colours')}"></button>`;
    root.querySelectorAll('[data-col]').forEach(b => b.onclick = () => { const v = +b.dataset.col; if (v === -1 && !m.cc) m.cc = {...colOf(m, cfg)}; m.col = v; commit(); all(); });
    $q('.pe-cc').innerHTML = m.col !== -1 ? '' : [['bg', T('Hintergrund', 'Background')], ['fg', T('Text', 'Text')], ['ac', T('Akzent', 'Accent')]].map(([k, n]) =>
      `<label class="pe-ccr"><span class="pe-ccs" style="background:${cc[k]}"><input type="color" data-cc="${k}" value="${cc[k].toLowerCase()}"></span><span>${n}</span><input class="pe-in pe-hexin" data-ccx="${k}" value="${cc[k].toUpperCase()}" maxlength="7" spellcheck="false"></label>`).join('')
      + (m.col === -1 ? `<p class="pe-hint pe-cchint"></p>` : '');
    const ccWarn = () => { const h = $q('.pe-cchint'); if (!h || !m.cc) return; const rl = x => { const n = parseInt(x.slice(1), 16), f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(n >> 16 & 255) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255); };
      const r = (a, b2) => { const x = rl(a), y = rl(b2); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
      h.textContent = r(m.cc.fg, m.cc.bg) < 4.5 ? T('Der Text ist auf diesem Hintergrund schwer lesbar.', 'The text is hard to read on this background.') : r(m.cc.ac, m.cc.bg) < 1.8 ? T('Der Akzent hebt sich kaum vom Hintergrund ab.', 'The accent barely stands out from the background.') : ''; h.classList.toggle('bad', !!h.textContent); };
    let ccPushed = false;
    root.querySelectorAll('[data-cc]').forEach(inp => { inp.oninput = () => { m.cc = {...(m.cc || cc), [inp.dataset.cc]: inp.value.toUpperCase()}; inp.parentNode.style.background = inp.value; const hx = root.querySelector(`[data-ccx="${inp.dataset.cc}"]`); if (hx) hx.value = inp.value.toUpperCase(); draw(); ccWarn(); ccPushed = true; };
      inp.onchange = () => { if (ccPushed) { ccPushed = false; commit(); thumbs(); } }; });
    root.querySelectorAll('[data-ccx]').forEach(inp => { inp.onchange = () => { let v = inp.value.trim().toUpperCase(); if (v[0] !== '#') v = '#' + v; if (!HEXP.test(v)) { inp.value = (m.cc || cc)[inp.dataset.ccx]; return; } m.cc = {...(m.cc || cc), [inp.dataset.ccx]: v}; commit(); all(); }; });
    ccWarn();
    $q('.pe-langs').innerHTML = `<select class="pe-in pe-sel1" aria-label="${T('Sprache des Posters', 'Poster language')}">${PLANGS.map(l => `<option value="${l}" ${m.lang === l ? 'selected' : ''}>${PLN[l]}</option>`).join('')}</select>
      <select class="pe-in pe-sel2" aria-label="${T('Zweite Sprache', 'Second language')}"><option value="">${T('Keine zweite Sprache', 'No second language')}</option>${PLANGS.filter(l => l !== m.lang).map(l => `<option value="${l}" ${m.lang2 === l ? 'selected' : ''}>+ ${PLN[l]}</option>`).join('')}</select>`;
    $q('.pe-sel1').onchange = e => setLangP(e.target.value); $q('.pe-sel2').onchange = e => setLang2(e.target.value || null);
    $q('.pe-fonts').innerHTML = PFONT().map((f, i) => `<button type="button" data-font="${i}" class="${m.font === i ? 'on' : ''}" style="font-family:${f[1].replace(/"/g, "'")};font-weight:${i === 1 ? 400 : 600}">${i === 2 ? T('Klar', 'Plain') : f[0]}</button>`).join('');
    root.querySelectorAll('[data-font]').forEach(b => b.onclick = () => { m.font = +b.dataset.font; commit(); all(); });
    $q('.pe-fmt').innerHTML = PFMT.map((f, i) => `<button type="button" data-fmt="${i}" class="${m.fmt === i ? 'on' : ''}">${fmtName(i)}</button>`).join('');
    root.querySelectorAll('[data-fmt]').forEach(b => b.onclick = () => { m.fmt = +b.dataset.fmt; commit(); all(); });
    const adds = [['text', T('Text', 'Text')], ['circle', T('Kreis', 'Circle')], ['rect', T('Fläche', 'Block')], ...PSTICK().map(([k, n]) => ['st-' + k, n])];
    $q('.pe-add').innerHTML = adds.map(([k, n]) => `<button type="button" data-add="${k}">${n}</button>`).join('');
    root.querySelectorAll('[data-add]').forEach(b => b.onclick = () => add(b.dataset.add)); };
  const add = k => { let e; if (k === 'text') e = el('text', {role:'free', text:T('Dein Text', 'Your text'), x:.5, y:.45, w:.7, size:34, align:'center', color:'ac'});
    else if (k === 'circle' || k === 'rect') e = el('shape', {kind:k, x:.78, y:.42, w:.22, alpha:.9});
    else e = el('sticker', {kind:k.slice(3), x:.8, y:.44, w:.22, rot:-.18});
    m.els.push(e); m.sel = e.id; commit(); all(); setPane(2); return e; };
  const selected = () => m.els.find(e => e.id === m.sel);
  const props = () => { const e = selected(), P = $q('.pe-props');
    if (!e) { P.innerHTML = `<p class="pe-hint">${T('Klick ein Element auf dem Poster an, um es zu bearbeiten. Ziehen verschiebt, Ecken skalieren.', 'Click an element on the poster to edit it. Drag to move, corners to resize.')}</p>`; return; }
    const name = {text:T('Text', 'Text'), qr:'QR-Code', logo:'Logo', hero:'Hero', reward:T('Belohnung', 'Reward'), shape:T('Form', 'Shape'), sticker:'Sticker'}[e.type];
    P.innerHTML = `<div class="pe-lbl">${name}</div>` + (e.type === 'text' ? `<textarea class="pe-in" rows="2" data-p="text" maxlength="60">${esc(e.text)}</textarea>
      <div class="pe-row"><span>${T('Größe', 'Size')}</span><input type="range" min="10" max="96" value="${Math.round(e.size)}" data-p="size"></div>
      <div class="pe-seg"><button type="button" data-al="left" class="${e.align === 'left' ? 'on' : ''}">${T('Links', 'Left')}</button><button type="button" data-al="center" class="${e.align === 'center' ? 'on' : ''}">${T('Mitte', 'Center')}</button></div>
      <div class="pe-seg pe-seg3"><button type="button" data-cl="fg" class="${!e.color || e.color === 'fg' ? 'on' : ''}">${T('Textfarbe', 'Text colour')}</button><button type="button" data-cl="ac" class="${e.color === 'ac' ? 'on' : ''}">${T('Akzent', 'Accent')}</button>
        <label class="pe-own2 ${HEXP.test(e.color || '') ? 'on' : ''}" title="${T('Eigene Farbe', 'Own colour')}"><span style="background:${HEXP.test(e.color || '') ? e.color : colOf(m, cfg).fg}"></span>${T('Eigene', 'Own')}<input type="color" data-ec value="${(HEXP.test(e.color || '') ? e.color : colOf(m, cfg).fg).toLowerCase()}"></label></div>` : '')
      + ((e.type === 'shape' && e.kind !== 'glow') || (e.type === 'sticker' && e.kind !== 'stamp' && e.kind !== 'star') ? `<div class="pe-seg pe-seg3"><button type="button" data-cl="ac" class="${!HEXP.test(e.color || '') ? 'on' : ''}">${T('Akzent', 'Accent')}</button>
        <label class="pe-own2 ${HEXP.test(e.color || '') ? 'on' : ''}"><span style="background:${HEXP.test(e.color || '') ? e.color : colOf(m, cfg).ac}"></span>${T('Eigene', 'Own')}<input type="color" data-ec value="${(HEXP.test(e.color || '') ? e.color : colOf(m, cfg).ac).toLowerCase()}"></label></div>` : '')
      + (e.type === 'qr' ? `<p class="pe-hint">${T('Der QR-Code bleibt immer schwarz auf weiß. Unter 3 cm warnt der Scan-Check.', 'The QR code always stays black on white. Below 3 cm the scan check warns you.')}</p>` : '')
      + (e.type === 'hero' || e.type === 'logo' ? `<label class="pe-btn"><span>${e.type === 'hero' ? T('Bild ersetzen', 'Replace image') : T('Logo ersetzen', 'Replace logo')}</span><input type="file" accept="image/*" data-up="${e.type}" hidden></label>` : '')
      + `<div class="pe-lbl">${T('Ebene & Ausrichtung', 'Layer & alignment')}</div><div class="pe-grid3"><button type="button" data-do="center">${T('Zentrieren', 'Center')}</button><button type="button" data-do="up">${T('Nach vorn', 'Forward')}</button><button type="button" data-do="down">${T('Nach hinten', 'Backward')}</button><button type="button" data-do="dup">${T('Duplizieren', 'Duplicate')}</button><button type="button" data-do="del" class="danger">${T('Löschen', 'Delete')}</button></div>`;
    const ta = P.querySelector('[data-p="text"]'); if (ta) { ta.oninput = () => { e.text = ta.value; e.auto = false; draw(); }; ta.onchange = commit; }
    P.querySelectorAll('[data-ec]').forEach(inp => { inp.oninput = () => { e.color = inp.value.toUpperCase(); draw(); }; inp.onchange = () => { commit(); props(); }; });
    const rg = P.querySelector('[data-p="size"]'); if (rg) { rg.oninput = () => { e.size = +rg.value; draw(); }; rg.onchange = commit; }
    P.querySelectorAll('[data-al]').forEach(b => b.onclick = () => { e.align = b.dataset.al; commit(); all(); });
    P.querySelectorAll('[data-cl]').forEach(b => b.onclick = () => { e.color = b.dataset.cl; commit(); all(); });
    P.querySelectorAll('[data-do]').forEach(b => b.onclick = () => act(b.dataset.do)); bindUploads(P); };
  const act = d => { const e = selected(); if (!e) return; const i = m.els.indexOf(e);
    if (d === 'center') e.x = .5; if (d === 'up' && i < m.els.length - 1) { m.els.splice(i, 1); m.els.splice(i + 1, 0, e); } if (d === 'down' && i > 0) { m.els.splice(i, 1); m.els.splice(i - 1, 0, e); }
    if (d === 'dup') { const c2 = {...JSON.parse(JSON.stringify(e)), id:peId++, x:Math.min(.9, e.x + .05), y:Math.min(.95, e.y + .04)}; m.els.push(c2); m.sel = c2.id; }
    if (d === 'del' && !['qr'].includes(e.type)) { m.els.splice(i, 1); m.sel = null; }
    commit(); all(); };
  const bindUploads = scope => scope.querySelectorAll('[data-up]').forEach(inp => inp.onchange = () => { const f = inp.files[0]; if (!f) return; if (!/^image\//.test(f.type) || f.size > 25e6) { if (opts.onError) opts.onError('image'); return; }
    const rd = new FileReader(); rd.onload = () => { const im = new Image(); im.onerror = () => opts.onError && opts.onError('image'); im.onload = async () => { let key = 'img' + peId++; peImgs[key] = im;
      if (opts.upload) { try { const url = await opts.upload(im, inp.dataset.up); if (url) { key = url; peImgs[url] = im; } } catch(e) { console.error(e); if (opts.onError) opts.onError('upload'); } }
      let e = m.els.find(x => x.type === inp.dataset.up); if (!e && inp.dataset.up === 'hero') { applyTpl(2); e = m.els.find(x => x.type === 'hero'); }   // a photo switches to the photo layout, texts stay
      if (e) { e.img = key; m.sel = e.id; } commit(); all(); setPane(2); }; im.src = rd.result; }; rd.readAsDataURL(f); });
  const tools = () => { const sv = d => `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
    const T2 = [['undo', sv('M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3'), T('Rückgängig', 'Undo'), hist.length < 2], ['redo', sv('M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3'), T('Wiederholen', 'Redo'), !fut.length], ['center', sv('M12 3v18M7 8l-4 4 4 4M17 8l4 4-4 4'), T('Zentrieren', 'Center'), !m.sel], ['up', sv('M12 19V5M6 11l6-6 6 6'), T('Nach vorn', 'Forward'), !m.sel], ['down', sv('M12 5v14M6 13l6 6 6-6'), T('Nach hinten', 'Backward'), !m.sel], ['del', sv('M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13'), T('Löschen', 'Delete'), !m.sel]];
    $q('.pe-tools').innerHTML = T2.map(([k, ic, t, dis]) => `<button type="button" data-tool="${k}" title="${t}" aria-label="${t}" ${dis ? 'disabled' : ''}>${ic}</button>`).join('');
    root.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => tool(b.dataset.tool)); };
  const tool = k => { if (k === 'undo' && hist.length > 1) { fut.push(hist.pop()); restore(hist[hist.length - 1]); } else if (k === 'redo' && fut.length) { const j = fut.pop(); hist.push(j); restore(j); } else act(k); };
  const status = () => { const q = m.els.find(e => e.type === 'qr'), cm = q ? q.w * PFMT[m.fmt][1] : 0, ok = cm >= 3, e = $q('.pe-ok'); e.className = 'pe-ok' + (ok ? '' : ' bad');
    e.innerHTML = ok ? `<i>✓</i>${TF('QR {0} cm · scannbar aus ca. {1} cm', 'QR {2} cm · scans from about {1} cm', [cm.toFixed(1).replace('.', ','), Math.round(cm * 10), cm.toFixed(1)])}` : `<i>!</i>${T('QR zu klein zum Scannen', 'QR too small to scan')}`; };
  const place = () => { const e = selected(), b = e && bb[e.id]; if (!b) { sel.style.display = 'none'; return; } const k = paper.getBoundingClientRect().width / PW;
    sel.style.display = 'block'; sel.style.left = b[0] * k - 4 + 'px'; sel.style.top = b[1] * k - 4 + 'px'; sel.style.width = (b[2] - b[0]) * k + 8 + 'px'; sel.style.height = (b[3] - b[1]) * k + 8 + 'px'; };
  const draw = () => { cx.setTransform(1, 0, 0, 1, 0, 0); bb = drawPoster(cx, m, cfg, {scale:2, guides}); place(); status(); };
  const all = () => { chips(); thumbs(); props(); tools(); draw(); root.querySelectorAll('[data-tpl]').forEach((b, i) => b.classList.toggle('on', m.tpl === i)); };
  /* pointer: select, drag, resize, snap */
  const toPoster = ev => { const r = paper.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * PW, (ev.clientY - r.top) / r.height * PH]; };
  const hit = (x, y) => { for (let i = m.els.length - 1; i >= 0; i--) { const e = m.els[i], b = bb[e.id]; if (b && x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3] && !(e.type === 'shape' && e.kind === 'glow')) return e; } return null; };
  let drag = null;
  const down = ev => { userTouch(); const [x, y] = toPoster(ev), corner = ev.target.tagName === 'I', e = corner ? selected() : hit(x, y);
    m.sel = e ? e.id : null; props(); tools(); draw(); if (e) setPane(2); if (!e) return;
    drag = {e, corner, x, y, ox:e.x, oy:e.y, ow:e.w, oh:e.h, os:e.size, moved:false}; (ev.target.setPointerCapture ? ev.target : paper).setPointerCapture?.(ev.pointerId); ev.preventDefault(); };
  const move = ev => { if (!drag) return; const [x, y] = toPoster(ev), d = drag, e = d.e; d.moved = true;
    if (d.corner) { const b = bb[e.id], ccx = (b[0] + b[2]) / 2, f = clamp(Math.hypot(x - ccx, y - (b[1] + b[3]) / 2) / Math.max(20, Math.hypot(d.x - ccx, d.y - (b[1] + b[3]) / 2)), .3, 3);
      e.w = clamp(d.ow * f, .08, 1.4); if (e.h) e.h = clamp(d.oh * f, .06, 1); if (e.type === 'text') e.size = clamp(d.os * f, 10, 120); }
    else { let nx = d.ox + (x - d.x) / PW, ny = d.oy + (y - d.y) / PH; guides = {v:Math.abs(nx - .5) < .012}; if (guides.v) nx = .5;
      const other = m.els.find(o => o !== e && o.type !== 'shape' && Math.abs(o.y - ny) < .008); if (other) { ny = other.y; guides.h = ny; }
      e.x = clamp(nx, 0, 1); e.y = clamp(ny, .02, .98); }
    draw(); };
  const up = () => { if (!drag) return; const moved = drag.moved; drag = null; guides = null; draw(); if (moved) { commit(); thumbs(); props(); } };
  paper.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  root.addEventListener('keydown', ev => { const tag = ev.target.tagName; if (tag === 'INPUT' || tag === 'TEXTAREA') return; const e = selected();
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'z') { ev.preventDefault(); tool(ev.shiftKey ? 'redo' : 'undo'); return; }
    if (!e) return; const st = ev.shiftKey ? .02 : .005;
    if (ev.key === 'Delete' || ev.key === 'Backspace') { ev.preventDefault(); act('del'); }
    else if (ev.key.startsWith('Arrow')) { ev.preventDefault(); if (ev.key === 'ArrowLeft') e.x -= st; if (ev.key === 'ArrowRight') e.x += st; if (ev.key === 'ArrowUp') e.y -= st; if (ev.key === 'ArrowDown') e.y += st; draw(); clearTimeout(root._kt); root._kt = setTimeout(commit, 400); } });
  $q('.pe-exp').onclick = () => { userTouch(); const b = $q('.pe-exp'); b.classList.add('flash'); setTimeout(() => b.classList.remove('flash'), 900);
    const e = $q('.pe-ok'); e.className = 'pe-ok'; e.innerHTML = `<i>✓</i>${TF('Druckfertig: {0}, 3 mm Beschnitt. In der Vorschau ist der Download deaktiviert.', 'Print-ready: {0}, 3 mm bleed. Downloads are off in this preview.', [fmtName(m.fmt)])}`; setTimeout(status, 4200); if (opts.onExport) opts.onExport(m); };
  new ResizeObserver(place).observe(paper);

  /* self-playing demo: pauses when a person edits, resumes on their version after a few quiet seconds */
  const demo = !!opts.demo && !reduce; let playing = false, timer = 0, idle = 0, inView = false, step = 0, touched = false;
  const pill = $q('.pe-demo');
  const setPill = mode => { pill.className = 'pe-demo ' + mode; pill.innerHTML = mode === 'play' ? `<i></i>${T('Auto-Demo', 'Auto demo')}` : mode === 'wait' ? `<i></i>${T('Du gestaltest. Demo macht gleich weiter.', 'You’re designing. Demo resumes shortly.')}` : ''; };
  function userTouch(){ if (!demo) return; touched = true; pause(); clearTimeout(idle); setPill('wait'); idle = setTimeout(() => { if (inView) play(); }, 7000); }
  function pause(){ playing = false; clearTimeout(timer); cur.classList.remove('on'); }
  root.addEventListener('pointerdown', ev => { if (ev.isTrusted && !ev.target.closest('.pe-paper')) userTouch(); }, true);
  root.addEventListener('input', ev => { if (ev.isTrusted) userTouch(); }, true);
  root.addEventListener('keydown', ev => { if (ev.isTrusted) userTouch(); }, true);
  const target = s => typeof s === 'string' ? $q(s) : s;
  const moveTo = (s, cb) => { const t = target(s); if (!t || !playing) return; const r = t.getBoundingClientRect(), R = root.getBoundingClientRect();
    if (r.width === 0) { cb && cb(); return; } cur.style.transition = ''; cur.style.transform = `translate(${r.left - R.left + r.width * .5}px, ${r.top - R.top + r.height * .55}px)`;
    timer = setTimeout(() => { if (!playing) return; cur.classList.add('tap'); setTimeout(() => cur.classList.remove('tap'), 220); cb && cb(); }, 820); };
  const toEl = (e, cb) => { const b = bb[e.id], r = paper.getBoundingClientRect(), R = root.getBoundingClientRect(), k = r.width / PW; cur.style.transition = ''; cur.style.transform = `translate(${r.left - R.left + (b[0] + b[2]) / 2 * k}px, ${r.top - R.top + (b[1] + b[3]) / 2 * k}px)`;
    timer = setTimeout(() => { if (!playing) return; m.sel = e.id; props(); tools(); draw(); cb && cb(); }, 820); };
  const glide = (e, to, done) => { const fr = {x:e.x, y:e.y, w:e.w}, t0 = performance.now(), D = 1000; const f = now => { if (!playing) return; const p = ease((now - t0) / D); e.x = fr.x + (to.x - fr.x) * p; e.y = fr.y + (to.y - fr.y) * p; if (to.w) e.w = fr.w + (to.w - fr.w) * p;
    guides = {v:Math.abs(e.x - .5) < .012}; draw(); const b = bb[e.id], r = paper.getBoundingClientRect(), R = root.getBoundingClientRect(), k = r.width / PW; cur.style.transition = 'none'; cur.style.transform = `translate(${r.left - R.left + (b[0] + b[2]) / 2 * k}px, ${r.top - R.top + (b[1] + b[3]) / 2 * k}px)`;
    if (p < 1) requestAnimationFrame(f); else { guides = null; commit(); draw(); thumbs(); done(); } }; requestAnimationFrame(f); };
  const typeInto = (e, text, done) => { setPane(2); const ta = () => $q('.pe-props [data-p="text"]'); let i = 0; const t = () => { if (!playing) return; e.text = text.slice(0, ++i); if (ta()) ta().value = e.text; draw(); if (i < text.length) timer = setTimeout(t, 50); else { commit(); thumbs(); done(); } }; t(); };
  const STEPS = [
    d => { setPane(0); moveTo('[data-tpl="2"]', () => { applyTpl(2); timer = setTimeout(d, 650); }); },
    d => { const h = m.els.find(e => e.role === 'head'); if (!h) return d(); toEl(h, () => typeInto(h, T('Jeder 10. Besuch geht auf uns.', 'Every 10th visit is on us.'), () => { timer = setTimeout(d, 400); })); },
    d => { setPane(0); moveTo('[data-font="1"]', () => { m.font = 1; commit(); all(); timer = setTimeout(d, 600); }); },
    d => { const q = m.els.find(e => e.type === 'qr'); toEl(q, () => glide(q, {x:.5, y:q.y - .012, w:q.w * 1.06}, () => { timer = setTimeout(d, 300); })); },
    d => { const ex = m.els.find(e => e.type === 'sticker' && e.kind === 'free'); if (ex) return toEl(ex, () => glide(ex, {x:.82, y:.5}, () => { timer = setTimeout(d, 400); }));
      setPane(1); moveTo('[data-add="st-free"]', () => { const e = add('st-free'); e.x = .83; e.y = .52; draw(); timer = setTimeout(d, 700); }); },
    d => { setPane(0); moveTo(`[data-col="${(m.col + 1) % 6}"]`, () => { m.col = (m.col + 1) % 6; commit(); all(); timer = setTimeout(d, 650); }); },
    d => { moveTo('[data-fmt="3"]', () => { m.fmt = 3; commit(); all(); timer = setTimeout(d, 600); }); },
    d => { moveTo('.pe-exp', () => { const b = $q('.pe-exp'); b.classList.add('flash'); setTimeout(() => b.classList.remove('flash'), 900); timer = setTimeout(d, 1500); }); },
    d => { if (!touched) { m = posterModel(cfg); m.sel = null; commit(); all(); } else { m.sel = null; all(); } setPane(0); timer = setTimeout(d, 900); }];
  function play(){ if (!demo || playing) return; playing = true; setPill('play'); cur.classList.add('on'); const next = () => { if (!playing) return; const s = STEPS[step % STEPS.length]; step++; s(next); }; next(); }
  if (demo) new IntersectionObserver(es => es.forEach(e => { inView = e.isIntersecting; if (inView && !playing && !pill.classList.contains('wait')) timer = setTimeout(play, 500); else if (!inView) pause(); }), {threshold:.3}).observe(root);

  const refresh = () => { cfg = getCfg(); labels(); tabs(); all(); };
  if (peWaits.length > 12) peWaits.splice(0, peWaits.length - 12); peWaits.push(() => { if (root.isConnected) { draw(); thumbs(); } });
  bindUploads($q('.pe-pane[data-pane="1"]'));   // logo and hero buttons in the Elements tab
  hist = [snap()]; refresh();
  onLang.push(() => { labels(); tabs(); all(); if (playing) setPill('play'); });
  return {refresh, model:() => m};
}
