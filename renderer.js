/* Shared Wallet pass renderer (same code as the homepage designer and dashboard). */
/* glyphs */
const G = {
  scissors(c){ c.lineWidth=2.8; c.lineCap='round'; c.beginPath(); c.arc(14,27,3.8,0,7); c.moveTo(29.8,27); c.arc(26,27,3.8,0,7); c.stroke();
    c.beginPath(); c.moveTo(16.6,24.2); c.lineTo(27.5,10); c.moveTo(23.4,24.2); c.lineTo(12.5,10); c.stroke(); },
  sparkle(c){ c.fill(new Path2D('M20 5C21.3 15 25 18.7 35 20 25 21.3 21.3 25 20 35 18.7 25 15 21.3 5 20 15 18.7 18.7 15 20 5Z')); c.fill(new Path2D('M31 7c.4 2.6 1.4 3.6 4 4-2.6.4-3.6 1.4-4 4-.4-2.6-1.4-3.6-4-4 2.6-.4 3.6-1.4 4-4Z')); },
  dumbbell(c){ c.fill(new Path2D('M7 14h5v12H7zM28 14h5v12h-5zM12 18.2h16v3.6H12zM3.5 16.5H7v7H3.5zM33 16.5h3.5v7H33z')); },
  cup(c){ c.fill(new Path2D('M9 15h18v7.5a8.5 8.5 0 0 1-8.5 8.5h-1A8.5 8.5 0 0 1 9 22.5z')); c.lineWidth=2.6; c.lineCap='round';
    c.beginPath(); c.moveTo(27,17); c.lineTo(29,17); c.arc(29,20.5,3.5,-Math.PI/2,Math.PI/2); c.lineTo(27,24); c.stroke();
    c.beginPath(); c.moveTo(15,6); c.quadraticCurveTo(17.5,8.5,15,11); c.moveTo(21,5); c.quadraticCurveTo(23.5,7.5,21,10); c.stroke(); },
  star(c){ c.fill(new Path2D('M20 5l4.4 9.2 10 1.3-7.4 7 1.9 9.9L20 27.6l-8.9 4.8 1.9-9.9-7.4-7 10-1.3z')); },
  heart(c){ c.fill(new Path2D('M20 33S7 25.2 7 16.2A6.8 6.8 0 0 1 20 12.4 6.8 6.8 0 0 1 33 16.2C33 25.2 20 33 20 33z')); },
  paw(c){ c.beginPath(); c.ellipse(20,26,7.5,6.2,0,0,7); c.fill(); [[10.5,17.5],[16,11.5],[24,11.5],[29.5,17.5]].forEach(([x,y]) => { c.beginPath(); c.ellipse(x,y,3.2,3.8,0,0,7); c.fill(); }); },
  croissant(c){ c.fill(new Path2D('M5 27c2-10 9-15 15-15s13 5 15 15c-3-2.5-6.5-2.5-9 0-1.2-4.5-3.6-6.5-6-6.5s-4.8 2-6 6.5c-2.5-2.5-6-2.5-9 0z')); },
  gift(c){ c.fill(new Path2D('M8 16h11v5H8zM21 16h11v5H21zM10 22.5h9V33h-9zM21 22.5h9V33h-9z')); c.lineWidth=2.4; c.lineCap='round'; c.strokeStyle = c.fillStyle;
    c.beginPath(); c.moveTo(20,15); c.bezierCurveTo(16,7,9.5,10,14,15); c.moveTo(20,15); c.bezierCurveTo(24,7,30.5,10,26,15); c.stroke(); }
};
G.fork = c => { c.lineWidth = 2.6; c.lineCap = 'round'; c.strokeStyle = c.fillStyle; c.beginPath(); [11.5, 15, 18.5].forEach(x => { c.moveTo(x, 7); c.lineTo(x, 15); }); c.stroke(); c.beginPath(); c.moveTo(11.5, 15); c.quadraticCurveTo(15, 20, 18.5, 15); c.stroke(); c.fillRect(13.7, 17, 2.6, 16); c.fill(new Path2D('M24 7c4.5 1.5 5.5 7 5.5 12H26.6V33h-2.6z')); };
G.polish = c => { c.fill(new Path2D('M16.5 5h7v9h-7z')); c.fill(new Path2D('M14 16h12a3 3 0 0 1 3 3v11a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4V19a3 3 0 0 1 3-3z')); };
G.flower = c => { for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2; c.beginPath(); c.ellipse(20 + Math.cos(a) * 8, 20 + Math.sin(a) * 8, 5.6, 8, a + Math.PI / 2, 0, 7); c.fill(); } c.beginPath(); c.arc(20, 20, 4.6, 0, 7); c.fill(); };
G.book = c => { c.fill(new Path2D('M5.5 10.5c5.2-2.3 10.2-1.6 13.3 1.6v20.2c-3.1-2.8-8.1-3.5-13.3-1.6zM34.5 10.5c-5.2-2.3-10.2-1.6-13.3 1.6v20.2c3.1-2.8 8.1-3.5 13.3-1.6z')); };
G.icecream = c => { c.fill(new Path2D('M12.5 19.5h15L20 36z')); c.beginPath(); c.arc(20, 14.5, 7.6, 0, 7); c.fill(); };
G.car = c => { c.fill(new Path2D('M5.5 25.5l3.2-8.4a3.4 3.4 0 0 1 3.2-2.2h16.2a3.4 3.4 0 0 1 3.2 2.2l3.2 8.4v4.2h-29zM11 17.8l-1.8 5h21.6l-1.8-5z')); c.beginPath(); c.arc(12, 30.5, 3.6, 0, 7); c.arc(28, 30.5, 3.6, 0, 7); c.fill(); };
G.wrench = c => { c.fill(new Path2D('M27.5 6.2a7.2 7.2 0 0 0-6.8 9.4L7.6 28.7a2.7 2.7 0 0 0 3.7 3.7l13.1-13.1a7.2 7.2 0 0 0 9.4-6.8l-4.3 4.3-4.2-1.1-1.1-4.2z')); };
G.note = c => { c.fill(new Path2D('M16.5 9.2l14-3.4v18.6a4.3 4.3 0 1 1-2.7-4V11.2l-8.6 2v14.6a4.3 4.3 0 1 1-2.7-4z')); };
G.drop = c => { c.fill(new Path2D('M20 5.5S10 17.4 10 24a10 10 0 0 0 20 0c0-6.6-10-18.5-10-18.5z')); };
G.sun = c => { c.beginPath(); c.arc(20, 20, 6.8, 0, 7); c.fill(); c.lineWidth = 2.8; c.lineCap = 'round'; c.strokeStyle = c.fillStyle; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; c.moveTo(20 + Math.cos(a) * 10.5, 20 + Math.sin(a) * 10.5); c.lineTo(20 + Math.cos(a) * 15, 20 + Math.sin(a) * 15); } c.stroke(); };
G.bolt = c => { c.fill(new Path2D('M22.5 4.5L9 22.5h9.2L16.5 35.5 31 17h-9.4z')); };
G.leaf = c => { c.fill(new Path2D('M8.5 31.5C8.5 16.5 17.5 8 33.5 6.5c0 15.5-8.5 25-24 25z')); c.lineWidth = 2.2; c.lineCap = 'round'; c.strokeStyle = c.fillStyle; c.beginPath(); c.moveTo(6.5, 34); c.lineTo(14, 26); c.stroke(); };
const GLYPHS = ['scissors','sparkle','polish','dumbbell','cup','croissant','fork','heart','paw','star','flower','book','icecream','car','wrench','note','drop','sun','bolt','leaf'];
const glyphOf = k => G[k] ? k : 'star';

/* shared renderer (homepage + dashboard) */
const grain = document.createElement('canvas'); grain.width = grain.height = 200;
{ const g = grain.getContext('2d'), d = g.createImageData(200,200), r = rng(5); for (let i = 0; i < d.data.length; i += 4) { const v = r() * 255; d.data[i] = d.data[i+1] = d.data[i+2] = v; d.data[i+3] = 255; } g.putImageData(d,0,0); }
const lum = hex => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; };
const shade = (hex, a) => { const n = parseInt(hex.slice(1), 16); const f = v => clamp(Math.round(a > 0 ? v + (255 - v) * a : v * (1 + a)), 0, 255).toString(16).padStart(2,'0'); return '#' + f(n >> 16 & 255) + f(n >> 8 & 255) + f(n & 255); };
const rot = Array.from({length: 12}, (_, i) => (rng(i + 3)() - .5) * .8);
let imgId = 0; const idOf = im => im ? (im._id || (im._id = ++imgId)) : 0;
function cover(c, im, x, y, w, h){ const s = Math.max(w / im.width, h / im.height); c.drawImage(im, x + (w - im.width * s) / 2, y + (h - im.height * s) / 2, im.width * s, im.height * s); }
function rrect(c, x, y, w, h, r){ c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function shapePath(c, shape, cx, cy, r){
  c.beginPath();
  if (shape === 'square') { const s = r * 1.62; rrect(c, cx - s/2, cy - s/2, s, s, r * .3); }
  else if (shape === 'hex') { for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 - Math.PI / 2; c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } c.closePath(); }
  else if (shape === 'badge') { const n = 18; for (let i = 0; i <= n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, rad = i % 2 ? r * .9 : r; c.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad); } c.closePath(); }
  else c.arc(cx, cy, r, 0, Math.PI * 2);
}
const stampCache = new Map();
function stampImg(cfg, v){
  const s = cfg.stamp, key = [s.src, s.text, s.shape, s.style, s.ink, cfg.glyph, idOf(cfg.logo), v].join('|');
  if (stampCache.has(key)) return stampCache.get(key);
  const S = 240, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), r = rng(97 + v * 31 + s.shape.length * 7 + s.ink.length);
  const on = lum(s.ink) > .6 ? '#141414' : '#FFFFFF';
  x.strokeStyle = x.fillStyle = s.ink;
  if (s.style === 'clean') { shapePath(x, s.shape, 120, 120, 104); x.fill(); x.fillStyle = x.strokeStyle = on; }
  else { x.lineWidth = 9; shapePath(x, s.shape, 120, 120, 102); x.stroke(); x.lineWidth = 2.5; shapePath(x, s.shape, 120, 120, 86); x.stroke(); }
  const src = s.src === 'logo' && !cfg.logo ? 'glyph' : s.src;
  if (src === 'logo') { x.save(); shapePath(x, s.shape === 'badge' ? 'round' : s.shape, 120, 120, 70); x.clip(); cover(x, cfg.logo, 50, 50, 140, 140); x.restore(); }
  else if (src === 'text') { x.font = `600 ${[96, 96, 84, 62][Math.min(3, (s.text || 'A').length)]}px "Funnel Display", Arial, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText((s.text || 'A').toUpperCase(), 120, 126); }
  else { x.save(); x.translate(58, 58); x.scale(3.1, 3.1); G[glyphOf(cfg.glyph)](x); x.restore(); }
  if (s.style !== 'clean') {
    x.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 320; i++) { x.globalAlpha = .25 + r() * .7; x.beginPath(); x.arc(r() * S, r() * S, .5 + r() * 2.2, 0, 7); x.fill(); }
    for (let i = 0; i < 6; i++) { const gx = r() * S, gy = r() * S, gr = 14 + r() * 30, g = x.createRadialGradient(gx,gy,0,gx,gy,gr); g.addColorStop(0,'rgba(0,0,0,.35)'); g.addColorStop(1,'rgba(0,0,0,0)'); x.globalAlpha = 1; x.fillStyle = g; x.fillRect(gx - gr, gy - gr, gr * 2, gr * 2); }
  }
  if (stampCache.size > 200) stampCache.clear();
  stampCache.set(key, c); return c;
}
const stripCache = new Map();
/* The stamp area: the shop's own pattern (default), one colour, a gradient, or a photo (darkened so stamps stay visible). */
function stripBG(cfg, w, h){
  const mode = cfg.stripMode || 'pattern', pa = cfg.pat == null ? null : +cfg.pat;
  const key = [cfg.strip, cfg.sfg, cfg.glyph, w, h, mode, cfg.strip2, pa].join('|'); if (stripCache.has(key)) return stripCache.get(key);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), light = lum(cfg.strip) > .55;
  if (mode === 'gradient' && /^#[0-9a-f]{6}$/i.test(cfg.strip2 || '')) { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, cfg.strip); g.addColorStop(1, cfg.strip2); x.fillStyle = g; }
  else x.fillStyle = cfg.strip;
  x.fillRect(0, 0, w, h);
  let g = x.createRadialGradient(w * .22, -h * .2, 0, w * .22, -h * .2, w * .9); g.addColorStop(0, light ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.10)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, light ? 'rgba(0,0,0,.05)' : 'rgba(0,0,0,.22)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  const alpha = mode === 'pattern' ? (pa == null ? (light ? .055 : .05) : clamp(pa, 0, .25)) : 0;
  if (alpha > 0) { x.save(); x.globalAlpha = alpha; x.fillStyle = x.strokeStyle = cfg.sfg; const step = 150;
    for (let row = -1, yy = -30; yy < h + 60; row++, yy += step * .62) for (let xx = (row % 2) * step / 2 - 40; xx < w + 60; xx += step) { x.save(); x.translate(xx, yy); x.rotate(-.22); x.scale(1.15, 1.15); G[glyphOf(cfg.glyph)](x); x.restore(); }
    x.restore(); }
  x.fillStyle = light ? 'rgba(0,0,0,.08)' : 'rgba(255,255,255,.08)'; x.fillRect(0, 0, w, 1.5); x.fillStyle = light ? 'rgba(0,0,0,.06)' : 'rgba(0,0,0,.35)'; x.fillRect(0, h - 1.5, w, 1.5);
  if (stripCache.size > 60) stripCache.clear(); stripCache.set(key, c); return c;
}
/** Paints the stamp area at (0|y) w×h: photo (with the chosen darkening) or the generated background. */
function paintStrip(c, cfg, y, w, h){
  if (cfg.stripImg && (cfg.stripMode === 'photo' || cfg.stripMode == null)) { cover(c, cfg.stripImg, 0, y, w, h); c.fillStyle = `rgba(0,0,0,${cfg.dim == null ? .42 : clamp(+cfg.dim, 0, .85)})`; c.fillRect(0, y, w, h); }
  else c.drawImage(stripBG(cfg, w, h), 0, y);
}
function slots(total, x0, y0, w, h){ const cols = Math.ceil(total / 2), cell = w / cols, d = Math.min(cell * .78, h * .42), off = total % 2 ? cell / 2 : 0;
  return i => ({x: x0 + cell * ((i < cols ? i : i - cols) + .5) + (i < cols ? 0 : off), y: y0 + h * (i < cols ? .27 : .73), r: d / 2}); }
/** the halfway bonus slot (0-based), or -1: settings.card.mid = {on, at} */
function midIndex(cfg){ const m = cfg && cfg.mid, t = cfg ? cfg.total : 0; if (!m || !m.on || t < 4) return -1; const at = Math.max(2, Math.min(t - 1, Math.round(+m.at || Math.floor(t / 2)))); return at - 1; }
/* a small round badge with a gift, at the top right of the halfway slot (it stays when the slot is stamped) */
function midBadge(c, p, fill, ink){ const r = p.r * .4, x = p.x + p.r * .74, y = p.y - p.r * .74, k = r * 1.25 / 40;
  c.save(); c.globalAlpha = 1; c.shadowColor = 'rgba(0,0,0,.22)'; c.shadowBlur = r * .6; c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore();
  c.save(); c.fillStyle = c.strokeStyle = ink; c.translate(x - 20 * k, y - 20.5 * k); c.scale(k, k); G.gift(c); c.restore(); }
function drawStamps(c, cfg, have, anim, pos, sfg){
  const total = cfg.total, mi = midIndex(cfg), mFill = (cfg.stamp && cfg.stamp.ink) || cfg.glow || sfg, mInk = lum(mFill) > .55 ? '#141414' : '#FFFFFF';
  for (let i = 0; i < total; i++) {
    const p = pos(i), last = i === total - 1, mid = i === mi;
    if (i < have && !(anim && anim.i === i)) { const im = stampImg(cfg, i % 3), d = p.r * 2.1; c.save(); c.globalAlpha = .95; c.translate(p.x, p.y); c.rotate(cfg.stamp.style === 'clean' ? 0 : rot[i]); c.drawImage(im, -d/2, -d/2, d, d); c.restore(); }
    else if (!(anim && anim.i === i)) {
      c.save(); c.strokeStyle = c.fillStyle = sfg;
      shapePath(c, cfg.stamp.shape, p.x, p.y, p.r * .92); c.globalAlpha = last ? .12 : .08; c.fill();
      c.globalAlpha = last ? .8 : .22; c.lineWidth = last ? 3 : 2; c.stroke();
      if (mid) { c.globalAlpha = .5; c.lineWidth = 2.5; c.stroke(); c.globalAlpha = .6; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `600 ${Math.round(p.r * .52)}px "Geist", Arial, sans-serif`; setLS(c, '0px'); c.fillText(String(i + 1), p.x, p.y + 1); }
      else if (!last) { c.globalAlpha = .34; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `500 ${Math.round(p.r * .52)}px "Geist", Arial, sans-serif`; setLS(c, '0px'); c.fillText(String(i + 1), p.x, p.y + 1); }
      if (last && cfg.stamp.reward !== 'same') { c.globalAlpha = .75; const k = p.r / 34; c.translate(p.x - 20 * k, p.y - 20 * k); c.scale(k, k); G[cfg.stamp.reward === 'star' ? 'star' : 'gift'](c); }
      else if (last) { c.globalAlpha = .35; const im = stampImg(cfg, 0), d = p.r * 1.6; c.drawImage(im, p.x - d/2, p.y - d/2, d, d); }
      c.restore();
    }
    if (mid) midBadge(c, p, mFill, mInk);
  }
  if (anim) { const t = anim.t, p = pos(anim.i), im = stampImg(cfg, anim.i % 3), sc = 1 + (1 - t) * .45, d = p.r * 2.1 * sc;
    c.save(); c.globalAlpha = Math.min(1, t * 1.6) * .95; c.translate(p.x, p.y); c.rotate(cfg.stamp.style === 'clean' ? 0 : rot[anim.i]); c.drawImage(im, -d/2, -d/2, d, d); c.restore();
    c.save(); c.strokeStyle = cfg.stamp.ink; c.globalAlpha = (1 - t) * .5; c.lineWidth = 4; c.beginPath(); c.arc(p.x, p.y, p.r * (1 + t * .6), 0, 7); c.stroke(); c.restore(); }
}
function drawQR(c, x, y, size, seed){
  const n = 21, m = size / n, r = rng(seed); c.fillStyle = '#000';
  const inF = (a, b, i, j) => i >= a && i < a + 7 && j >= b && j < b + 7;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { if (inF(0,0,i,j) || inF(14,0,i,j) || inF(0,14,i,j)) continue; if (r() > .5) c.fillRect(x + i * m, y + j * m, m + .3, m + .3); }
  [[0,0],[14,0],[0,14]].forEach(([a,b]) => { c.fillStyle = '#000'; c.fillRect(x + a*m, y + b*m, 7*m, 7*m); c.fillStyle = '#fff'; c.fillRect(x + (a+1)*m, y + (b+1)*m, 5*m, 5*m); c.fillStyle = '#000'; c.fillRect(x + (a+2)*m, y + (b+2)*m, 3*m, 3*m); });
}
function drawLogoMark(c, cfg, x, y, s, round){
  c.save();
  if (cfg.logo) { c.beginPath(); if (round) c.arc(x + s/2, y + s/2, s/2, 0, 7); else rrect(c, x, y, s, s, s * .22); c.clip(); cover(c, cfg.logo, x, y, s, s); }
  else if (round) { c.fillStyle = cfg.fg; c.beginPath(); c.arc(x + s/2, y + s/2, s/2, 0, 7); c.fill(); c.fillStyle = c.strokeStyle = cfg.bg; const k = s / 56; c.translate(x + s/2 - 20 * k, y + s/2 - 20 * k); c.scale(k, k); G[glyphOf(cfg.glyph)](c); }
  else { c.fillStyle = c.strokeStyle = cfg.fg; const k = s / 40; c.translate(x, y); c.scale(k, k); G[glyphOf(cfg.glyph)](c); }
  c.restore();
}
const LBL = () => ({stamps:T('STEMPEL','STAMPS'), reward:T('BELOHNUNG','REWARD'), member:T('MITGLIED','MEMBER'), no:T('Kundennr.','Member no.'), program:T('Stammkunden-Karte','Loyalty card'), left:T('NOCH','TO GO'), status:T('STATUS','STATUS')});
function textFit(c, str, max){ let s = str; while (c.measureText(s).width > max && s.length > 3) s = s.slice(0, -2) + '…'; return s; }
const setLS = (c, v) => { try { c.letterSpacing = v; } catch(e){} };
/* Apple Wallet store card: logo + logo text, header field, strip with stamps, secondary fields, barcode */
function paintApple(c, cfg, have, anim){
  const W = 750, H = 980, lb = LBL(), labelC = /^#[0-9a-f]{6}$/i.test(cfg.label || '') ? cfg.label : cfg.fg + 'A6';
  c.clearRect(0,0,W,H); c.fillStyle = cfg.bg; c.fillRect(0,0,W,H);
  drawLogoMark(c, cfg, 32, 30, 58, false);
  c.fillStyle = cfg.fg; c.textBaseline = 'alphabetic'; c.textAlign = 'left'; c.font = '600 32px "Geist", Arial, sans-serif'; setLS(c, '0px');
  c.fillText(textFit(c, cfg.shop || T('Dein Laden','Your shop'), 430), 108, 71);
  c.textAlign = 'right'; c.font = '600 18px "Geist", Arial, sans-serif'; setLS(c, '1px'); c.fillStyle = labelC; c.fillText(lb.stamps, 718, 48);
  c.font = '500 36px "Geist", Arial, sans-serif'; setLS(c, '0px'); c.fillStyle = cfg.fg; c.fillText(`${have}/${cfg.total}`, 718, 88);
  const sy = 118, sh = 292;
  c.save(); c.beginPath(); c.rect(0, sy, W, sh); c.clip();
  paintStrip(c, cfg, sy, W, sh); c.restore();
  drawStamps(c, cfg, have, anim, slots(cfg.total, 30, sy, 690, sh), cfg.sfg);
  const full = have >= cfg.total, left = cfg.total - have;
  c.font = '600 18px "Geist", Arial, sans-serif'; setLS(c, '1px'); c.fillStyle = labelC;
  c.textAlign = 'left'; c.fillText(lb.reward, 32, 462); c.fillText(full ? lb.status : lb.left, 418, 462);
  c.textAlign = 'right'; c.fillText(lb.member, 718, 462);
  setLS(c, '0px'); c.font = '500 30px "Geist", Arial, sans-serif'; c.fillStyle = cfg.fg; c.textAlign = 'left';
  c.fillText(textFit(c, cfg.reward, 360), 32, 502);
  { const mem = textFit(c, cfg.member || 'Lena M.', 150), room = 300 - c.measureText(mem).width - 18;   // longer phrasings (ru: "Визитов: 9") never run into the name
    const lt = full ? T('Bereit ✓', 'Ready ✓') : (left === 1 ? T('1 Besuch', '1 visit') : TF('{0} Besuche', '{0} visits', [left]));
    for (let px = 30; px > 20 && c.measureText(lt).width > room; px -= 1) c.font = `500 ${px - 1}px "Geist", Arial, sans-serif`;   // shrink, never cut: the number must stay
    c.fillText(lt, 418, 502); c.font = '500 30px "Geist", Arial, sans-serif';
    c.textAlign = 'right'; c.fillText(mem, 718, 502); }
  c.fillStyle = '#FFFFFF'; c.beginPath(); rrect(c, 233, 556, 284, 318, 20); c.fill();
  drawQR(c, 255, 578, 240, 11 + (cfg.shop || '').length);
  c.fillStyle = '#6B6B70'; c.textAlign = 'center'; c.font = '500 19px "Geist", Arial, sans-serif'; { const no = cfg.serial != null ? cfg.serial : '48217'; if (no) c.fillText(`${lb.no} ${no}`, W / 2, 850); }
}
/* Google Wallet loyalty: header, program name, fields, barcode, hero image at the bottom */
function paintGoogle(c, cfg, have, anim){
  const W = 750, H = 980, lb = LBL();
  c.clearRect(0,0,W,H); c.fillStyle = cfg.bg; c.fillRect(0,0,W,H);
  drawLogoMark(c, cfg, 40, 36, 60, true);
  c.fillStyle = cfg.fg; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.font = '500 28px "Geist", Arial, sans-serif'; setLS(c, '0px'); c.fillText(textFit(c, cfg.shop || T('Dein Laden','Your shop'), 560), 122, 76);
  c.font = '400 46px "Geist", Arial, sans-serif'; c.fillText(lb.program, 40, 176);
  c.fillStyle = cfg.fg + 'B3'; c.font = '500 19px "Geist", Arial, sans-serif'; c.fillText(lb.stamps, 40, 236); c.fillText(lb.reward, 300, 236);
  c.fillStyle = cfg.fg; c.font = '400 30px "Geist", Arial, sans-serif'; c.fillText(`${have}/${cfg.total}`, 40, 276); c.fillText(textFit(c, cfg.reward, 410), 300, 276);
  c.fillStyle = '#FFFFFF'; c.beginPath(); rrect(c, 245, 318, 260, 260, 22); c.fill();
  drawQR(c, 265, 338, 220, 11 + (cfg.shop || '').length);
  c.fillStyle = cfg.fg + 'B3'; c.textAlign = 'center'; c.font = '400 20px "Geist", Arial, sans-serif'; { const no = cfg.serial != null ? cfg.serial : '48217'; if (no) c.fillText(no, W/2, 616); }
  const hy = 690, hh = H - hy; c.save(); c.beginPath(); c.rect(0, hy, W, hh); c.clip();
  paintStrip(c, cfg, hy, W, hh); c.restore();
  drawStamps(c, cfg, have, anim, slots(cfg.total, 30, hy, 690, hh), cfg.sfg);
}
function iconURL(cfg){ const c = document.createElement('canvas'); c.width = c.height = 120; const x = c.getContext('2d');
  x.fillStyle = cfg.bg; x.fillRect(0,0,120,120);
  if (cfg.logo) cover(x, cfg.logo, 0, 0, 120, 120); else { x.fillStyle = x.strokeStyle = cfg.fg; x.translate(22, 22); x.scale(1.9, 1.9); G[glyphOf(cfg.glyph)](x); }
  return c.toDataURL(); }

/* palettes + presets */
const PAL = [
  {bg:'#17171A', fg:'#F3F1EC', strip:'#232327', sfg:'#F3F1EC'}, {bg:'#F6E3DC', fg:'#3B1626', strip:'#EBCDC3', sfg:'#3B1626'},
  {bg:'#101010', fg:'#F2F2F2', strip:'#D2FB3C', sfg:'#101010'}, {bg:'#2340D6', fg:'#F1F3FF', strip:'#1A31B0', sfg:'#F1F3FF'},
  {bg:'#0F3B2E', fg:'#F2EBD9', strip:'#16513F', sfg:'#F2EBD9'}, {bg:'#F7F6F2', fg:'#161616', strip:'#ECE9E1', sfg:'#161616'},
  {bg:'#2A1458', fg:'#F5F3FF', strip:'#3B1D7A', sfg:'#F5F3FF'}, {bg:'#FF5A36', fg:'#1A0B06', strip:'#FF7B5C', sfg:'#1A0B06'}];
const INKS = ['#EE3B1F','#C8102E','#86204C','#2340D6','#0F7B5F','#E8B84A','#141414','#FFFFFF'];
const PRESETS = [
  {label:R('Barber','Barber'), shop:'Northside Barbers', reward:R('Gratis-Schnitt','Free haircut'), glyph:'scissors', pal:0, ink:'#EE3B1F', total:10, glow:'#EE3B1F'},
  {label:R('Beauty','Beauty'), shop:'Glow Studio', reward:R('Gratis-Behandlung','Free treatment'), glyph:'sparkle', pal:1, ink:'#86204C', total:8, glow:'#E58FA8'},
  {label:R('Fitness','Fitness'), shop:'Iron Hall Gym', reward:R('Gratis-PT-Stunde','Free PT session'), glyph:'dumbbell', pal:2, ink:'#141414', total:10, glow:'#A3D11B'},
  {label:R('Café','Café'), shop:'Copper Cup Coffee', reward:R('Gratis-Melange','Free coffee'), glyph:'cup', pal:3, ink:'#FFFFFF', total:10, glow:'#3D5CFF'},
  {label:R('Bäckerei','Bakery'), shop:'Golden Crust Bakery', reward:R('Gratis-Croissant','Free croissant'), glyph:'croissant', pal:5, ink:'#C8102E', total:8, glow:'#E8B84A'},
  {label:R('Hundesalon','Dog groomer'), shop:'Happy Paws Grooming', reward:R('Gratis-Bad','Free bath'), glyph:'paw', pal:4, ink:'#E8B84A', total:6, glow:'#2F9E73'},
  {label:R('Restaurant','Restaurant'), shop:'Olive Tree Kitchen', reward:R('Gratis-Dessert','Free dessert'), glyph:'fork', pal:7, ink:'#1A0B06', total:8, glow:'#FF5A36'},
  {label:R('Nagelstudio','Nail studio'), shop:'Lumi Nail Bar', reward:R('Gratis-Maniküre','Free manicure'), glyph:'polish', pal:6, ink:'#F5F3FF', total:8, glow:'#8B5CF6'},
];
const baseStamp = ink => ({src:'glyph', text:'BO', shape:'round', style:'ink', ink, reward:'gift'});
