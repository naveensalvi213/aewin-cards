/* Aewin Automates reward studio: each shop designs its own final-stamp moment.
   Card finish, screen effect, finale animation, redeem ticket, message and thank-you stamps.
   Same code on the website, in the dashboard and on the customer's card page. Needs renderer.js + scene.js. */
const RW_DEF = {finish:'gold', custom:'#7C3AED', effect:'stamps', anim:'flip', ticket:'holo', bonus:1, msg:'', title:'', power:2, sound:true, bgstyle:'dark'};
const RW_FINISH = () => [['gold', T('Gold', 'Gold')], ['holo', T('Holo', 'Holo')], ['metal', T('Metall', 'Metal')], ['brand', T('Deine Marke', 'Your brand')], ['custom', T('Eigene Farbe', 'Own colour')]];
const RW_FX = () => [['stamps', T('Stempelregen', 'Stamp rain')], ['confetti', T('Konfetti', 'Confetti')], ['fireworks', T('Feuerwerk', 'Fireworks')], ['sparkle', T('Glitzer', 'Sparkle')], ['burst', T('Explosion', 'Burst')]];
const RW_ANIM = () => [['flip', T('Umdrehen', 'Flip')], ['spin', T('Wirbel', 'Spin')], ['glow', T('Strahlen', 'Rays')]];
const RW_TICKET = () => [['holo', T('Holo', 'Holo')], ['pulse', T('Puls', 'Pulse')], ['aurora', T('Aurora', 'Aurora')]];
const rwMsg = (R, name, visits, reward) => (R.msg || T('Danke, {name}. {visits} Besuche. Du bist Stammkunde.', 'Thank you, {name}. {visits} visits. You are a regular.')).replace(/\{name\}/g, name).replace(/\{visits\}/g, visits).replace(/\{reward\}/g, reward);
function rwPalette(R, cfg){
  const f = R.finish;
  if (f === 'gold') return {bg0:'#17130A', bg1:'#0B0906', stops:['#6E4F10','#C9971C','#FFF1C1','#E9C46A','#9C7416','#6E4F10'], text:'#F2D27A', fx:['#F2D27A','#E9C46A','#FFF1C1','#C9971C']};
  if (f === 'holo') return {bg0:'#13121C', bg1:'#0A0A10', stops:['#9FE7FF','#E9C6FF','#FFD6E8','#C6FFE0','#FFF6B8','#9FE7FF'], text:'#EDE9FF', fx:['#B8F3FF','#E9C6FF','#FFD6E8','#C6FFE0','#FFF6B8']};
  if (f === 'metal') return {bg0:'#15171B', bg1:'#0B0C0E', stops:['#4B5563','#D1D5DB','#F9FAFB','#9CA3AF','#E5E7EB','#4B5563'], text:'#E5E7EB', fx:['#F9FAFB','#D1D5DB','#9CA3AF','#E5E7EB']};
  const base = f === 'brand' ? cfg.glow || cfg.strip : R.custom;
  return {bg0:f === 'brand' ? cfg.bg : shade(base, -.72), bg1:f === 'brand' ? shade(cfg.bg, -.25) : shade(base, -.85), stops:[shade(base, -.35), base, shade(base, .55), base, shade(base, -.2), shade(base, -.35)], text:f === 'brand' ? cfg.fg : shade(base, .6), fx:[base, shade(base, .45), shade(base, -.25), '#FFFFFF']};
}
function paintRewardCard(c, cfg, R, name, visits){
  const W = 750, H = 980, P = rwPalette(R, cfg); c.clearRect(0, 0, W, H);
  const bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, P.bg0); bg.addColorStop(1, P.bg1); c.fillStyle = bg; c.fillRect(0, 0, W, H);
  const gl = c.createRadialGradient(W * .5, 260, 10, W * .5, 260, 520); gl.addColorStop(0, P.fx[0] + '44'); gl.addColorStop(1, P.fx[0] + '00'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
  drawLogoMark(c, {...cfg, fg:P.text}, 32, 30, 58, false);
  c.fillStyle = P.text; c.textBaseline = 'alphabetic'; c.textAlign = 'left'; c.font = '600 32px "Geist", Arial, sans-serif'; c.fillText(textFit(c, cfg.shop, 430), 108, 71);
  c.textAlign = 'right'; c.font = '600 18px "Geist", Arial, sans-serif'; setLS(c, '1px'); c.globalAlpha = .7; c.fillText(T('STEMPEL', 'STAMPS'), 718, 48); c.globalAlpha = 1; setLS(c, '0px');
  c.font = '500 36px "Geist", Arial, sans-serif'; c.fillText(`${cfg.total}/${cfg.total}`, 718, 88);
  const fy = 118, fh = 292, f = c.createLinearGradient(0, fy, W, fy + fh); P.stops.forEach((k, i) => f.addColorStop(i / (P.stops.length - 1), k)); c.fillStyle = f; c.fillRect(0, fy, W, fh);
  if (R.finish === 'holo') { const h2 = c.createLinearGradient(W, fy, 0, fy + fh); ['rgba(255,255,255,0)', 'rgba(255,255,255,.35)', 'rgba(255,255,255,0)'].forEach((k, i) => h2.addColorStop(i / 2, k)); c.fillStyle = h2; c.fillRect(0, fy, W, fh); }
  c.save(); c.globalAlpha = .12; c.globalCompositeOperation = 'overlay'; c.fillStyle = c.createPattern(grain, 'repeat'); c.fillRect(0, fy, W, fh); c.restore();
  const ink = lum(P.stops[2]) > .55 ? '#1F1704' : '#FFFFFF';
  c.save(); c.beginPath(); c.rect(0, fy, W, fh); c.clip(); c.globalAlpha = .1; c.fillStyle = ink; for (let i = 0; i < 9; i++) { c.save(); c.translate(70 + i * 82, fy + 40 + (i % 2) * 150); c.rotate(-.25); c.scale(2.2, 2.2); G[glyphOf(cfg.glyph)](c); c.restore(); } c.restore();
  c.fillStyle = ink; c.textAlign = 'center'; c.font = '600 18px "Geist", Arial, sans-serif'; setLS(c, '6px'); c.fillText(T('FREIGESCHALTET', 'UNLOCKED'), W / 2, fy + 92); setLS(c, '0px');
  c.font = '600 78px "Funnel Display", "Geist", Arial, sans-serif'; setLS(c, '-2px'); c.fillText(textFit(c, cfg.reward, 660), W / 2, fy + 186); setLS(c, '0px');
  c.font = '500 22px "Geist", Arial, sans-serif'; c.globalAlpha = .8; c.fillText(TF('Danke für {0} Besuche', 'Thank you for {0} visits', [visits]), W / 2, fy + 236); c.globalAlpha = 1;
  c.fillStyle = P.text; c.textAlign = 'left'; c.font = '600 18px "Geist", Arial, sans-serif'; setLS(c, '1px'); c.globalAlpha = .7; c.fillText(T('MITGLIED', 'MEMBER'), 32, 462); c.textAlign = 'right'; c.fillText('STATUS', 718, 462); setLS(c, '0px'); c.globalAlpha = 1;
  c.font = '500 30px "Geist", Arial, sans-serif'; c.textAlign = 'left'; c.fillText(name, 32, 502); c.textAlign = 'right'; c.fillText(T('Stammkunde', 'Regular'), 718, 502);
  c.fillStyle = '#FFFFFF'; c.beginPath(); rrect(c, 233, 556, 284, 318, 20); c.fill(); drawQR(c, 255, 578, 240, 77);
  c.fillStyle = '#6B6B70'; c.textAlign = 'center'; c.font = '500 19px "Geist", Arial, sans-serif'; c.fillText(T('An der Theke zeigen', 'Show at the counter'), W / 2, 850);
}
/* screen effects, drawn on any canvas (the phone screen, or the whole window for the preview) */
function rwEffect(cv, kind, R, cfg, origin){
  if (reduce) return () => {}; const dpr = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
  const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); const pal = rwPalette(R, cfg).fx, imgs = [0, 1, 2].map(v => stampImg({...cfg, stamp:{...cfg.stamp, ink:pal[0]}}, v)), rnd = (a, b) => a + Math.random() * (b - a), ox = origin ? origin[0] : W / 2, oy = origin ? origin[1] : H * .4;
  let P = [], t0 = performance.now(), raf = 0, D = 2800; const pw = R && R.power === 1 ? .45 : R && R.power === 3 ? 1.8 : 1;   // intensity set under "Reward moment"
  const star = (s) => { x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? s * .22 : s; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); };
  if (kind === 'stamps') P = Array.from({length:Math.round(W / 9 * pw)}, (_, i) => ({x:rnd(0, W), y:rnd(-H, -20), vx:rnd(-.6, .6), vy:rnd(2, 4.2), r:rnd(0, 6), vr:rnd(-.06, .06), s:rnd(22, 40), img:imgs[i % 3]}));
  if (kind === 'confetti') P = Array.from({length:Math.round(W / 2.2 * pw)}, (_, i) => ({x:rnd(0, W), y:rnd(-H * .9, -10), vx:rnd(-1, 1), vy:rnd(2.2, 4.4), r:rnd(0, 6), vr:rnd(-.2, .2), s:rnd(6, 11), c:pal[i % pal.length], ph:rnd(0, 6)}));
  if (kind === 'burst') P = Array.from({length:Math.round(80 * pw)}, (_, i) => { const a = rnd(0, Math.PI * 2), v = rnd(4, 12); return {x:ox, y:oy, vx:Math.cos(a) * v, vy:Math.sin(a) * v - 3, r:rnd(0, 6), vr:rnd(-.3, .3), s:i % 4 ? rnd(5, 10) : rnd(24, 38), img:i % 4 ? null : imgs[i % 3], c:pal[i % pal.length], g:.28}; });
  if (kind === 'sparkle') P = Array.from({length:Math.round(W / 5 * pw)}, (_, i) => ({x:rnd(0, W), y:rnd(0, H), d:rnd(0, 1800), s:rnd(5, 14), c:pal[i % pal.length]}));
  const shells = kind === 'fireworks' ? Array.from({length:Math.max(2, Math.round(6 * pw))}, (_, i) => ({t:i * 380, x:rnd(W * .15, W * .85), y:rnd(H * .12, H * .5), done:false})) : [];
  const f = now => { const t = now - t0; x.clearRect(0, 0, W, H);
    shells.forEach((s, k) => { if (!s.done && t > s.t) { s.done = true; const c = pal[k % pal.length]; for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2, v = rnd(2.4, 4.6); P.push({x:s.x, y:s.y, vx:Math.cos(a) * v, vy:Math.sin(a) * v, c, s:2.4, life:1, g:.05, trail:true}); } } });
    P.forEach(p => {
      if (kind === 'sparkle') { const k = clamp((t - p.d) / 700, 0, 2); if (k <= 0 || k >= 2) return; const a = k < 1 ? k : 2 - k; x.save(); x.globalAlpha = a; x.fillStyle = p.c; x.translate(p.x, p.y); x.rotate(k); star(p.s * a); x.restore(); return; }
      p.vy += p.g == null ? .02 : p.g; p.x += p.vx + (p.ph != null ? Math.sin(t / 300 + p.ph) * .6 : 0); p.y += p.vy; p.r = (p.r || 0) + (p.vr || 0);
      const fade = p.life != null ? Math.max(0, 1 - t / D * 1.3) : Math.max(0, 1 - Math.max(0, t - D * .6) / (D * .4));
      x.save(); x.globalAlpha = fade; x.translate(p.x, p.y); x.rotate(p.r || 0);
      if (p.img) x.drawImage(p.img, -p.s / 2, -p.s / 2, p.s, p.s); else if (p.trail) { x.fillStyle = p.c; x.beginPath(); x.arc(0, 0, p.s, 0, 7); x.fill(); x.globalAlpha = fade * .35; x.fillRect(-p.vx * 3, -p.vy * 3, 1.6, 1.6); }
      else { x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); } x.restore(); });
    if (t < D + 200) raf = requestAnimationFrame(f); else x.clearRect(0, 0, W, H); };
  raf = requestAnimationFrame(f); return () => { cancelAnimationFrame(raf); x.clearRect(0, 0, W, H); };
}
function rwFullscreen(kind, R, cfg){ const cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:300'; document.body.appendChild(cv); rwEffect(cv, kind, R, cfg); setTimeout(() => cv.remove(), 3300); }

/* the studio: controls + phone that plays the whole moment */
function mountRewardStudio(root, getCfg, opts = {}){
  const R = Object.assign({}, RW_DEF, opts.state || {}); let cfg = getCfg();
  root.classList.add('rs');
  root.innerHTML = `<div class="rs-ctrl">
      <div class="rs-g"><div class="rs-l" data-t="fin"></div><div class="rs-fin"></div><input type="color" class="rs-color" value="${R.custom}" aria-label="Farbe"></div>
      <div class="rs-g"><div class="rs-l" data-t="fx"></div><div class="rs-chips" data-k="effect"></div></div>
      <div class="rs-g"><div class="rs-l" data-t="anim"></div><div class="rs-chips" data-k="anim"></div></div>
      <div class="rs-g"><div class="rs-l" data-t="tk"></div><div class="rs-chips" data-k="ticket"></div></div>
      <div class="rs-g"><label class="rs-l" data-t="ttl"></label><input class="rs-in rs-ti" maxlength="50"></div>
      <div class="rs-g"><label class="rs-l" data-t="msg"></label><input class="rs-in rs-ms" maxlength="80"><small class="rs-hint" data-t="hint"></small></div>
      <div class="rs-g"><div class="rs-l" data-t="pow"></div><div class="rs-chips rs-pow"></div></div>
      <div class="rs-g rs-two"><div><div class="rs-l" data-t="snd"></div><div class="rs-chips rs-snd"></div></div><div><div class="rs-l" data-t="bgs"></div><div class="rs-chips rs-bgs"></div></div></div>
      <div class="rs-g rs-row"><div><div class="rs-l" data-t="bonus"></div><small class="rs-hint" data-t="bonush"></small></div><div class="rs-step"><button type="button" data-b="-1">−</button><b></b><button type="button" data-b="1">+</button></div></div>
      <div class="rs-act"><button type="button" class="rs-play"></button><button type="button" class="rs-full"></button></div>
    </div>
    <div class="rs-vis"><div class="rw-phone"><div class="rw-scr">
      <div class="rw-top"><span>9:41</span><span>Wallet</span></div>
      <div class="notif rw-note"><img class="ico" alt=""><div style="flex:1;min-width:0"><div class="nt"><b class="rs-shop"></b><span>${T('jetzt', 'now')}</span></div><span class="rs-nt"></span></div></div>
      <div class="rw-rays"></div>
      <div class="rw-card"><div class="rw-face"><canvas class="rs-front" width="750" height="980"></canvas></div><div class="rw-face rw-back"><canvas class="rs-back" width="750" height="980"></canvas></div></div>
      <div class="rw-msg"></div>
      <div class="rw-swipe"><span class="rw-fill"></span><span class="rw-st"></span><span class="rw-knob">→</span></div>
      <div class="rw-ticket"><div class="rw-holo"></div><div class="rw-tk"><span class="rw-chk">✓</span><b class="rs-tr"></b><span class="rs-red"></span><time></time><small class="rs-tsm"></small></div></div>
      <canvas class="rw-fx"></canvas>
    </div></div></div>`;
  const $q = s => root.querySelector(s), fc = $q('.rs-front').getContext('2d'), bc = $q('.rs-back').getContext('2d'), card = $q('.rw-card'), note = $q('.rw-note'), msg = $q('.rw-msg'), sw = $q('.rw-swipe'), knob = $q('.rw-knob'), fill = $q('.rw-fill'), tk = $q('.rw-ticket'), fxc = $q('.rw-fx'), rays = $q('.rw-rays');
  let timers = [], clockT = 0, phase = 0, running = false, stopFx = () => {}, dragging = false, sx = 0;
  const later = (ms, f) => timers.push(setTimeout(f, ms));
  const TX = () => ({fin:T('Kartenveredelung', 'Card finish'), fx:T('Effekt beim letzten Stempel', 'Effect on the last stamp'), anim:T('Finale', 'Finale'), tk:T('Einlöse-Ticket', 'Redeem ticket'), msg:T('Deine Nachricht', 'Your message'), hint:T('Platzhalter: {name}, {visits}, {reward}', 'Placeholders: {name}, {visits}, {reward}'), bonus:T('Dankeschön-Stempel', 'Thank-you stamps'), bonush:T('auf der neuen Karte', 'on the new card'), ttl:T('Deine Überschrift', 'Your headline'), pow:T('Intensität', 'Intensity'), snd:T('Ton', 'Sound'), bgs:T('Hintergrund', 'Background')});
  const draw = () => { const L2 = TX(); root.querySelectorAll('[data-t]').forEach(e => e.textContent = L2[e.dataset.t]);
    $q('.rs-fin').innerHTML = RW_FINISH().map(([k, n]) => { const p = rwPalette({...R, finish:k}, cfg); return `<button type="button" data-fin="${k}" class="${R.finish === k ? 'on' : ''}"><i style="background:linear-gradient(135deg,${p.stops.slice(1, 5).join(',')})"></i>${n}</button>`; }).join('');
    root.querySelectorAll('[data-fin]').forEach(b => b.onclick = () => set('finish', b.dataset.fin));
    [['effect', RW_FX()], ['anim', RW_ANIM()], ['ticket', RW_TICKET()]].forEach(([k, list]) => { const box = $q(`[data-k="${k}"]`); box.innerHTML = list.map(([v, n]) => `<button type="button" data-v="${v}" class="${R[k] === v ? 'on' : ''}">${n}</button>`).join(''); box.querySelectorAll('button').forEach(b => b.onclick = () => set(k, b.dataset.v)); });
    $q('.rs-color').style.display = R.finish === 'custom' ? 'block' : 'none';
    const inp = $q('.rs-ms'); inp.placeholder = rwMsg({msg:''}, '{name}', '{visits}', '{reward}'); if (document.activeElement !== inp) inp.value = R.msg || '';
    const ti = $q('.rs-ti'); ti.placeholder = T('{name}, geschafft!', '{name}, you did it!'); if (document.activeElement !== ti) ti.value = R.title || '';
    const chipRow = (sel, list, cur, onPick) => { const bx = $q(sel); bx.innerHTML = list.map(([v, n]) => `<button type="button" class="${cur === v ? 'on' : ''}" data-v="${v}">${n}</button>`).join(''); bx.querySelectorAll('button').forEach((b, i) => b.onclick = () => onPick(list[i][0])); };
    chipRow('.rs-pow', [[1, T('Dezent', 'Subtle')], [2, T('Normal', 'Normal')], [3, T('Maximal', 'Maximum')]], +R.power || 2, v => set('power', v));
    chipRow('.rs-snd', [[true, T('An', 'On')], [false, T('Aus', 'Off')]], R.sound !== false, v => set('sound', v));
    chipRow('.rs-bgs', [['dark', T('Dunkel', 'Dark')], ['brand', T('Kartenfarbe', 'Card colour')]], R.bgstyle === 'brand' ? 'brand' : 'dark', v => set('bgstyle', v));
    $q('.rs-step b').textContent = R.bonus; $q('.rs-play').textContent = T('▶ Moment abspielen', '▶ Play the moment'); $q('.rs-full').textContent = T('Effekt im Vollbild', 'Effect full screen');
    $q('.rw-st').textContent = T('Zum Einlösen wischen', 'Swipe to redeem'); $q('.rs-red').textContent = T('Eingelöst', 'Redeemed'); $q('.rs-tsm').textContent = T('Zeig das dem Team. Das Muster bewegt sich, Screenshots nicht.', 'Show this to the team. The pattern moves, screenshots don’t.');
    $q('.rs-shop').textContent = cfg.shop; $q('.rw-note .ico').src = iconURL(cfg); tk.dataset.style = R.ticket; tk.style.setProperty('--tka', rwPalette(R, cfg).fx[0]); tk.style.setProperty('--tkb', rwPalette(R, cfg).fx[1]); tk.style.setProperty('--tkc', rwPalette(R, cfg).fx[2]); };
  let deb = 0; const set = (k, v) => { R[k] = v; draw(); opts.onChange && opts.onChange({...R}); clearTimeout(deb); deb = setTimeout(play, 250); };
  $q('.rs-color').oninput = e => { R.custom = e.target.value; draw(); opts.onChange && opts.onChange({...R}); clearTimeout(deb); deb = setTimeout(play, 500); };
  $q('.rs-ti').oninput = e => { R.title = e.target.value; opts.onChange && opts.onChange({...R}); };
  $q('.rs-ms').oninput = e => { R.msg = e.target.value; opts.onChange && opts.onChange({...R}); if (phase >= 2) msg.innerHTML = msgHTML(); };
  root.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { R.bonus = clamp(R.bonus + +b.dataset.b, 0, 3); draw(); opts.onChange && opts.onChange({...R}); });
  $q('.rs-play').onclick = play; $q('.rs-full').onclick = () => rwFullscreen(R.effect, R, cfg);
  const msgHTML = () => { const t = rwMsg(R, 'Jonas', cfg.total, cfg.reward), i = t.indexOf('.'); return i > 0 && i < t.length - 1 ? `<b>${esc(t.slice(0, i + 1))}</b>${esc(t.slice(i + 1).trim())}` : `<b>${esc(t)}</b>`; };
  const front = (have, anim) => paintApple(fc, {...cfg, member:'Jonas K.'}, have, anim);
  const setKnob = v => { knob.style.transform = `translateX(${v}px)`; fill.style.width = (v + 56) + 'px'; };
  const reset = () => { timers.forEach(clearTimeout); timers = []; clearInterval(clockT); stopFx(); card.className = 'rw-card'; rays.classList.remove('on'); note.classList.remove('on'); sw.classList.remove('on'); tk.classList.remove('on'); setKnob(0);
    msg.innerHTML = esc(TF('Noch 1 Stempel bis {0}', '1 more stamp to {0}', [cfg.reward])); front(cfg.total - 1, null); phase = 0; };
  const redeem = () => { if (phase !== 3) return; phase = 4; setKnob(sw.offsetWidth - 64); tk.classList.add('on'); $q('.rs-tr').textContent = cfg.reward;
    const tick = () => { tk.querySelector('time').textContent = new Date().toLocaleTimeString(LOC(), {hour:'2-digit', minute:'2-digit', second:'2-digit'}); }; tick(); clockT = setInterval(tick, 1000);
    later(4000, () => { clearInterval(clockT); tk.classList.remove('on'); sw.classList.remove('on'); rays.classList.remove('on'); card.className = 'rw-card'; note.classList.remove('on'); front(R.bonus, null);
      msg.innerHTML = R.bonus ? `<b>${T('Neue Karte', 'New card')}</b>${TF('mit {0} Dankeschön-Stempel{1}', 'with {0} thank-you stamp{2}', [R.bonus, R.bonus > 1 ? 'n' : '', R.bonus > 1 ? 's' : ''])}` : `<b>${T('Neue Karte', 'New card')}</b>${T('die nächste Runde beginnt', 'the next round begins')}`;
      if (R.bonus) { const t0 = performance.now(); const a = now => { const t = Math.min(1, (now - t0) / 420); front(R.bonus, t < 1 ? {i:R.bonus - 1, t} : null); if (t < 1) requestAnimationFrame(a); }; later(450, () => requestAnimationFrame(a)); }
      later(2600, () => { running = false; opts.onEnd && opts.onEnd(); }); }); };
  function play(){ cfg = getCfg(); draw(); reset(); running = true; paintRewardCard(bc, cfg, R, 'Jonas K.', cfg.total);
    later(700, () => { phase = 1; const t0 = performance.now(), last = cfg.total - 1; const a = now => { const t = Math.min(1, (now - t0) / 380); front(cfg.total, t < 1 ? {i:last, t} : null); if (t < 1) requestAnimationFrame(a); }; requestAnimationFrame(a);
      later(240, () => { card.classList.add('hit'); const cr = card.getBoundingClientRect(), sr = fxc.getBoundingClientRect(); stopFx = rwEffect(fxc, R.effect, R, cfg, [cr.left - sr.left + cr.width / 2, cr.top - sr.top + cr.height * .35]); }); });
    later(1600, () => { phase = 2; card.classList.add(R.anim === 'spin' ? 'spin' : 'flip'); if (R.anim === 'glow') rays.classList.add('on');
      $q('.rs-nt').textContent = TF('Glückwunsch, Jonas! Dein {0} wartet auf dich.', 'Congrats, Jonas! Your {0} is waiting.', [cfg.reward]); note.classList.add('on'); msg.innerHTML = msgHTML(); });
    later(4000, () => { phase = 3; sw.classList.add('on'); });
    later(5300, () => { if (phase !== 3 || dragging) return; const t0 = performance.now(), max = sw.offsetWidth - 64; const a = now => { if (phase !== 3 || dragging) return; const t = ease((now - t0) / 900); setKnob(t * max); if (t < 1) requestAnimationFrame(a); else redeem(); }; requestAnimationFrame(a); }); }
  knob.addEventListener('pointerdown', e => { if (phase !== 3) return; dragging = true; sx = e.clientX; knob.setPointerCapture(e.pointerId); });
  knob.addEventListener('pointermove', e => { if (dragging) setKnob(clamp(e.clientX - sx, 0, sw.offsetWidth - 64)); });
  knob.addEventListener('pointerup', e => { if (!dragging) return; dragging = false; if (e.clientX - sx > (sw.offsetWidth - 64) * .8) redeem(); else setKnob(0); });
  draw(); reset();
  if (opts.autoplay !== false) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { o.disconnect(); play(); } }), {threshold:.45}).observe($q('.rw-phone'));
  onLang.push(() => { draw(); if (!running) reset(); });
  return {play, state:() => ({...R}), refresh:() => { cfg = getCfg(); draw(); if (!running) reset(); }};
}
/* kept for older callers: the default finish */
function paintReward(c, cfg, name, visits){ paintRewardCard(c, cfg, RW_DEF, name, visits); }
