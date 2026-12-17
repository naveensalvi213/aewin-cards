/* Aewin Automates scenes: real shop photos with the live product drawn on the tablet screen.
   The photos only contain blank, powered-off screens. The stamp station UI is drawn here with the same renderer
   as the designer and projected onto the measured screen corners (homography → CSS matrix3d).
   The customer side (Wallet card + lock-screen notification) floats next to the photo as crisp UI. Needs renderer.js. */
const SCENES = {
  'barber-t': {w:2688, h:1520, sizes:[1000,2000], shop:0, alt:['Stempel-Station auf der Theke eines Barbershops in Wien','Stamp station on a Vienna barbershop counter'], q:null},
  'beauty-t': {w:2688, h:1520, sizes:[1000,2000], shop:1, alt:['Stempel-Station am Empfang eines Kosmetikstudios','Stamp station at a beauty studio reception'], q:null},
  'cafe-t':   {w:2688, h:1520, sizes:[1000,2000], shop:3, alt:['Stempel-Station auf der Marmortheke eines Kaffeehauses','Stamp station on a coffee house marble counter'], q:null},
  fitness:    {w:2688, h:1520, sizes:[1000,2000], shop:2, alt:['Stempel-Station am Empfang eines Fitnessstudios','Stamp station at a gym front desk'], q:[[1740,650],[2145,660],[2030,1030],[1600,980]], land:true},
  station:    {w:2336, h:1744, sizes:[900,1600], shop:0, alt:['Tablet als Stempel-Station an der Theke','Tablet as a stamp station on the counter'], q:[[1101,113],[1932,103],[1747,1335],[971,1268]]}
};
const MEMBERS = ['Jonas K.', 'Lena P.', 'David S.', 'Sophie W.', 'Max H.', 'Anna M.'];
const sceneCfg = i => { const p = PRESETS[i]; return {...PAL[p.pal], shop:p.shop, rewardR:p.reward, get reward(){ return this.rewardR[L]; }, glyph:p.glyph, total:p.total, member:'Jonas K.', logo:null, stripImg:null, stamp:baseStamp(p.ink), glow:p.glow}; };

/* rect (w×h) → quad, as a CSS matrix3d with transform-origin 0 0 */
function quadMatrix(w, h, q){
  const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / den, k = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3, d = y1 - y0 + g * y1, e = y3 - y0 + k * y3;
  const n = v => +v.toFixed(9);
  return `matrix3d(${n(a/w)},${n(d/w)},0,${n(g/w)},${n(b/h)},${n(e/h)},0,${n(k/h)},0,0,1,0,${n(x0)},${n(y0)},0,1)`;
}

const DISP = '"Funnel Display", "Geist", Arial, sans-serif', SANS = '"Geist", Arial, sans-serif';
const ease = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const back = t => { t = clamp(t, 0, 1); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
function wrapText(c, str, x, y, max, lh){ const words = str.split(' '); let line = ''; const out = [];
  words.forEach(w => { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > max && line) { out.push(line); line = w; } else line = t; }); out.push(line);
  out.forEach((l, i) => c.fillText(l, x, y + i * lh)); return out.length; }

/* stamp station screen. st = {phase:'qr'|'ok', k:0..1 progress inside phase, have, member, sec} */
function paintStation(c, W, H, cfg, st){
  const land = W > H, dark = {...cfg, fg:'#F3F1EC', bg:'#0D0D0F'};
  c.fillStyle = '#0B0B0D'; c.fillRect(0, 0, W, H);
  const ok = st.phase === 'ok', gk = ok ? ease(st.k * 3) : 0;
  const gl = c.createRadialGradient(W * .5, H * .45, 10, W * .5, H * .45, Math.max(W, H) * (.55 + gk * .2)); gl.addColorStop(0, cfg.glow + (ok ? '55' : '33')); gl.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
  c.textBaseline = 'alphabetic';
  /* header */
  const hx = land ? 80 : W / 2, hy = land ? 96 : 110;
  if (land) { drawLogoMark(c, dark, hx, hy - 50, 64, true); c.textAlign = 'left'; c.fillStyle = '#F3F1EC'; c.font = `600 30px ${SANS}`; c.fillText(cfg.shop, hx + 82, hy - 8); }
  else { drawLogoMark(c, dark, W / 2 - 38, hy - 40, 76, true); c.textAlign = 'center'; c.fillStyle = '#F3F1EC'; c.font = `600 34px ${SANS}`; c.fillText(cfg.shop, W / 2, hy + 90); }
  if (!ok) {
    const fade = st.k < .06 ? st.k / .06 : 1;
    c.globalAlpha = fade;
    const qs = land ? 450 : 500, qx = land ? W - qs - 100 : (W - qs) / 2, qy = land ? (H - qs) / 2 + 20 : 380;
    c.fillStyle = '#F3F1EC'; c.font = `600 ${land ? 66 : 76}px ${DISP}`; setLS(c, '-2px');
    if (land) { c.textAlign = 'left'; wrapText(c, T('Scannen. Stempel. Fertig.', 'Scan. Stamp. Done.'), 80, 300, 520, 70); }
    else { c.textAlign = 'center'; c.fillText(T('Stempel holen', 'Get your stamp'), W / 2, 312); }
    setLS(c, '0px');
    c.fillStyle = '#fff'; c.beginPath(); rrect(c, qx - 26, qy - 26, qs + 52, qs + 52, 34); c.fill(); drawQR(c, qx, qy, qs, 900 + Math.floor(Date.now() / 20000));
    /* scan line */
    const sy = qy + (Math.sin(Date.now() / 520) * .5 + .5) * qs; const sg = c.createLinearGradient(0, sy - 30, 0, sy + 2); sg.addColorStop(0, cfg.glow + '00'); sg.addColorStop(1, cfg.glow + 'AA');
    c.fillStyle = sg; c.fillRect(qx - 8, sy - 30, qs + 16, 32); c.fillStyle = cfg.glow; c.fillRect(qx - 8, sy, qs + 16, 3);
    const rx = land ? 116 : W / 2 - 170, ry = land ? H - 150 : qy + qs + 132, rr = 32, sec = st.sec;
    c.lineWidth = 7; c.strokeStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.arc(rx, ry, rr, 0, 7); c.stroke();
    c.strokeStyle = cfg.glow; c.lineCap = 'round'; c.beginPath(); c.arc(rx, ry, rr, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sec / 20); c.stroke();
    c.fillStyle = '#F3F1EC'; c.textAlign = 'center'; c.font = `600 26px ${SANS}`; c.fillText(sec, rx, ry + 9);
    c.textAlign = 'left'; c.font = `500 28px ${SANS}`; c.globalAlpha = fade * .8; c.fillText(T('Neuer Code in', 'New code in') + ` ${sec} s`, rx + 56, ry - 4);
    c.font = `500 22px ${SANS}`; c.globalAlpha = fade * .5; c.fillText(T('Signiert · 1 Stempel pro Besuch', 'Signed · 1 stamp per visit'), rx + 56, ry + 28);
    c.globalAlpha = 1;
  } else {
    const k = st.k, a = ease(k * 4);
    const cx = land ? 290 : W / 2, cy = land ? H / 2 + 20 : 450, R = (land ? 120 : 130) * back(k * 3.2);
    c.globalAlpha = a; c.fillStyle = cfg.glow; c.beginPath(); c.arc(cx, cy, Math.max(0, R), 0, 7); c.fill();
    c.strokeStyle = 'rgba(255,255,255,' + (.35 * (1 - ease(k * 2))) + ')'; c.lineWidth = 4; c.beginPath(); c.arc(cx, cy, R + 30 * ease(k * 2), 0, 7); c.stroke();
    /* check mark drawn progressively */
    const p = clamp((k - .08) * 5, 0, 1), on = lum(cfg.glow) > .6 ? '#111' : '#fff', s = R / 130;
    c.strokeStyle = on; c.lineWidth = 16 * s; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
    const P = [[-52, 2], [-14, 40], [56, -38]], seg1 = Math.min(1, p * 2), seg2 = clamp(p * 2 - 1, 0, 1);
    c.moveTo(cx + P[0][0] * s, cy + P[0][1] * s); c.lineTo(cx + (P[0][0] + (P[1][0] - P[0][0]) * seg1) * s, cy + (P[0][1] + (P[1][1] - P[0][1]) * seg1) * s);
    if (seg2 > 0) c.lineTo(cx + (P[1][0] + (P[2][0] - P[1][0]) * seg2) * s, cy + (P[1][1] + (P[2][1] - P[1][1]) * seg2) * s); c.stroke();
    const t2 = ease((k - .12) * 4), tx = land ? 470 : W / 2, ty = land ? H / 2 - 120 : 700;
    c.globalAlpha = t2; c.fillStyle = '#F3F1EC'; c.textAlign = land ? 'left' : 'center'; c.font = `600 ${land ? 64 : 72}px ${DISP}`; setLS(c, '-2px');
    const full = st.have >= cfg.total;
    c.fillText(full ? T('Belohnung bereit!', 'Reward ready!') : T('Gestempelt!', 'Stamped!'), tx, ty + (1 - t2) * 20); setLS(c, '0px');
    c.font = `500 30px ${SANS}`; c.globalAlpha = t2 * .75; c.fillText(`${st.member} · ${st.have}/${cfg.total}`, tx, ty + 54);
    /* stamp strip, same component as on the Wallet card */
    const sw = land ? 560 : W - 140, sh = land ? 200 : 230, sx = land ? tx : 70, sy = land ? ty + 90 : ty + 100;
    c.globalAlpha = t2; c.fillStyle = cfg.strip; c.beginPath(); rrect(c, sx, sy, sw, sh, 24); c.fill();
    const ai = st.have - 1, at = clamp((k - .25) * 3.2, 0, 1);
    drawStamps(c, cfg, st.have, at < 1 ? {i:ai, t:at} : null, slots(cfg.total, sx + 18, sy, sw - 36, sh), cfg.sfg);
    c.globalAlpha = t2 * .6; c.fillStyle = '#F3F1EC'; c.font = `500 26px ${SANS}`;
    const left = cfg.total - st.have;
    c.fillText(full ? T('An der Theke einlösen', 'Redeem at the counter') : TF('Noch {0} bis {1}', '{0} more to {1}', [left, cfg.reward]), tx, sy + sh + 56);
    c.globalAlpha = 1;
  }
  const g = c.createLinearGradient(0, 0, W * .8, H); g.addColorStop(0, 'rgba(255,255,255,.07)'); g.addColorStop(.4, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
}

const sceneList = [];
function mountScene(fig){
  const key = fig.dataset.scene, S = SCENES[key]; if (!S || !S.q) { fig.hidden = true; return null; }
  const cfg = fig._cfg || sceneCfg(S.shop), fx = parseFloat(fig.dataset.fx || '.5'), fy = parseFloat(fig.dataset.fy || '.5');
  const inner = document.createElement('div'); inner.className = 'shot-in'; fig.appendChild(inner);
  const img = new Image(); img.decoding = 'async'; img.loading = fig.dataset.eager ? 'eager' : 'lazy';
  img.srcset = S.sizes.map(w => `${i18nBase()}img/${key}-${w}.webp ${w}w`).join(', '); img.sizes = fig.dataset.sizes || '(max-width: 760px) 230vw, 1240px';
  img.src = `${i18nBase()}img/${key}-${S.sizes[0]}.webp`; img.width = S.w; img.height = S.h; img.style.objectPosition = `${fx * 100}% ${fy * 100}%`; inner.appendChild(img);
  const setAlt = () => img.alt = T(S.alt[0], S.alt[1]);
  const [W, H] = S.land ? [1194, 834] : [834, 1194];
  const scr = document.createElement('div'); scr.className = 'scr'; scr.style.width = W + 'px'; scr.style.height = H + 'px';
  const cv = document.createElement('canvas'), K = 1.2; cv.width = W * K; cv.height = H * K; scr.appendChild(cv); inner.appendChild(scr);
  const cx = cv.getContext('2d');
  /* floating customer side */
  const fl = document.createElement('div'); fl.className = 'sfloat'; fl.setAttribute('aria-hidden', 'true');
  fl.innerHTML = `<div class="sfpass"><canvas width="750" height="980"></canvas></div><div class="notif snote"><img class="ico" alt=""><div style="flex:1;min-width:0"><div class="nt"><b></b><span></span></div><span class="nb"></span></div></div>`;
  if (!fig.hasAttribute('data-nofloat')) fig.appendChild(fl);
  const pcx = fl.querySelector('canvas').getContext('2d'), note = fl.querySelector('.snote');
  const start = Math.max(2, cfg.total - 4);
  const st = {phase:'qr', k:0, have:start, member:MEMBERS[0], sec:20, t0:performance.now(), n:0, passAnim:null};
  const paintPass = () => paintApple(pcx, {...cfg, member:st.member}, st.have, st.passAnim);
  const noteText = () => { note.querySelector('.ico').src = iconURL(cfg); note.querySelector('b').textContent = cfg.shop; note.querySelector('.nt span').textContent = T('jetzt', 'now');
    const left = cfg.total - st.have; note.querySelector('.nb').textContent = st.have >= cfg.total ? TF('Deine Belohnung ist bereit: {0}. Einfach an der Theke zeigen.', 'Your reward is ready: {0}. Just show it at the counter.', [cfg.reward]) : TF('Stempel {0}/{1} ✓ Noch {2} bis {3}.', 'Stamp {0}/{1} ✓ {2} more to {3}.', [st.have, cfg.total, left, cfg.reward]); };
  const paint = () => { cx.setTransform(K, 0, 0, K, 0, 0); paintStation(cx, W, H, cfg, st); };
  const place = () => { const cw = inner.clientWidth, ch = inner.clientHeight; if (!cw) return;
    const s = Math.max(cw / S.w, ch / S.h), ox = (cw - S.w * s) * fx, oy = (ch - S.h * s) * fy;
    scr.style.transform = quadMatrix(W, H, S.q.map(([x, y]) => [ox + x * s, oy + y * s])); };
  const QR_MS = 5200, OK_MS = 3400;
  const tick = now => { const el = now - st.t0;
    st.sec = 20 - Math.floor(Date.now() / 1000) % 20;
    if (st.phase === 'qr') { st.k = el / QR_MS; if (el > QR_MS) { st.phase = 'ok'; st.t0 = now; st.n++; st.member = MEMBERS[st.n % MEMBERS.length];
        st.have = st.have >= cfg.total ? start : st.have + 1; st.passAnim = {i:st.have - 1, t:0, t0:now + 500}; noteText(); fl.classList.add('in'); } }
    else { st.k = el / OK_MS; if (el > OK_MS) { st.phase = 'qr'; st.t0 = now; fl.classList.remove('in'); } }
    if (st.passAnim && now > st.passAnim.t0) { st.passAnim.t = Math.min(1, (now - st.passAnim.t0) / 380); paintPass(); if (st.passAnim.t >= 1) { st.passAnim = null; paintPass(); } }
    paint(); };
  const redraw = () => { setAlt(); noteText(); paintPass(); paint(); };
  const sc = {fig, tick, redraw, vis:false};
  new ResizeObserver(place).observe(inner); place(); redraw(); onLang.push(redraw);
  if (document.fonts) document.fonts.ready.then(redraw);
  new IntersectionObserver(es => es.forEach(e => sc.vis = e.isIntersecting), {rootMargin:'100px'}).observe(fig);
  sceneList.push(sc); return sc;
}
function initScenes(root){ (root || document).querySelectorAll('.shot[data-scene]').forEach(f => { if (!f._sc) f._sc = mountScene(f); }); }
{ let last = 0; const loop = now => { requestAnimationFrame(loop); if (document.hidden || now - last < (reduce ? 1000 : 33)) return; last = now;
    sceneList.forEach(s => { if (s.vis && (!s.fig.closest('.scenes') || s.fig.classList.contains('on'))) s.tick(now); }); };
  requestAnimationFrame(loop); }
/* slow push-in while the photo scrolls through the viewport */
{ let raf = 0;
  const upd = () => { raf = 0; if (reduce) return; document.querySelectorAll('.shot.zoom').forEach(f => { const r = f.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const p = clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1); f.style.setProperty('--z', (1.07 - .07 * p).toFixed(4)); }); };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, {passive:true}); addEventListener('load', upd); setTimeout(upd, 50); }

/* ---------- industries: every business gets its own real Wallet card ---------- */
Object.assign(G, {
  car(c){ c.fill(new Path2D('M8 22l3-7a3 3 0 0 1 2.8-2h12.4a3 3 0 0 1 2.8 2l3 7v7a1.5 1.5 0 0 1-1.5 1.5h-2a1.5 1.5 0 0 1-1.5-1.5v-1.5H14v1.5a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 9 29v-7zM12.6 21h14.8l-2-5H14.6z'), 'evenodd'); },
  leaf(c){ c.fill(new Path2D('M31 8C17 8 9 15 9 25c0 2 .4 3.8 1 5.4 2-6 7-11 14-13-6 3-10 8-11.5 14C25 32 31 23 31 8z')); },
  drop(c){ c.fill(new Path2D('M20 6c5 7 9 12 9 17a9 9 0 0 1-18 0c0-5 4-10 9-17z')); },
  cone(c){ c.fill(new Path2D('M12.5 18.5a7.5 7.5 0 0 1 15 0zM13 20h14l-7 15z')); c.beginPath(); c.arc(20, 11.5, 5, 0, 7); c.fill(); },
  glass(c){ c.fill(new Path2D('M13 6h14c0 7-2 12-6 13v9h5v2.5H14V28h5v-9c-4-1-6-6-6-13z')); },
  flower(c){ c.save(); c.translate(20, 16); for (let i = 0; i < 5; i++) { c.rotate(Math.PI * 2 / 5); c.beginPath(); c.ellipse(0, -6, 3.6, 6, 0, 0, 7); c.fill(); } c.restore(); c.fillRect(19, 21, 2.2, 13); },
  shirt(c){ c.fill(new Path2D('M15 7l-8 4 2.5 6 3-1.5V33h15V15.5l3 1.5L33 11l-8-4c-.5 2.5-2.5 4-5 4s-4.5-1.5-5-4z')); },
  flame(c){ c.fill(new Path2D('M20 5c1 6 8 8 8 17a8 8 0 0 1-16 0c0-4 2-6 4-8 0 3 1 5 3 5-1-5 0-10 1-14z')); },
  sun(c){ c.beginPath(); c.arc(20, 20, 6.5, 0, 7); c.fill(); c.lineWidth = 2.6; c.lineCap = 'round'; c.strokeStyle = c.fillStyle; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.moveTo(20 + Math.cos(a) * 10, 20 + Math.sin(a) * 10); c.lineTo(20 + Math.cos(a) * 14, 20 + Math.sin(a) * 14); } c.stroke(); },
  note(c){ c.fill(new Path2D('M16 9l14-3v19a4 4 0 1 1-2.6-3.7V11.5L18.6 13.3V28a4 4 0 1 1-2.6-3.7z')); },
  wrench(c){ c.fill(new Path2D('M27.5 6.5a7 7 0 0 0-7.6 9.4L8 27.8a2.5 2.5 0 0 0 3.5 3.5l11.9-11.9a7 7 0 0 0 9.4-7.6l-4.2 4.2-3.8-.9-.9-3.8z')); },
  book(c){ c.fill(new Path2D('M8 9c4-1.5 8-1 11 1.5V32c-3-2.5-7-3-11-1.5zM32 9c-4-1.5-8-1-11 1.5V32c3-2.5 7-3 11-1.5z')); },
  // r135: hotels, entertainment, boutiques, delis, pet shops, classes
  bed(c){ c.fill(new Path2D('M6 10h3.4v11H34v9h-3.4v-3.5H9.4V30H6z')); c.fill(new Path2D('M18 14.5h11.5a4.5 4.5 0 0 1 4.5 4.5v.5H18z')); c.beginPath(); c.arc(13.4, 17.2, 3.1, 0, 7); c.fill(); },
  ticket(c){ c.fill(new Path2D('M6 11h28v6a3 3 0 0 0 0 6v6H6v-6a3 3 0 0 0 0-6zM24 13.5v2.6h1.8v-2.6zM24 18.7v2.6h1.8v-2.6zM24 23.9v2.6h1.8v-2.6z'), 'evenodd'); },
  bag(c){ c.fill(new Path2D('M9 14h22l-1.6 19.5H10.6z')); c.lineWidth = 2.6; c.lineCap = 'round'; c.strokeStyle = c.fillStyle; c.beginPath(); c.arc(20, 14.5, 5.2, Math.PI, 0); c.stroke(); },
  basket(c){ c.fill(new Path2D('M5 17h30l-3.6 15.5H8.6zM13 20.5l1 9h2l-.8-9zM19 20.5v9h2v-9zM25 20.5l-.2 9h2l1-9z'), 'evenodd'); c.lineWidth = 2.6; c.lineCap = 'round'; c.strokeStyle = c.fillStyle; c.beginPath(); c.moveTo(11, 17); c.lineTo(16, 7.5); c.moveTo(29, 17); c.lineTo(24, 7.5); c.stroke(); },
  bone(c){ c.save(); c.translate(20, 20); c.rotate(-Math.PI / 4); c.fillRect(-9.5, -2.8, 19, 5.6); [[-10, -3.4], [-10, 3.4], [10, -3.4], [10, 3.4]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); }); c.restore(); },
  pencil(c){ c.save(); c.translate(20, 20); c.rotate(-Math.PI / 4); c.fill(new Path2D('M-14 -4.2h19v8.4h-19zM7 -4.2L15 0 7 4.2zM-17.5 -4.2h2.2v8.4h-2.2z')); c.restore(); }
});
const IP = (bg, fg, strip, sfg) => ({bg, fg, strip, sfg});
/* slug, de, en, shop, glyph, palette, ink, reward de, reward en, total, have */
const INDUSTRIES = [
  ['friseur','Friseure & Barber','Hair & barbers','Northside Barbers','scissors',PAL[0],'#EE3B1F','Gratis-Schnitt','Free haircut',10,7],
  ['kosmetik','Beauty & Kosmetik','Beauty & cosmetics','Glow Studio','sparkle',PAL[1],'#86204C','Gratis-Behandlung','Free treatment',8,5],
  ['nagelstudio','Nagelstudios','Nail studios','Lumi Nail Bar','polish',PAL[6],'#F5F3FF','Gratis-Maniküre','Free manicure',8,6],
  ['fitness','Fitness, Yoga & Pilates','Fitness, yoga & Pilates','Iron Hall Gym','dumbbell',PAL[2],'#141414','Gratis-PT-Stunde','Free PT session',10,6],
  ['cafe','Cafés & Kaffeehäuser','Cafés & coffee houses','Copper Cup Coffee','cup',PAL[3],'#FFFFFF','Gratis-Melange','Free coffee',10,8],
  ['baeckerei','Bäckereien','Bakeries','Golden Crust Bakery','croissant',PAL[5],'#C8102E','Gratis-Croissant','Free croissant',8,5],
  ['restaurant','Restaurants & Pizzerien','Restaurants & pizzerias','Olive Tree Kitchen','fork',PAL[7],'#1A0B06','Gratis-Dessert','Free dessert',8,4],
  ['hundesalon','Hundesalons','Dog groomers','Happy Paws Grooming','paw',PAL[4],'#E8B84A','Gratis-Bad','Free bath',6,4],
  ['waschstrasse','Waschstraßen','Car washes','Sparkle Car Wash','car',IP('#0B2A3F','#EAF6FF','#0E3A57','#EAF6FF'),'#38BDF8','Gratis-Wäsche','Free wash',10,7],
  ['physio','Massage & Physio','Massage & physio','Balance Physio','leaf',IP('#E7F0EA','#16352A','#D3E5D9','#16352A'),'#0F7B5F','Gratis-Massage','Free massage',10,3],
  ['tattoo','Tattoo & Piercing','Tattoo & piercing','Ink & Iron','drop',IP('#0E0E0E','#F2F2F2','#1C1C1C','#F2F2F2'),'#E11D48','€ 20 Bonus','€20 bonus',6,3],
  ['eissalon','Eissalons','Ice cream parlours','Bellini Gelato','cone',IP('#FFE4EE','#5B1631','#FFD0E0','#5B1631'),'#EC4899','Gratis-Kugel','Free scoop',10,8],
  ['imbiss','Kebab & Imbiss','Kebab & takeaway','Anatolia Grill','flame',IP('#2B1205','#FFF1E0','#3D1A08','#FFF1E0'),'#F59E0B','Gratis-Döner','Free kebab',10,6],
  ['bar','Bars & Weinbars','Bars & wine bars','Vine Wine Bar','glass',IP('#3A0D16','#F7E8EA','#4D1220','#F7E8EA'),'#F7E8EA','Gratis-Spritzer','Free spritz',8,5],
  ['blumen','Blumenläden','Florists','Flora Flowers','flower',IP('#F3F7EE','#1F3A1A','#E3EDDA','#1F3A1A'),'#DB2777','Gratis-Strauß','Free bouquet',8,3],
  ['reinigung','Reinigungen','Dry cleaners','Fresh Press Cleaners','shirt',IP('#EEF1FF','#1E2A6B','#DCE2FF','#1E2A6B'),'#2340D6','Gratis-Hemd','Free shirt',10,7],
  ['solarium','Solarien','Tanning studios','Sunpoint Studio','sun',IP('#FFF3D6','#5A3300','#FFE4A8','#5A3300'),'#F97316','Gratis-Session','Free session',10,6],
  ['tanzschule','Tanz- & Musikschulen','Dance & music schools','Rhythm Dance Studio','note',IP('#1F1238','#F3EEFF','#2C1A50','#F3EEFF'),'#EC4899','Gratis-Stunde','Free class',10,4],
  ['werkstatt','Kfz-Werkstätten','Car repair shops','Main Street Auto','wrench',IP('#1E2328','#F1F3F5','#2A3138','#F1F3F5'),'#FACC15','Gratis-Reifenwechsel','Free tyre change',6,2],
  ['buchhandlung','Buchhandlungen','Bookshops','Page Turner Books','book',IP('#F6F0E6','#3B2412','#EADFCD','#3B2412'),'#A16207','€ 10 Gutschein','€10 voucher',10,5],
  ['hotel','Hotels & Pensionen','Hotels & guesthouses','The Linden Hotel','bed',IP('#14213D','#F5EFE6','#1D2D50','#F5EFE6'),'#C9A227','Gratis-Nacht','Free night',10,6],
  ['freizeit','Freizeit & Unterhaltung','Entertainment & leisure','Starlight Lanes','ticket',IP('#1B0F2E','#F4EEFF','#2A1747','#F4EEFF'),'#A855F7','Gratis-Eintritt','Free ticket',8,5],
  ['boutique','Boutiquen & Einzelhandel','Boutiques & retail','Linen Lane Boutique','bag',IP('#F4EFE9','#2B2118','#E8DFD4','#2B2118'),'#B45309','€ 15 Gutschein','€15 voucher',10,4],
  ['feinkost','Feinkost & Lebensmittel','Delis & grocers','Corner Deli','basket',IP('#1F3B2D','#F3EFE2','#2A4D3B','#F3EFE2'),'#E2A33B','€ 10 Einkaufsbonus','€10 shopping credit',10,7],
  ['tierbedarf','Tierbedarf & Zoohandlungen','Pet shops','Paws Pantry','bone',IP('#FFF4E6','#4A2C12','#FFE6C7','#4A2C12'),'#EA580C','Gratis-Leckerli-Box','Free treat box',8,3],
  ['kurse','Kurse & Workshops','Classes & workshops','Brightside Workshops','pencil',IP('#0F3D3E','#EAF7F6','#145152','#EAF7F6'),'#FB7185','Gratis-Kurs','Free class',6,2],
  ['','Andere Branche','Other industry','Main Street Shop','star',IP('#111114','#F3F1EC','#1C1C21','#F3F1EC'),'#EE3B1F','Gratis-Belohnung','Free reward',10,5],
  /* r155: more industries, appended after "Other" (26): the index is stored with every shop (settings.card.ind) and sign-up, so it never moves */
  ['autohaus','Autohäuser & Autohandel','Car dealerships','Ridgeline Motors','car',IP('#0F172A','#F1F5F9','#1E293B','#F1F5F9'),'#60A5FA','Gratis-Service-Check','Free service check',6,2],
  ['tankstelle','Tankstellen','Petrol stations','Corner Fuel','bolt',IP('#0B3B2E','#ECFDF5','#0F4D3C','#ECFDF5'),'#FACC15','Gratis-Kaffee','Free coffee',10,7],
  ['fahrrad','Fahrradläden & -werkstätten','Bike shops & repairs','Spoke & Chain','wrench',IP('#F2F5EC','#1F2A14','#E2EAD5','#1F2A14'),'#65A30D','Gratis-Radservice','Free bike service',6,3],
  ['handy','Handy- & Elektronikreparatur','Phone & electronics repair','FixPoint Repair','bolt',IP('#111827','#E5E7EB','#1F2937','#E5E7EB'),'#22D3EE','€ 15 Rabatt','€15 off',6,2],
  ['schuster','Schuster & Schneidereien','Cobblers & tailors','Stitch & Sole','scissors',IP('#F5EFE6','#3A2A1A','#EADFCF','#3A2A1A'),'#92400E','Gratis-Reparatur','Free repair',8,4],
  ['waschsalon','Waschsalons','Laundromats','Bubbles Laundry','drop',IP('#E8F4FD','#0C3B5C','#D3E9FA','#0C3B5C'),'#0EA5E9','Gratis-Waschgang','Free wash cycle',10,7],
  ['drogerie','Drogerien & Parfümerien','Drugstores & perfumeries','Bloom Drugstore','sparkle',IP('#FCF1F4','#5B1A33','#F8E0E8','#5B1A33'),'#DB2777','€ 10 Gutschein','€10 voucher',10,6],
  ['optiker','Optiker & Hörakustik','Opticians & hearing care','Clear View Optics','star',IP('#EEF2FF','#1E1B4B','#E0E7FF','#1E1B4B'),'#4F46E5','€ 20 Gutschein','€20 voucher',6,2],
  ['wimpern','Wimpern & Augenbrauen','Lashes & brows','Lash Lab','sparkle',IP('#1A1016','#F8E9F0','#2A1822','#F8E9F0'),'#F472B6','Gratis-Auffüllen','Free refill',8,4],
  ['spa','Wellness, Sauna & Spa','Spas & saunas','Still Water Spa','leaf',IP('#EAF2EF','#163A31','#D8E8E2','#163A31'),'#0D9488','Gratis-Saunabesuch','Free sauna visit',10,5],
  ['kampfsport','Kampfsport & Boxen','Martial arts & boxing','Iron Fist Boxing','dumbbell',IP('#140A0A','#F5E9E9','#241212','#F5E9E9'),'#EF4444','Gratis-Training','Free training',10,5],
  ['klettern','Kletter- & Boulderhallen','Climbing & bouldering gyms','Summit Boulder Hall','bolt',IP('#1C2B23','#EDF5EF','#26382E','#EDF5EF'),'#F59E0B','Gratis-Eintritt','Free entry',10,6],
  ['schlaeger','Tennis, Padel & Golf','Tennis, padel & golf','Court One Padel','star',IP('#0E3B2A','#F0FDF4','#14503A','#F0FDF4'),'#D9F99D','Gratis-Platzstunde','Free court hour',10,5],
  ['kinder','Indoor-Spielplätze & Kinderangebote','Kids play & activities','Jumpy Playland','heart',IP('#FFF7E0','#4A2F00','#FFEDB8','#4A2F00'),'#F43F5E','Gratis-Eintritt','Free entry',8,5],
  ['hundeschule','Hundeschulen & Tierbetreuung','Dog training & pet care','Good Dog Academy','paw',IP('#F6F1E7','#3B2A14','#ECE2D0','#3B2A14'),'#D97706','Gratis-Stunde','Free session',10,5],
  ['fleischerei','Fleischereien','Butchers','Hillside Butchers','fork',IP('#3B0A0A','#FBEAEA','#4F0F0F','#FBEAEA'),'#FCA5A5','Gratis-Wurstsemmel','Free sandwich',10,6],
  ['konditorei','Konditoreien & Patisserien','Patisseries & cake shops','Sugar & Crumb','heart',IP('#FDF2F4','#5A1E2B','#FBE3E8','#5A1E2B'),'#BE185D','Gratis-Tortenstück','Free slice of cake',8,5],
  ['burger','Burger & Fast Food','Burgers & fast food','Smash Burger Co.','fork',IP('#1A1208','#FFF4E0','#2A1D0C','#FFF4E0'),'#F59E0B','Gratis-Burger','Free burger',10,6],
  ['asia','Sushi & asiatische Küche','Sushi & Asian food','Koi Sushi Bar','fork',IP('#0F0F12','#F5F2EA','#1B1B20','#F5F2EA'),'#EF4444','Gratis-Maki-Rolle','Free maki roll',10,6],
  ['bubbletea','Bubble Tea & Smoothies','Bubble tea & smoothies','Tapioca Tea House','drop',IP('#F3E8FF','#3B0764','#E9D5FF','#3B0764'),'#A855F7','Gratis-Bubble-Tea','Free bubble tea',10,7],
  ['foodtruck','Foodtrucks & Marktstände','Food trucks & market stalls','Rolling Kitchen','fork',IP('#FEF3C7','#422006','#FDE68A','#422006'),'#EA580C','Gratis-Mahlzeit','Free meal',10,6],
  ['heuriger','Heurige & Weingüter','Wine taverns & wineries','Hillside Winery','drop',IP('#2A0F1C','#F7EAF0','#3B1528','#F7EAF0'),'#E9D5A0','Gratis-Achterl','Free glass of wine',8,4],
  ['getraenke','Wein- & Getränkehandel','Wine & drinks shops','Cellar Door Wines','drop',IP('#1E1B16','#F4EFE6','#2C2820','#F4EFE6'),'#B91C1C','€ 10 Gutschein','€10 voucher',10,5],
  ['hofladen','Hofläden & Bauernmärkte','Farm shops & markets','Meadow Farm Shop','leaf',IP('#F3F7EC','#1F3314','#E4EED6','#1F3314'),'#16A34A','€ 5 Einkaufsbonus','€5 shopping credit',10,6],
  ['gartencenter','Gärtnereien & Gartencenter','Garden centres & nurseries','Green Thumb Garden','flower',IP('#ECF5EE','#173823','#DAEBDF','#173823'),'#E11D48','€ 10 Gutschein','€10 voucher',10,5],
  ['eisenwaren','Eisenwaren & Baumärkte','Hardware stores','Bolt & Nail Hardware','wrench',IP('#1F1F1F','#F5F5F4','#2B2B2B','#F5F5F4'),'#F97316','€ 10 Gutschein','€10 voucher',10,6],
  ['kiosk','Trafiken & Kioske','Kiosks & newsagents','Corner Kiosk','star',IP('#FFF8E6','#3D2A00','#FFEFC2','#3D2A00'),'#CA8A04','Gratis-Getränk','Free drink',10,7],
  ['copyshop','Copyshops & Druckereien','Print & copy shops','Print Corner','book',IP('#F1F5F9','#0F172A','#E2E8F0','#0F172A'),'#0284C7','€ 10 Gutschein','€10 voucher',10,6],
  ['spiele','Spiel- & Comicläden','Games & comic shops','Dice & Panels','star',IP('#1E1033','#F3EDFF','#2C1A4A','#F3EDFF'),'#22D3EE','€ 10 Gutschein','€10 voucher',10,5],
  ['coworking','Coworking-Spaces','Coworking spaces','The Workroom','cup',IP('#F4F4F0','#1C1C1A','#E7E7E1','#1C1C1A'),'#2563EB','Gratis-Tagespass','Free day pass',10,4]
];
/* r155: the industry pickers (sign-up, onboarding, test links, demo, admin).
   IND_OTHER: "Other industry". IND_PAGES: the homepage strip shows the first 26 (every industry has its own page since r155).
   IND_KW: extra search words (German and English). indFind: the list sorted by name in the current language, "Other" always last,
   filtered by a search (each word must start a word of the name in this language, in German or English, or of a search word). */
const IND_OTHER = 26, IND_PAGES = 26;
const IND_KW = {friseur:'friseur friseurin barbier barbershop haarschnitt herren damen hair salon hairdresser', kosmetik:'kosmetik kosmetikstudio beauty gesicht facial skin care', nagelstudio:'nagel naegel manikuere pedikuere manicure pedicure nails',
  fitness:'fitness fitnessstudio gym yoga pilates crossfit training studio', cafe:'cafe kaffee kaffeehaus coffee espresso roesterei roastery', baeckerei:'baeckerei baecker brot gebaeck bakery bread', restaurant:'restaurant pizzeria pizza gasthaus wirtshaus lokal bistro trattoria diner',
  hundesalon:'hund hundesalon hundefriseur dog groomer grooming pet', waschstrasse:'waschstrasse autowaesche waschanlage waschpark car wash', physio:'massage physio physiotherapie osteopathie wellness therapy',
  tattoo:'tattoo taetowierer piercing studio ink', eissalon:'eis eissalon gelato eiscafe ice cream', imbiss:'kebab doener imbiss takeaway takeout snack pommes', bar:'bar weinbar cocktail pub kneipe lounge',
  blumen:'blumen florist blumenladen flowers', reinigung:'reinigung textilreinigung putzerei dry cleaning', solarium:'solarium sonnenstudio braeunung tanning', tanzschule:'tanz tanzschule musikschule ballett dance music school',
  werkstatt:'werkstatt kfz autowerkstatt garage reifen reifenhandel mechanic tyres tires repair', buchhandlung:'buch buchhandlung buecher books bookstore', hotel:'hotel pension gasthof hostel apartment b&b guesthouse',
  freizeit:'freizeit kino bowling escape room minigolf billard cinema leisure', boutique:'boutique mode kleidung shop laden einzelhandel fashion clothing retail store', feinkost:'feinkost deli lebensmittel greisler supermarkt bio grocer grocery',
  tierbedarf:'tierbedarf zoohandlung tierfutter pet shop pet store', kurse:'kurs kurse workshop nachhilfe seminar class classes tutoring',
  autohaus:'autohaus autohaendler autohandel gebrauchtwagen neuwagen kfz car dealer dealership cars used', tankstelle:'tankstelle tanken shop fuel gas station petrol', fahrrad:'fahrrad rad bike radgeschaeft e-bike bicycle cycle',
  handy:'handy smartphone reparatur display elektronik computer phone repair electronics', schuster:'schuster schuhmacher schneider aenderungsschneiderei schluessel cobbler tailor alterations shoe repair keys',
  waschsalon:'waschsalon waesche laundry laundromat', drogerie:'drogerie parfuemerie kosmetik parfum drugstore perfume', optiker:'optiker brille kontaktlinsen hoergeraet akustik optician glasses hearing',
  wimpern:'wimpern augenbrauen lashes brows lash extensions', spa:'spa sauna wellness therme day spa', kampfsport:'kampfsport boxen karate judo mma kickboxen martial arts boxing',
  klettern:'klettern bouldern boulderhalle kletterhalle climbing bouldering', schlaeger:'tennis padel golf squash badminton court club', kinder:'kinder spielplatz indoor trampolin kinderturnen kids children play trampoline',
  hundeschule:'hundeschule hundetraining tierbetreuung hundepension dog training pet sitting daycare', fleischerei:'fleischerei metzgerei metzger fleischhauer butcher meat', konditorei:'konditorei patisserie torten kuchen cake pastry',
  burger:'burger fast food fastfood pommes fries', asia:'sushi asiatisch asia thai wok ramen vietnamesisch chinese japanese asian', bubbletea:'bubble tea smoothie saft juice bar',
  foodtruck:'foodtruck food truck marktstand markt stand stall street food', heuriger:'heuriger heurigen buschenschank weingut winzer winery wine tavern', getraenke:'wein weinhandel getraenke getraenkemarkt spirituosen wine shop drinks liquor',
  hofladen:'hofladen bauernmarkt bauer bio regional farm shop market', gartencenter:'gaertnerei gartencenter pflanzen garden centre center nursery plants', eisenwaren:'eisenwaren baumarkt werkzeug hardware diy tools',
  kiosk:'trafik kiosk tabak zeitungen spaeti newsagent convenience', copyshop:'copyshop druckerei kopieren drucken print copy printing', spiele:'spiele brettspiele comics gaming spielwaren games comics toys', coworking:'coworking buero arbeitsplatz office desk', '':'andere sonstige other else'};
const indNorm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss').replace(/ä/g, 'a');
const indWords = s => indNorm(s).replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u').split(/[\s,.&/()+-]+/).filter(Boolean);   // "Bäckerei" and "Baeckerei" both find it
function indFind(q, nameOf, lang){
  nameOf = nameOf || (i => T(INDUSTRIES[i][1], INDUSTRIES[i][2]));
  const ws = indWords(q), coll = new Intl.Collator(lang || (typeof L === 'string' ? L : 'de'), {sensitivity: 'base'});
  const rows = INDUSTRIES.map((d, i) => ({i, name: nameOf(i), w: indWords([nameOf(i), d[1], d[2], IND_KW[d[0]] || ''].join(' '))}));
  const hit = r => r.i === IND_OTHER || ws.every(w => r.w.some(x => x.startsWith(w)));
  const rank = r => { if (!ws.length) return 0; const n = indWords(r.name); return n[0] && n[0].startsWith(ws[0]) ? 0 : n.some(x => x.startsWith(ws[0])) ? 1 : 2; };
  return rows.filter(hit).sort((a, b) => (a.i === IND_OTHER) - (b.i === IND_OTHER) || rank(a) - rank(b) || coll.compare(a.name, b.name)).map(r => r.i);
}
/* a small square icon per industry: its glyph in its stamp colour on its card colour (a cached data URL; '' before the renderer is there) */
const indIcoCache = {};
function indIcon(i){
  if (indIcoCache[i]) return indIcoCache[i];
  const d = INDUSTRIES[i] || INDUSTRIES[IND_OTHER];
  try {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
    x.fillStyle = d[5].bg; x.beginPath(); if (x.roundRect) x.roundRect(0, 0, 64, 64, 18); else x.rect(0, 0, 64, 64); x.fill();
    // the stamp colour, unless it is too close to the card colour (fitness: dark ink on a dark card): then the strip or text colour
    const lum = h => { const n = parseInt(String(h).slice(1), 16), c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
    const con = (a, b) => { const x1 = lum(a), x2 = lum(b); return (Math.max(x1, x2) + .05) / (Math.min(x1, x2) + .05); };
    x.fillStyle = x.strokeStyle = [d[6], d[5].strip, d[5].fg].find(c => /^#[0-9a-f]{6}$/i.test(c) && con(c, d[5].bg) >= 2.5) || d[5].fg;
    x.translate(12, 12); G[glyphOf(d[4])](x);
    return (indIcoCache[i] = c.toDataURL());
  } catch (e) { return ''; }
}
const indCfg = i => { const d = INDUSTRIES[i] || INDUSTRIES[0]; return {...d[5], shop:d[3], glyph:d[4], reward:T(d[7], d[8]), total:d[9], member:['Lena M.','Jonas K.','Sophie W.','David S.','Max H.'][i % 5], logo:null, stripImg:null, stamp:{...baseStamp(d[6]), shape:['round','round','badge','square'][i % 4], style:i % 3 === 2 ? 'clean' : 'ink'}}; };
const indBuf = document.createElement('canvas'); indBuf.width = 750; indBuf.height = 980;
const indCache = {};
function industryCardURL(i){ const k = L + i; if (indCache[k]) return indCache[k];
  paintApple(indBuf.getContext('2d'), indCfg(i), INDUSTRIES[i][10], null);
  const s = document.createElement('canvas'); s.width = 360; s.height = 470; const x = s.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(indBuf, 0, 0, 360, 470);
  return indCache[k] = s.toDataURL('image/webp', .9); }

/* ---------- the reward moment: gold edition card + celebration ---------- */
function burst(el, cfg, n = 70){
  if (reduce) return; const r = el.getBoundingClientRect(), cv = document.createElement('canvas'), dpr = Math.min(2, devicePixelRatio || 1);
  cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:200'; cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; document.body.appendChild(cv);
  const x = cv.getContext('2d'); x.scale(dpr, dpr); const ox = r.left + r.width / 2, oy = r.top + r.height * .4, imgs = [0, 1, 2].map(v => stampImg(cfg, v)), golds = ['#F2D27A', '#E9C46A', '#FFF1C1', '#C9971C', cfg.glow || '#EE3B1F'];
  const P = Array.from({length:n}, (_, i) => { const a = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5, v = 6 + Math.random() * 10; return {x:ox, y:oy, vx:Math.cos(a) * v, vy:Math.sin(a) * v, r:Math.random() * 6, vr:(Math.random() - .5) * .3, s:i % 4 === 0 ? 26 + Math.random() * 16 : 6 + Math.random() * 6, img:i % 4 === 0 ? imgs[i % 3] : null, c:golds[i % golds.length]}; });
  const t0 = performance.now(); const f = now => { const t = (now - t0) / 1000; x.clearRect(0, 0, innerWidth, innerHeight);
    P.forEach(p => { p.vy += .32; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.globalAlpha = Math.max(0, 1 - t / 1.9); x.translate(p.x, p.y); x.rotate(p.r);
      if (p.img) x.drawImage(p.img, -p.s / 2, -p.s / 2, p.s, p.s); else { x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); } x.restore(); });
    if (t < 2) requestAnimationFrame(f); else cv.remove(); }; requestAnimationFrame(f);
}
