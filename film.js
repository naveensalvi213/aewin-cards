/* Aewin Automates product film: a ~30 s story drawn live from the real UI (Wallet card, station, notifications, reward).
   No video file: sharp at any size, bilingual, and personal (shop name + industry come from getCfg()).
   Needs renderer.js, scene.js and reward.js. mountFilm(root, getCfg) -> {destroy, restart} */
function mountFilm(root, getCfg, opts = {}){
  if (!document.getElementById('fm-css')) { const st = document.createElement('style'); st.id = 'fm-css'; st.textContent = `
.fm{position:relative;width:100%;height:100%;min-height:300px;color:#F3F1EC}
.fm-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.fm-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:10px;z-index:2}
.fm-seg{flex:1;display:flex;gap:5px}
.fm-seg button{flex:1;height:14px;padding:0;border:0;background:none;cursor:pointer;display:flex;align-items:center}
.fm-seg button i{display:block;width:100%;height:3px;border-radius:2px;background:rgba(255,255,255,.18);overflow:hidden}
.fm-seg button i b{display:block;height:100%;width:0;background:#F3F1EC;border-radius:2px}
.fm-pp{width:30px;height:30px;flex:none;display:grid;place-items:center;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:#F3F1EC;cursor:pointer}
.fm-pp svg{width:12px;height:12px}
.fm-cap{position:absolute;left:0;right:0;bottom:0;z-index:2;pointer-events:none}
.fm-cap .n{display:block;font:500 11px/1 var(--f-m,monospace);letter-spacing:.12em;color:rgba(243,241,236,.5);margin-bottom:12px}
.fm-cap h3{margin:0;max-width:17ch;font:500 clamp(1.6rem,2.7vw,2.6rem)/1.04 var(--f-d,sans-serif);letter-spacing:-.04em;transition:opacity .35s,transform .5s cubic-bezier(.2,.9,.2,1)}
.fm-cap h3 em{font-family:var(--f-s,serif);font-style:italic;font-weight:400;letter-spacing:-.02em}
.fm-cap h3.out{opacity:0;transform:translateY(10px)}
@media (max-width:900px){.fm-cap h3{font-size:1.35rem;max-width:22ch}.fm-cap .n{margin-bottom:8px}}`; document.head.appendChild(st); }
  const t = (de, en) => T(de, en);
  root.innerHTML = `<div class="fm"><canvas class="fm-cv" aria-hidden="true"></canvas><div class="fm-top"><div class="fm-seg"></div><button class="fm-pp" type="button"></button></div><div class="fm-cap"><span class="n"></span><h3></h3></div></div>`;
  const cv = root.querySelector('.fm-cv'), ctx = cv.getContext('2d'), segEl = root.querySelector('.fm-seg'), pp = root.querySelector('.fm-pp'), capN = root.querySelector('.fm-cap .n'), capH = root.querySelector('.fm-cap h3');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SC = [
    {d:3800, c:() => t('Papierkarten gehen <em>verloren</em>.', 'Paper cards get <em>lost</em>.')},
    {d:5600, c:() => t('Einmal scannen. Die Karte liegt <em>im Wallet</em>.', 'Scan once. The card lives <em>in the Wallet</em>.')},
    {d:6000, c:() => t('Jeder Besuch ein Stempel. <em>In einer Sekunde.</em>', 'Every visit, one stamp. <em>In one second.</em>')},
    {d:5600, c:() => t('Bleibt jemand weg, holt Aewin Automates ihn <em>zurück</em>.', 'Someone stays away? Aewin Automates brings them <em>back</em>.')},
    {d:6000, c:() => t('Der letzte Stempel fühlt sich an wie ein <em>Gewinn</em>.', 'The last stamp feels like <em>a win</em>.')},
    {d:4400, c:() => { const s = getCfg().shop; return TF('{0}. <em>Bereit in 5 Minuten.</em>', '{0}. <em>Ready in 5 minutes.</em>', [esc2(s)]); }}];
  const esc2 = s => String(s || '').replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  const segs = SC.map((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `${i + 1}`); b.innerHTML = '<i><b></b></i>'; b.onclick = () => jump(i); segEl.appendChild(b); return b.querySelector('b'); });
  const ICON_P = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>', ICON_PL = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>';
  let si = 0, el = 0, last = 0, playing = !reduce, vis = true, raf = 0, capFor = -1, capLang = '';
  const setPP = () => { pp.innerHTML = playing ? ICON_P : ICON_PL; pp.setAttribute('aria-label', playing ? t('Pause', 'Pause') : t('Abspielen', 'Play')); };
  pp.onclick = () => { playing = !playing; setPP(); }; setPP();
  function jump(i){ si = i; el = 0; capFor = -1; segs.forEach((b, j) => b.style.width = j < i ? '100%' : '0%'); }

  /* offscreen layers */
  const PW = 600, PH = 1300, scr = document.createElement('canvas'); scr.width = PW; scr.height = PH; const sx = scr.getContext('2d');
  const cardC = document.createElement('canvas'); cardC.width = 750; cardC.height = 980; const cx2 = cardC.getContext('2d');
  const tabC = document.createElement('canvas'); tabC.width = 1194; tabC.height = 834; const tx = tabC.getContext('2d');
  let icon = new Image(), iconKey = '';
  const conf = Array.from({length:90}, (_, i) => { const r = rng(700 + i); return {x:r(), vx:(r() - .5) * .45, vy:.35 + r() * .5, s:5 + r() * 9, rot:r() * 6, vr:(r() - .5) * 9, c:['#F2D27A','#E9C46A','#F3F1EC','#EE3B1F','#C9971C'][i % 5], d:r() * .2}; });
  const E = v => ease(clamp(v, 0, 1));

  /* phone screens */
  const status = c => { c.fillStyle = '#fff'; c.textAlign = 'left'; c.font = `600 26px ${SANS}`; c.fillText('9:41', 54, 62); c.beginPath(); rrect(c, PW / 2 - 90, 24, 180, 52, 26); c.fillStyle = '#000'; c.fill(); c.fillStyle = '#fff'; c.beginPath(); rrect(c, PW - 96, 42, 44, 22, 6); c.fill(); };
  const note = (c, a, y0, title, body) => { if (a <= 0) return; const y = y0 - (1 - a) * 60; c.save(); c.globalAlpha = a; c.beginPath(); rrect(c, 22, y, PW - 44, 132, 30); c.fillStyle = 'rgba(245,245,247,.95)'; c.fill();
    if (icon.complete && icon.naturalWidth) { c.save(); c.beginPath(); rrect(c, 44, y + 24, 54, 54, 14); c.clip(); c.drawImage(icon, 44, y + 24, 54, 54); c.restore(); }
    c.fillStyle = '#111'; c.textAlign = 'left'; c.font = `600 23px ${SANS}`; c.fillText(title, 114, y + 46); c.fillStyle = 'rgba(0,0,0,.45)'; c.textAlign = 'right'; c.font = `500 19px ${SANS}`; c.fillText(t('jetzt', 'now'), PW - 48, y + 46);
    c.textAlign = 'left'; c.fillStyle = '#222'; c.font = `500 21px ${SANS}`; wrapText(c, body, 114, y + 78, PW - 172, 28); c.restore(); };
  function camera(c, k, cfg){
    let g = c.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, '#3a312a'); g.addColorStop(1, '#141210'); c.fillStyle = g; c.fillRect(0, 0, PW, PH);
    const a = E(k * 1.6), w = 300 + a * 70, h = w * 1.41, x = PW / 2 - w / 2 + (1 - a) * 30, y = 230 + (1 - a) * 30;
    c.save(); c.translate(x + w / 2, y + h / 2); c.rotate((1 - a) * -.08 + .02); c.translate(-w / 2, -h / 2);
    c.fillStyle = cfg.bg; c.beginPath(); rrect(c, 0, 0, w, h, 6); c.fill();
    c.fillStyle = cfg.fg; c.textAlign = 'center'; c.font = `600 ${w * .1}px ${DISP}`; c.fillText(t('Stempelkarte', 'Stamp card'), w / 2, h * .2);
    c.font = `500 ${w * .045}px ${SANS}`; c.globalAlpha = .7; c.fillText(cfg.shop, w / 2, h * .27); c.globalAlpha = 1;
    const qs = w * .52; c.fillStyle = '#fff'; c.beginPath(); rrect(c, w / 2 - qs / 2 - 10, h * .36 - 10, qs + 20, qs + 20, 10); c.fill(); drawQR(c, w / 2 - qs / 2, h * .36, qs, 31);
    if (k > .4) { const d = E((k - .4) * 5), q = qs + 20, L2 = 26, x0 = w / 2 - q / 2, y0 = h * .36 - 10; c.globalAlpha = d; c.strokeStyle = '#FFD60A'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath();
      [[x0, y0, 1, 1], [x0 + q, y0, -1, 1], [x0, y0 + q, 1, -1], [x0 + q, y0 + q, -1, -1]].forEach(([px, py, ax, ay]) => { c.moveTo(px + ax * L2, py); c.lineTo(px, py); c.lineTo(px, py + ay * L2); }); c.stroke(); c.globalAlpha = 1; }
    c.restore();
    if (k > .5 && k < .66) { c.beginPath(); rrect(c, PW / 2 - 190, 920, 380, 62, 31); c.fillStyle = '#FFD60A'; c.fill(); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = `600 23px ${SANS}`; c.fillText(t('Aewin Automates.com · Karte holen', 'Aewin Automates.com · Get the card'), PW / 2, 960); }
    /* Add-to-Wallet sheet */
    const sh = E((k - .62) * 4); if (sh > 0) { const top = PH - sh * 1010; c.fillStyle = `rgba(0,0,0,${.5 * sh})`; c.fillRect(0, 0, PW, PH);
      c.fillStyle = '#1c1c1e'; c.beginPath(); rrect(c, 0, top, PW, 1100, 40); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); rrect(c, PW / 2 - 36, top + 14, 72, 8, 4); c.fill();
      const cw = 420, ch = cw * 980 / 750; c.save(); c.beginPath(); rrect(c, PW / 2 - cw / 2, top + 70, cw, ch, 18); c.clip(); c.drawImage(cardC, PW / 2 - cw / 2, top + 70, cw, ch); c.restore();
      const press = k > .86, by = top + 70 + ch + 40; c.beginPath(); rrect(c, 60, by, PW - 120, 84, 18); c.fillStyle = press ? '#333' : '#000'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2; c.stroke();
      c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `600 26px ${SANS}`; c.fillText(t(' Zu Apple Wallet hinzufügen', ' Add to Apple Wallet'), PW / 2, by + 52);
      if (k > .9) { const d = E((k - .9) * 10); c.globalAlpha = d; c.beginPath(); c.arc(PW / 2, top + 70 + ch / 2, 70, 0, 7); c.fillStyle = 'rgba(52,199,89,.95)'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 12; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(PW / 2 - 30, top + 70 + ch / 2 + 2); c.lineTo(PW / 2 - 6, top + 70 + ch / 2 + 26); c.lineTo(PW / 2 + 34, top + 70 + ch / 2 - 22); c.stroke(); c.globalAlpha = 1; } }
    status(c); }
  function wallet(c, flip){
    c.fillStyle = '#000'; c.fillRect(0, 0, PW, PH); status(c); c.fillStyle = '#fff'; c.textAlign = 'left'; c.font = `700 44px ${SANS}`; c.fillText('Wallet', 40, 180);
    const cw = PW - 60, ch = cw * 980 / 750, sxk = flip == null ? 1 : Math.abs(Math.cos(flip * Math.PI)); c.save(); c.translate(PW / 2, 230 + ch / 2); c.scale(Math.max(.02, sxk), 1); c.beginPath(); rrect(c, -cw / 2, -ch / 2, cw, ch, 24); c.clip(); c.drawImage(cardC, -cw / 2, -ch / 2, cw, ch); c.restore(); }
  function lock(c){ let g = c.createLinearGradient(0, 0, PW, PH); g.addColorStop(0, '#3b2c25'); g.addColorStop(1, '#0d0d10'); c.fillStyle = g; c.fillRect(0, 0, PW, PH); status(c);
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `500 30px ${SANS}`; c.fillText(new Date().toLocaleDateString(t('de-AT', 'en-GB'), {weekday:'long', day:'numeric', month:'long'}), PW / 2, 200); c.font = `600 150px ${DISP}`; c.fillText('9:41', PW / 2, 350); }

  /* main canvas helpers */
  let W = 0, H = 0, S = 1, dpr = 1, RES = 176;
  const size = () => { const r = root.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); RES = H < 620 ? 112 : 176; S = Math.min(W / 640, (H - RES - 30) / 800); };
  const ro = new ResizeObserver(size); ro.observe(root); size();
  function phone(x, y, w, rot = 0, a = 1){ const h = w * PH / PW; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot);
    ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 60 * S; ctx.shadowOffsetY = 30 * S; ctx.fillStyle = '#0c0c0e'; ctx.beginPath(); rrect(ctx, -w / 2 - w * .035, -h / 2 - w * .035, w * 1.07, h + w * .07, w * .17); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.beginPath(); rrect(ctx, -w / 2, -h / 2, w, h, w * .14); ctx.clip(); ctx.drawImage(scr, -w / 2, -h / 2, w, h); ctx.restore(); }
  function chip(x, y, a, label, value, col){ if (a <= 0) return; const w = 210 * S, h = 80 * S; x = clamp(x, 10, W - w - 10); ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y + (1 - a) * 16 * S);
    ctx.fillStyle = 'rgba(28,28,31,.92)'; ctx.beginPath(); rrect(ctx, 0, 0, w, h, 18 * S); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = 'rgba(243,241,236,.55)'; ctx.textAlign = 'left'; ctx.font = `500 ${12 * S}px ${SANS}`; ctx.fillText(label.toUpperCase(), 18 * S, 30 * S);
    ctx.fillStyle = col || '#F3F1EC'; ctx.font = `600 ${28 * S}px ${DISP}`; ctx.fillText(value, 18 * S, 64 * S); ctx.restore(); }
  function paper(x, y, w, rot, a){ const h = w * .6; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 40 * S; ctx.shadowOffsetY = 20 * S;
    ctx.fillStyle = '#EFE6D3'; ctx.beginPath(); rrect(ctx, -w / 2, -h / 2, w, h, 10 * S); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#3B2E22'; ctx.textAlign = 'left'; ctx.font = `italic 400 ${w * .085}px "Instrument Serif", serif`; ctx.fillText(t('Treuekarte', 'Loyalty card'), -w / 2 + w * .07, -h / 2 + h * .22);
    for (let i = 0; i < 10; i++) { const cx = -w / 2 + w * (.12 + (i % 5) * .19), cy = -h / 2 + h * (i < 5 ? .48 : .76), r = w * .062; ctx.strokeStyle = 'rgba(59,46,34,.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
      if (i < 3) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(i * .7 - .3); ctx.strokeStyle = 'rgba(178,34,34,.75)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r * .8, 0, 7); ctx.stroke(); ctx.font = `600 ${r * .8}px ${SANS}`; ctx.fillStyle = 'rgba(178,34,34,.75)'; ctx.textAlign = 'center'; ctx.fillText('✓', 0, r * .3); ctx.restore(); } }
    ctx.restore(); }
  function confetti(k, x0, y0, w, h){ conf.forEach(p => { const tt = clamp(k - p.d, 0, 1); if (!tt) return; ctx.save(); ctx.translate(x0 + p.x * w + p.vx * tt * w * .3, y0 + tt * p.vy * h); ctx.rotate(p.rot + p.vr * tt); ctx.globalAlpha = 1 - clamp((tt - .7) / .3, 0, 1); ctx.fillStyle = p.c; ctx.fillRect(-p.s * S / 2, -p.s * S / 4, p.s * S, p.s * S / 2); ctx.restore(); }); }

  function draw(){
    const c0 = getCfg(), ink = (c0.stamp && c0.stamp.ink) || '#EE3B1F', cfg = {...c0, glow: c0.glow || (lum(ink) > .85 || lum(ink) < .08 ? '#EE3B1F' : ink)}, k = clamp(el / SC[si].d, 0, 1), cx = W / 2, cy = 34 + (H - RES - 34) / 2, pw = 250 * S;
    const ik = cfg.shop + cfg.glyph + cfg.bg; if (ik !== iconKey) { iconKey = ik; icon = new Image(); icon.src = iconURL(cfg); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const msg = (have) => have >= cfg.total ? TF('Deine Belohnung ist bereit: {0}.', 'Your reward is ready: {0}.', [cfg.reward]) : TF('Stempel {0}/{1} ✓ Noch {2} bis {3}.', 'Stamp {0}/{1} ✓ {2} more to {3}.', [have, cfg.total, cfg.total - have, cfg.reward]);
    if (si === 0) { const drop = E((k - .5) * 2.2); paper(cx, cy - 20 * S + drop * 260 * S, 420 * S, Math.sin(el / 900) * .04 - .06 + drop * .5, 1 - drop);
      ctx.save(); ctx.globalAlpha = .6 * (1 - drop); ctx.fillStyle = 'rgba(243,241,236,.6)'; ctx.textAlign = 'center'; ctx.font = `500 ${13 * S}px ${SANS}`; ctx.fillText(t('3 von 10 · irgendwo in einer Jackentasche', '3 of 10 · somewhere in a jacket pocket'), cx, cy + 180 * S); ctx.restore();
      if (k > .62) { paintApple(cx2, {...cfg, member:'Lena M.'}, 1, null); camera(sx, 0, cfg); phone(cx, cy + (1 - E((k - .62) * 2.8)) * 700 * S, pw, .04 * (1 - E((k - .62) * 2.8))); } }
    else if (si === 1) { paintApple(cx2, {...cfg, member:'Lena M.'}, 1, null); if (k < .97) camera(sx, k, cfg); else { wallet(sx); note(sx, 1, 96, cfg.shop, t('Willkommen! Dein erster Stempel ist drauf.', 'Welcome! Your first stamp is on.')); } phone(cx, cy, pw); }
    else if (si === 2) { const marks = [.16, .48, .8], n = marks.filter(m => k > m).length, have = 1 + n, cur = marks[n - 1], since = cur == null ? 1 : (k - cur) * SC[2].d / 380;
      const ok = cur != null && k - cur < .22, st = {phase: ok ? 'ok' : 'qr', k: ok ? (k - cur) / .22 * .9 : .5, have, member:'Lena M.', sec: 20 - Math.floor(Date.now() / 1000) % 20};
      paintStation(tx, 1194, 834, cfg, st); const tw = 390 * S, th = tw * 834 / 1194, tX = cx - 100 * S, tY = cy - 50 * S;
      ctx.save(); ctx.translate(tX, tY); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 50 * S; ctx.shadowOffsetY = 26 * S; ctx.fillStyle = '#141416'; ctx.beginPath(); rrect(ctx, -tw / 2 - 12 * S, -th / 2 - 12 * S, tw + 24 * S, th + 24 * S, 24 * S); ctx.fill(); ctx.shadowColor = 'transparent';
      ctx.beginPath(); rrect(ctx, -tw / 2, -th / 2, tw, th, 12 * S); ctx.clip(); ctx.drawImage(tabC, -tw / 2, -th / 2, tw, th); ctx.restore();
      const anim = since < 1 ? {i:have - 1, t:clamp(since, 0, 1)} : null; paintApple(cx2, {...cfg, member:'Lena M.'}, have, anim); wallet(sx); note(sx, ok ? E((k - cur) * 10) : 0, 96, cfg.shop, msg(have)); phone(cx + 150 * S, cy + 50 * S, pw * .8, .05);
      const days = [t('Tag 1', 'Day 1'), t('Tag 9', 'Day 9'), t('Tag 23', 'Day 23'), t('Tag 41', 'Day 41')][n]; ctx.save(); ctx.fillStyle = 'rgba(243,241,236,.55)'; ctx.font = `500 ${13 * S}px ${SANS}`; ctx.textAlign = 'left'; ctx.fillText(days.toUpperCase(), tX - tw / 2, tY - th / 2 - 26 * S); ctx.restore(); }
    else if (si === 3) { lock(sx); note(sx, E((k - .12) * 5), 430, cfg.shop, t('Lange nicht gesehen, Lena! Diese Woche gibt es doppelte Stempel.', 'Long time no see, Lena! Double stamps all this week.'));
      phone(cx, cy, pw);
      chip(cx - pw / 2 - 170 * S, cy - 190 * S, E((k - .3) * 4), t('Seit 6 Wochen weg', 'Away for 6 weeks'), 'Lena M.', '#F3F1EC');
      const eur = Math.round(1435 * E((k - .55) * 2.2)); chip(cx + pw / 2 - 50 * S, cy + 40 * S, E((k - .55) * 4), t('Zurückgeholt', 'Brought back'), `+ € ${eur.toLocaleString('de-AT')}`, '#58D68D');
      chip(cx - pw / 2 - 170 * S, cy + 170 * S, E((k - .72) * 5), t('Lena ist zurück', 'Lena is back'), t('+2 Stempel', '+2 stamps'), '#F3F1EC'); }
    else if (si === 4) { const R = {...RW_DEF, finish:'gold', effect:'stamps'}, fl = clamp((k - .32) / .18, 0, 1);
      if (fl < .5) paintApple(cx2, {...cfg, member:'Lena M.'}, k > .12 ? cfg.total : cfg.total - 1, k > .12 && k < .26 ? {i:cfg.total - 1, t:(k - .12) / .14} : null); else paintRewardCard(cx2, cfg, R, 'Lena M.', cfg.total);
      wallet(sx, fl > 0 && fl < 1 ? fl : null); note(sx, k > .16 && k < .3 ? 1 : 0, 96, cfg.shop, msg(cfg.total));
      if (k > .55) { const a = E((k - .55) * 4); sx.save(); sx.globalAlpha = a; sx.fillStyle = '#F2D27A'; sx.textAlign = 'center'; sx.font = `600 40px ${DISP}`; sx.fillText(t('Danke, Lena.', 'Thank you, Lena.'), PW / 2, 1080); sx.font = `500 26px ${SANS}`; sx.fillStyle = 'rgba(243,241,236,.8)'; sx.fillText(TF('{0} Besuche. Du bist Stammkunde.', '{0} visits. You are a regular.', [cfg.total]), PW / 2, 1128); sx.restore(); }
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 420 * S); g.addColorStop(0, `rgba(242,210,122,${.28 * E((k - .45) * 3)})`); g.addColorStop(1, 'rgba(242,210,122,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      phone(cx, cy, pw); if (k > .45) confetti((k - .45) * 1.6, 0, -20 * S, W, H); }
    else { const a = E(k * 3), s2 = .92 + a * .08; paintApple(cx2, {...cfg, member:'Lena M.'}, Math.round(cfg.total * .6), null); const cw = 300 * S * s2, ch = cw * 980 / 750;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(cx, cy); ctx.rotate(Math.sin(el / 1400) * .03 - .03); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 60 * S; ctx.shadowOffsetY = 30 * S; ctx.beginPath(); rrect(ctx, -cw / 2, -ch / 2, cw, ch, 22 * S); ctx.fillStyle = cfg.bg; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.clip(); ctx.drawImage(cardC, -cw / 2, -ch / 2, cw, ch); ctx.restore(); }
    /* caption */
    if (capFor !== si || capLang !== (typeof L !== 'undefined' ? L : '')) { capFor = si; capLang = typeof L !== 'undefined' ? L : ''; capH.classList.add('out'); const html = SC[si].c(), n = `${String(si + 1).padStart(2, '0')} / ${String(SC.length).padStart(2, '0')}`;
      setTimeout(() => { capH.innerHTML = html; capN.textContent = n; capH.classList.remove('out'); }, 200); }
    else if (si === SC.length - 1) { const html = SC[si].c(); if (capH.innerHTML !== html && !capH.classList.contains('out')) capH.innerHTML = html; }
  }
  function frame(now){ const dt = Math.min(64, now - (last || now)); last = now; if (vis && playing) { el += dt; if (el >= SC[si].d) { segs[si].style.width = '100%'; si = (si + 1) % SC.length; el = 0; if (si === 0) segs.forEach(b => b.style.width = '0%'); } }
    if (vis) { segs[si].style.width = (el / SC[si].d * 100) + '%'; draw(); } raf = requestAnimationFrame(frame); }
  const io = new IntersectionObserver(es => es.forEach(e => vis = e.isIntersecting)); io.observe(root);
  const onVis = () => { if (document.hidden) last = 0; }; document.addEventListener('visibilitychange', onVis);
  if (document.fonts) document.fonts.ready.then(() => { capFor = -1; });
  if (reduce) { si = 1; el = SC[1].d * .98; }
  raf = requestAnimationFrame(frame);
  return { destroy(){ cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis); root.innerHTML = ''; }, restart(){ jump(0); } };
}
