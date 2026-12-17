/* regularcards shared shell: language, theme, nav, helpers. Loaded before renderer.js and the page script. */
const store = { get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set(k, v){ try { localStorage.setItem(k, v); } catch(e){} } };
const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/* languages: German is the source text and the key of every translation. Dictionaries: i18n/<code>.js (window.RC_I18N).
   English is the main language: the website lives at / in English, at /de in German, at /<code> in the others (legal texts: German at /impressum …). */
const LANGS = {de:'Deutsch', en:'English', fr:'Français', it:'Italiano', es:'Español', pt:'Português', nl:'Nederlands', pl:'Polski', cs:'Čeština', sk:'Slovenčina', hu:'Magyar', hr:'Hrvatski', sl:'Slovenščina', ro:'Română', tr:'Türkçe', ru:'Русский'};
const LOCALES = {de:'de-AT', en:'en-GB', fr:'fr-FR', it:'it-IT', es:'es-ES', pt:'pt-PT', nl:'nl-NL', pl:'pl-PL', cs:'cs-CZ', sk:'sk-SK', hu:'hu-HU', hr:'hr-HR', sl:'sl-SI', ro:'ro-RO', tr:'tr-TR', ru:'ru-RU'};
const AVAIL = ["de", "en", "fr", "it", "es", "pt", "nl", "pl", "cs", "sk", "hu", "hr", "sl", "ro", "tr", "ru"];
const i18nKey = s => String(s).replace(/\s+/g, ' ').trim();
let I18N = window.RC_I18N || {};
const ROOT_LANG = window.RC_ROOT || 'en', LEGAL_PAGES = ['impressum', 'datenschutz', 'agb', 'avv'];
let L = (() => { const w = window.RC_LANG, s = store.get('stamm-lang'); return w && AVAIL.includes(w) ? w : s && AVAIL.includes(s) ? s : 'en'; })();
const T = (de, en) => L === 'de' ? de : L === 'en' ? en : (I18N[i18nKey(de)] ?? en);
const TF = (de, en, a) => T(de, en).replace(/\{(\d+)\}/g, (m, i) => a[+i] ?? '');
const R = (de, en) => new Proxy({de, en}, {get: (o, k) => typeof k === 'string' && k !== 'de' && k !== 'en' && LANGS[k] ? T(o.de, o.en) : o[k]});
const LOC = () => LOCALES[L] || 'de-AT';
const fmt = n => Math.round(n).toLocaleString(LOC());
const QUOTE = () => ['de','pl','cs','sk','hu','hr','sl','ro'].includes(L) ? ['„', '“'] : L === 'fr' ? ['« ', ' »'] : L === 'ru' ? ['«', '»'] : ['“', '”'];
const i18nMulti = () => !!document.querySelector('meta[name="rc-multi"]');
const i18nBase = () => { const m = document.querySelector('meta[name="rc-base"]'); return m ? m.content : ''; };
function loadDict(l){ return new Promise(res => { if (l === 'de' || l === 'en') { I18N = {}; return res(); }
  const s = document.createElement('script'); s.src = i18nBase() + 'i18n/' + l + '.js'; s.onload = () => { I18N = window.RC_I18N || {}; res(); }; s.onerror = () => { I18N = {}; res(); }; document.head.appendChild(s); }); }
function langPath(l){ const alt = document.querySelector(`link[rel="alternate"][hreflang="${l}"]`);  // each language has its own page addresses (/fr/tarifs)
  if (alt) { try { return new URL(alt.href).pathname.replace(/(.)\/$/, '$1') + location.search + location.hash; } catch(e){} }
  let p = location.pathname.replace(/^\/(de|en|fr|it|es|pt|nl|pl|cs|sk|hu|hr|sl|ro|tr|ru)(?=\/|$)/, '') || '/';
  if (LEGAL_PAGES.includes(p.slice(1))) return (l === 'de' ? '' : '/' + l) + p + location.search + location.hash;   // legal texts: German original at /impressum
  return (l === ROOT_LANG ? '' : '/' + l) + (p === '/' && l !== ROOT_LANG ? '' : p) + location.search + location.hash; }
function cleanLinks(){ if (!i18nMulti()) return; const pre = L === ROOT_LANG ? '' : '/' + L;
  document.querySelectorAll('a[href*=".html"]').forEach(a => { const m = a.getAttribute('href').match(/^([a-z0-9-]+)\.html(#.*)?$/); if (!m) return;
    const to = m[1] === 'index' ? (pre || '/') : LEGAL_PAGES.includes(m[1]) ? (L === 'de' ? '' : '/' + L) + '/' + m[1] : pre + '/' + ((window.RC_SLUGS || {})[m[1]] || m[1]);
    a.setAttribute('href', to + (m[2] || '')); }); }
function i18nApply(){
  document.documentElement.lang = L;
  document.querySelectorAll('[data-en]').forEach(el => { if (el.dataset.de === undefined) el.dataset.de = el.innerHTML; el.innerHTML = T(el.dataset.de, el.dataset.en); });
  document.querySelectorAll('[data-en-ph]').forEach(el => { if (el.dataset.dePh === undefined) el.dataset.dePh = el.placeholder; el.placeholder = T(el.dataset.dePh, el.dataset.enPh); });
  cleanLinks();
  fitNav();
  const lb = $('langBtn'); if (lb) { lb.textContent = L.toUpperCase(); lb.setAttribute('aria-label', T('Sprache wählen', 'Choose language') + ' · ' + LANGS[L]); }
}
function setLang(l, remember = true){ if (!AVAIL.includes(l)) return;
  if (remember) { store.set('stamm-lang', l); try { document.cookie = 'rc-lang=' + l + ';path=/;max-age=31536000;samesite=lax'; } catch(e){} }
  if (i18nMulti()) { if (l !== L) location.href = langPath(l); return; }
  loadDict(l).then(() => { L = l; applyStatic(); onLang.forEach(f => f()); }); }
function langMenu(){ const btn = $('langBtn'); if (!btn || btn.dataset.menu) return; btn.dataset.menu = '1';
  const m = document.createElement('div'); m.className = 'lmenu'; m.setAttribute('role', 'menu');
  m.innerHTML = Object.entries(LANGS).filter(([k]) => AVAIL.includes(k)).map(([k, n]) => `<button type="button" role="menuitemradio" aria-checked="${k === L}" data-l="${k}"><span>${n}</span><b>${k.toUpperCase()}</b></button>`).join('');
  document.body.appendChild(m);
  const place = () => { const r = btn.getBoundingClientRect(); m.style.top = (r.bottom + 8) + 'px'; m.style.left = Math.max(10, Math.min(innerWidth - m.offsetWidth - 10, r.right - m.offsetWidth)) + 'px'; };
  const open = o => { m.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); if (o) { m.querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', b.dataset.l === L)); place(); } };
  btn.setAttribute('aria-haspopup', 'menu'); btn.setAttribute('aria-expanded', 'false');
  btn.onclick = e => { e.stopPropagation(); open(!m.classList.contains('open')); };
  m.onclick = e => { const b = e.target.closest('button'); if (b) { open(false); setLang(b.dataset.l); } };
  addEventListener('click', e => { if (!m.contains(e.target)) open(false); }); addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
  addEventListener('resize', () => m.classList.contains('open') && place()); addEventListener('scroll', () => m.classList.contains('open') && place(), {passive:true}); }
function fitNav(){ const n = $('nav'), nl = $('nlinks'); if (!n || !nl) return; const a = [...nl.querySelectorAll('a')];
  const pa = nl.querySelector('a[data-de="Partner"]'), hide = [a[1], $('kbd'), pa, a[3], a[2]].filter((x, i, l) => x && l.indexOf(x) === i).filter(Boolean); hide.forEach(e => e.classList.remove('nfit'));
  const over = () => { const r = n.getBoundingClientRect(); return [...n.children].some(c => c.getBoundingClientRect().right > r.right - 2); };
  for (const e of hide) { if (!over()) break; e.classList.add('nfit'); } }
addEventListener('resize', () => fitNav()); addEventListener('load', () => { fitNav(); const n = $('nav'); if (n && window.MutationObserver) new MutationObserver(() => { fitNav(); setTimeout(fitNav, 500); }).observe(n, {attributes: true, attributeFilter: ['class']}); }); if (document.fonts) document.fonts.ready.then(() => fitNav());
/* Language hint: a visitor whose browser speaks another of our languages (and who hasn't chosen one) gets a one-tap switch.
   No automatic redirect here on purpose: search engines must always see the page in its own language. */
function langHint(){ if (!i18nMulti() || store.get('stamm-lang') || /(?:^|; )rc-lang=/.test(document.cookie)) return;
  const pick = (navigator.languages || [navigator.language || '']).map(x => String(x).slice(0, 2).toLowerCase()).find(x => AVAIL.includes(x));
  if (!pick || pick === L || store.get('rc-hint-off')) return;
  const st = document.createElement('style'); st.textContent = '.lhint{position:fixed;z-index:90;right:16px;top:78px;display:flex;align-items:center;gap:4px;padding:5px 5px 5px 14px;border-radius:999px;background:var(--tx);color:var(--bg);font:500 14px/1 var(--f-b);box-shadow:0 10px 30px -10px rgba(0,0,0,.45);animation:lhin .4s both}.lhint a{color:inherit;text-decoration:none;display:flex;align-items:center;gap:8px;padding:6px 4px}.lhint button{width:30px;height:30px;border:0;border-radius:50%;background:transparent;color:inherit;cursor:pointer;opacity:.6;font-size:15px}.lhint button:hover{opacity:1}@keyframes lhin{from{opacity:0;transform:translateY(-8px)}}';
  document.head.appendChild(st);
  const d = document.createElement('div'); d.className = 'lhint'; d.setAttribute('lang', pick);
  d.innerHTML = `<a href="${langPath(pick)}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18"/></svg>${LANGS[pick]} →</a><button type="button" aria-label="✕">✕</button>`;
  d.querySelector('a').onclick = () => { store.set('stamm-lang', pick); try { document.cookie = 'rc-lang=' + pick + ';path=/;max-age=31536000;samesite=lax'; } catch(e){} };
  d.querySelector('button').onclick = () => { store.set('rc-hint-off', '1'); d.remove(); };
  document.body.appendChild(d); }
function i18nInit(){ langMenu(); langHint();
  // the language of the website pages a visitor reads: the signup, login and dashboard open in it (cookie until the browser closes)
  if (i18nMulti()) { try { document.cookie = 'rc-site=' + L + ';path=/;samesite=lax'; } catch(e){} }
  // app pages without their own language: an own choice, else the website language just read, else the browser (the dashboard decides itself after sign-in)
  if (!store.get('stamm-lang') && !window.RC_LANG && !i18nMulti() && !/^\/dashboard/.test(location.pathname)) { const site = (document.cookie.match(/(?:^|; )rc-site=([a-z]{2})/) || [])[1];
    const pick = site && AVAIL.includes(site) ? site : (navigator.languages || [navigator.language || 'en']).map(x => String(x).slice(0, 2).toLowerCase()).find(x => AVAIL.includes(x)); if (pick && pick !== L) return setLang(pick, false); }
  if (L !== 'de' && L !== 'en' && !Object.keys(I18N).length) loadDict(L).then(() => { applyStatic(); onLang.forEach(f => f()); }); }
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const onLang = [];

function roll(el, str){
  str = String(str); const cur = el.dataset.v || '';
  if (cur.length !== str.length || cur.replace(/\d/g,'0') !== str.replace(/\d/g,'0')) {
    el.innerHTML = [...str].map(ch => /\d/.test(ch) ? `<span class="rl-d"><span class="rl-s">${[...'0123456789'].map(d=>`<span>${d}</span>`).join('')}</span></span>` : `<span>${ch}</span>`).join('');
    el.offsetWidth;
  }
  el.dataset.v = str; const strips = el.querySelectorAll('.rl-s'); let k = 0;
  [...str].forEach(ch => { if (/\d/.test(ch)) { const s = strips[k], d = Number(ch); s.style.transform = `translateY(${-d}em)`; const fs = parseFloat(getComputedStyle(s).fontSize) || 16, w = s.children[d].getBoundingClientRect().width; if (w) s.parentElement.style.width = (w / fs) + 'em'; k++; } });
}
function segment(el, items, onPick, start = 0){
  const thumb = el.querySelector('.thumb'); let cur = start; const btns = [];
  const set = i => { cur = i; btns.forEach((b, j) => b.setAttribute('aria-selected', i === j)); const b = btns[i]; if (!b) return; thumb.style.width = b.offsetWidth + 'px'; thumb.style.transform = `translateX(${b.offsetLeft}px)`; };
  const build = () => { btns.forEach(b => b.remove()); btns.length = 0;
    (typeof items === 'function' ? items() : items).forEach((it, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role','tab'); b.innerHTML = it; b.onclick = () => { set(i); onPick(i); }; el.appendChild(b); btns.push(b); }); set(cur); };
  build(); if (typeof items === 'function') onLang.push(build);
  addEventListener('resize', () => set(cur));
  return {set, sync: () => set(cur), get i(){ return cur; }};
}
function applyStatic(){ i18nApply(); }
function faqList(el, items){
  let open = 0;
  const render = () => { el.innerHTML = '';
    items.forEach(([q, a], i) => { const d = document.createElement('div'); d.className = 'qa' + (i === open ? ' open' : '');
      d.innerHTML = `<button type="button" aria-expanded="${i === open}"><span></span><span class="pm"></span></button><div class="ans" role="region"><div><p></p></div></div>`;
      d.querySelector('button span').textContent = q[L]; d.querySelector('p').textContent = a[L];
      d.querySelector('button').onclick = () => { const o = !d.classList.contains('open'); el.querySelectorAll('.qa').forEach(x => { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded','false'); });
        open = o ? i : -1; if (o) { d.classList.add('open'); d.querySelector('button').setAttribute('aria-expanded','true'); } };
      el.appendChild(d); }); };
  render(); onLang.push(render);
}
function boot(){
  const saved = store.get('stamm-theme'); if (saved) document.documentElement.dataset.theme = saved;
  const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
  const tb = $('themeBtn'); if (tb) tb.onclick = () => { const n = isDark() ? 'light' : 'dark'; document.documentElement.dataset.theme = n; store.set('stamm-theme', n); onTheme.forEach(f => f()); };
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => onTheme.forEach(f => f()));
{ const mb = $('menuBtn'), ms = $('msheet'); if (mb && ms) { const set = o => { mb.setAttribute('aria-expanded', o); ms.classList.toggle('open', o); document.body.classList.toggle('menu-open', o); };
  mb.onclick = () => set(mb.getAttribute('aria-expanded') !== 'true'); ms.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false))); addEventListener('keydown', e => { if (e.key === 'Escape') set(false); }); } }
const cmpLabels = () => { const hs = [...document.querySelectorAll('.cmp thead th')].map(t => t.textContent); document.querySelectorAll('.cmp tbody tr').forEach(tr => [...tr.children].forEach((td, i) => td.dataset.l = hs[i] || '')); };
cmpLabels(); onLang.push(cmpLabels);
  const nav = $('nav'), prog = $('prog'), nhl = $('nhl'), mcta = $('mcta');
  if ($('nlinks')) { $('nlinks').querySelectorAll('a').forEach(a => a.addEventListener('pointerenter', () => { nhl.style.opacity = 1; nhl.style.width = a.offsetWidth + 'px'; nhl.style.transform = `translateX(${a.offsetLeft}px)`; }));
    $('nlinks').addEventListener('pointerleave', () => nhl.style.opacity = 0); }
  const onScroll = () => { const y = scrollY; nav && nav.classList.toggle('scrolled', y > 40);
    if (prog) prog.style.transform = `scaleX(${clamp(y / Math.max(1, document.documentElement.scrollHeight - innerHeight), 0, 1)})`;
    if (mcta) mcta.classList.toggle('show', y > 500); };
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
  document.querySelectorAll('.mag').forEach(b => { const lbl = b.querySelector('.lbl');
    b.addEventListener('pointermove', e => { if (!fine || reduce) return; const r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width/2), dy = e.clientY - (r.top + r.height/2);
      b.style.transform = `translate(${dx * .18}px, ${dy * .28}px)`; if (lbl) lbl.style.transform = `translate(${dx * .08}px, ${dy * .1}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; if (lbl) lbl.style.transform = ''; }); });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
  document.querySelectorAll('.tile,.spot').forEach(t => t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(); t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px'); }));
  applyStatic(); onLang.forEach(f => f()); i18nInit();
  if (document.fonts) document.fonts.ready.then(() => onLang.forEach(f => f()));
}
const onTheme = [];
const cssVar = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
