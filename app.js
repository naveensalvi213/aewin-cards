/* Aewin Automates dashboard prototype: state, shell, overview, customers, stamping.
   The card, stamps and station use the same renderer as the website, so what the site promises is what the product shows. */
const KEY = 'stamm-demo-v3';
const ICON = {
  home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z', users:'M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M21 19v-1a4 4 0 0 0-3-3.9M15.5 3.2a3.5 3.5 0 0 1 0 6.6',
  card:'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M7 15h4', page:'M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM14 2v6h6M8 13h8M8 17h5',
  send:'M22 2L11 13M22 2l-7 20-4-9-9-4z', qr:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM18 18h3v3h-3zM14 20h2M20 14v2', layers:'M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
  gift:'M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z', pin:'M12 22s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
  team:'M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0', msg:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', more:'M5 12h.01M12 12h.01M19 12h.01',
  gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.8 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 3.1V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z'
};
const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${k === 'more' ? 3.4 : 1.8}" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[k]}"/></svg>`;
const AVC = ['#2340D6','#EE3B1F','#0F7B5F','#86204C','#E8B84A','#6366F1','#14B8A6','#F472B6','#475569','#A16207'];
const FIRST = ['Anna','Lena','David','Sophie','Max','Jonas','Laura','Felix','Hannah','Lukas','Sarah','Paul','Julia','Elias','Lea','Tobias','Marie','Simon','Nina','Florian','Katharina','Moritz','Theresa','Jakob','Emma','Fabian','Lisa','Matthias','Valentina','Stefan'];
const LAST = 'MPSWHKRBGFLTNZEA';
const dayMs = 864e5;

/* ---------- state ---------- */
function freshState(){
  const r = rng(42), p = PRESETS[0];
  const customers = Array.from({length:64}, (_, i) => { const visits = 1 + Math.floor(Math.pow(r(), 1.6) * 34), rhythm = 18 + Math.floor(r() * 26);
    const last = r() < .22 ? Math.floor(rhythm * (1.5 + r() * 1.5)) : Math.floor(r() * rhythm * 1.1);
    return {id:i + 1, name:FIRST[i % FIRST.length] + ' ' + LAST[Math.floor(r() * LAST.length)] + '.', col:AVC[i % AVC.length], visits, stamps:visits % 10, rhythm, last,
      spent:Math.round(visits * (28 + r() * 14)), bday:1 + Math.floor(r() * 12), loc:Math.floor(r() * 3), refs:r() < .15 ? 1 + Math.floor(r() * 4) : 0, joined:visits * rhythm + Math.floor(r() * 40), contacted:false, stampedAt:0}; });
  return {
    loc:0, period:1,
    card:{preset:0, shop:p.shop, bg:PAL[p.pal].bg, fg:PAL[p.pal].fg, strip:PAL[p.pal].strip, sfg:PAL[p.pal].sfg, glow:p.glow, total:10, reward:p.reward.de, rewardEn:p.reward.en, glyph:p.glyph, stamp:baseStamp(p.ink), logo:null, mid:{on:true, at:5, gift:'Gratis-Bartöl', giftEn:'Free beard oil'}},
    signup:{title:'Willkommen bei Northside Barbers', text:'Hol dir deine Stempelkarte. Der erste Stempel geht auf uns.', welcome:true, birthday:true, email:true, phone:false, hours:'Di–Fr 9–19 · Sa 9–15', addr:'Ottakringer Str. 54, 1160 Wien', insta:'@northside.barbers', whiteLabel:true, domain:'karte.northside-barbers.at'},
    program:{mode:'visit', per:10, cooldown:24, packs:[{name:'10er-Block Bartpflege', size:10, price:180}], tiers:true, silver:10, gold:20, perkSilver:'Gratis-Getränk', perkGold:'10 % auf jeden Besuch'},
    referral:{on:true, bonus:2, invites:214, newc:37},
    autos:{winback:true, birthday:true, review:true, referral:true, nearby:true, weekly:true},
    camps:[{id:1, name:'Doppelstempel-Montag', t:2, a:0, r:0, status:'live', sent:612, back:58}],
    locations:[{name:'Wien 7, Neubau', addr:'Neubaugasse 12', visits:142, nearby:true, text:'Du bist gleich bei uns. Noch {n} Stempel bis {reward}.'},
               {name:'Wien 16, Ottakring', addr:'Ottakringer Str. 54', visits:98, nearby:true, text:'Kurz vorbeischauen? Noch {n} Stempel bis {reward}.'},
               {name:'Linz, Landstraße', addr:'Landstraße 31', visits:76, nearby:false, text:'Noch {n} Stempel bis {reward}.'}],
    team:[{name:'Mira K.', role:'manager', loc:0, signups:38, seen:0},{name:'Tom R.', role:'staff', loc:1, signups:26, seen:1, perms:{redeem:true, passes:true, bonus:true}},{name:'Ali S.', role:'staff', loc:2, signups:17, seen:3, perms:{redeem:true, passes:true}},{name:'Loris R.', role:'owner', loc:-1, signups:9, seen:0}],
    feedback:[{name:'Sophie W.', stars:3, text:'Die Wartezeit war heute etwas lang, sonst top.', d:0, done:false},{name:'Felix B.', stars:5, text:'Bester Fade in Wien. Danke Mira!', d:1, done:false},{name:'Julia H.', stars:2, text:'Termin wurde vergessen, musste 20 Minuten warten.', d:3, done:false},{name:'Paul G.', stars:5, text:'Immer freundlich, gerne wieder.', d:6, done:true}],
    customers, eur:1435, back:41, feed:[]
  };
}
let ST = (() => { try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.customers && s.card) { s.card.logo = null; return s; } } catch(e){} return freshState(); })();
const save = () => { try { const c = {...ST, card:{...ST.card, logo:null}}; localStorage.setItem(KEY, JSON.stringify(c)); } catch(e){} };
const CFG = () => ({...ST.card, reward:T(ST.card.reward, ST.card.rewardEn || ST.card.reward), logo:ST.card._img || null, stripImg:null, member:'Lena M.'});
const midAt = () => { const m = ST.card.mid; return m && m.on ? Math.max(2, Math.min(ST.card.total - 1, +m.at || Math.floor(ST.card.total / 2))) : 0; };
const midGift = () => { const m = ST.card.mid || {}; return T(m.gift || '', m.giftEn || m.gift || ''); };
const cust = id => ST.customers.find(c => c.id === id);
const atRisk = () => ST.customers.filter(c => c.visits >= 3 && c.last > c.rhythm * 1.5).sort((a, b) => b.last / b.rhythm - a.last / a.rhythm);
const tierOf = c => !ST.program.tiers ? '' : c.visits >= ST.program.gold ? 'gold' : c.visits >= ST.program.silver ? 'silver' : 'bronze';
const tierTag = c => { const t = tierOf(c); return t ? `<span class="a-tag ${t}">${{gold:'Gold', silver:T('Silber','Silver'), bronze:'Bronze'}[t]}</span>` : ''; };
const av = c => `<span class="a-av" style="background:${c.col}">${esc(c.name.split(' ').map(x => x[0]).join(''))}</span>`;
const ago = d => d === 0 ? T('heute','today') : d === 1 ? T('gestern','yesterday') : d < 14 ? TF('vor {0} Tagen', '{0} days ago', [d]) : TF('vor {0} Wo.', '{0} wks ago', [Math.round(d / 7)]);
const eur = n => '€ ' + fmt(n);

/* ---------- toasts, sheet, drawer ---------- */
function toast(msg){ const t = document.createElement('div'); t.className = 'a-toast'; t.innerHTML = `<i>✓</i><span>${esc(msg)}</span>`; $('toasts').appendChild(t); setTimeout(() => { t.style.transition = 'opacity .4s'; t.style.opacity = 0; setTimeout(() => t.remove(), 400); }, 3200); }
function sheet(html, bind){ $('sheetBox').innerHTML = html; $('sheet').classList.add('open'); bind && bind($('sheetBox')); }
const closeSheet = () => $('sheet').classList.remove('open');
const closeDrawer = () => $('drawer').classList.remove('open');
function feed(type, text){ ST.feed.unshift({type, text, t:Date.now()}); ST.feed = ST.feed.slice(0, 12); if (cur === 'home') renderFeed(); }

/* ---------- views registry ---------- */
const VIEWS = [];
const view = (id, icon, de, en, grp, subDe, subEn, render) => VIEWS.push({id, icon, de, en, grp, subDe, subEn, render});
let cur = 'home';
function go(id, keepScroll){ cur = id; const v = VIEWS.find(x => x.id === id) || VIEWS[0];
  $('vTitle').textContent = T(v.de, v.en); $('vSub').textContent = T(v.subDe, v.subEn);
  const tabIds = ['home', 'customers', 'stamp', 'campaigns'];
  document.querySelectorAll('[data-go]').forEach(b => b.setAttribute('aria-current', (b.dataset.go === id || (b.dataset.go === 'more' && b.closest('#tabbar') && !tabIds.includes(id))) ? 'page' : 'false'));
  stopLoops(); closeDrawer();
  const m = $('main'); m.innerHTML = `<div class="a-view on" id="v-${id}"></div>`; v.render(m.firstChild); if (!keepScroll) m.scrollTop = 0; if (innerWidth <= 820 && !keepScroll) scrollTo(0, 0);
  try { history.replaceState(null, '', '#' + id); } catch(e){}
  if (v.after) v.after(); }
const rerender = () => go(cur, true);
let loops = []; const stopLoops = () => { loops.forEach(clearInterval); loops = []; };

function shell(){
  const grps = [['', T('Übersicht','Overview')], ['grow', T('Wachstum','Growth')], ['setup', T('Einrichtung','Setup')]];
  $('navList').innerHTML = grps.map(([g, lbl]) => (g ? `<div class="a-grp">${lbl}</div>` : '') + VIEWS.filter(v => v.grp === g && v.id !== 'more').map(v => `<button class="a-nav" type="button" data-go="${v.id}">${ico(v.icon)}<span>${T(v.de, v.en)}</span>${v.id === 'feedback' ? `<span class="n">${ST.feedback.filter(f => !f.done).length}</span>` : ''}</button>`).join('')).join('');
  const tabs = [['home','home',T('Übersicht','Home')], ['customers','users',T('Kunden','Customers')], ['stamp','qr',T('Stempeln','Stamp')], ['campaigns','send',T('Kampagnen','Campaigns')], ['more','more',T('Mehr','More')]];
  $('tabbar').innerHTML = tabs.map(([id, ic, l]) => `<button type="button" data-go="${id}" class="${id === 'stamp' ? 'scan' : ''}">${ico(ic)}<span>${l}</span></button>`).join('');
  document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
  const c = CFG(); $('shopName').textContent = c.shop; const ic2 = new Image(); ic2.onload = () => $('shopIco').getContext('2d').drawImage(ic2, 0, 0, 68, 68); ic2.src = iconURL(c);
  $('locSel').innerHTML = `<option value="-1">${T('Alle Standorte','All locations')}</option>` + ST.locations.map((l, i) => `<option value="${i}">${esc(l.name)}</option>`).join('');
  $('locSel').value = ST.loc; $('shopLoc').textContent = ST.loc < 0 ? T('Alle Standorte','All locations') : ST.locations[ST.loc].name;
  $('locSel').onchange = e => { ST.loc = +e.target.value; save(); shell(); rerender(); };
  $('planBox').innerHTML = `<b>Pro · ${T('Testphase','Trial')}</b>${T('Noch 24 von 30 Tagen gratis.','24 of 30 free days left.')}<div class="bar"><i></i></div><a href="https://wa.me/919358795758?text=Hi%20Aewin%20Automates!%20I%27m%20interested%20in%20upgrading%20to%20a%20paid%20plan%20from%20the%20Live%20Demo." target="_blank" rel="noopener" data-cta="signup:pro" style="color:var(--tx);font-weight:500">${T('Plan auf WhatsApp wählen →','Choose a plan on WhatsApp →')}</a>`;
}

/* ---------- charts ---------- */
function lineChart(series, opts = {}){ const W = 640, H = 220, P = 8, max = Math.max(...series.flatMap(s => s.d)) * 1.15, n = series[0].d.length;
  const x = i => P + i * (W - P * 2) / (n - 1), y = v => H - 22 - (v / max) * (H - 40);
  const grid = [0, .5, 1].map(f => `<line x1="0" x2="${W}" y1="${y(max / 1.15 * f)}" y2="${y(max / 1.15 * f)}" stroke="var(--line)" />`).join('');
  return `<svg class="a-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${grid}` + series.map((s, k) => { const pts = s.d.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
    return (s.fill ? `<defs><linearGradient id="lg${k}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${s.c}" stop-opacity=".28"/><stop offset="1" stop-color="${s.c}" stop-opacity="0"/></linearGradient></defs><path d="M${pts.join(' L')} L${x(n - 1)},${H - 22} L${x(0)},${H - 22}Z" fill="url(#lg${k})"/>` : '')
      + `<path d="M${pts.join(' L')}" fill="none" stroke="${s.c}" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linejoin="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" style="animation:draw 1.2s ${k * .2}s cubic-bezier(.2,1,.3,1) forwards"/>`; }).join('')
    + (opts.labels ? opts.labels.map((l, i) => `<text x="${x(i)}" y="${H - 4}" font-size="10" fill="var(--tx-3)" text-anchor="middle" font-family="Geist Mono, monospace">${l}</text>`).join('') : '') + `</svg>`; }
{ const st = document.createElement('style'); st.textContent = '@keyframes draw{to{stroke-dashoffset:0}}'; document.head.appendChild(st); }

/* ---------- OVERVIEW ---------- */
view('home', 'home', 'Übersicht', 'Overview', '', 'Was Aewin Automates diesen Monat für dich verdient hat.', 'What Aewin Automates earned for you this month.', el => {
  const f = [.28, 1, 2.9][ST.period], risk = atRisk(), r = rng(7 + ST.period);
  const wk = Array.from({length:12}, (_, i) => Math.round((150 + i * 9 + r() * 40) * (ST.loc < 0 ? 1 : .4))), back = wk.map(v => Math.round(v * (.1 + r() * .06)));
  const active = ST.customers.length * 9 + 36, cards = Math.round(active * (ST.loc < 0 ? 1 : .38));
  el.innerHTML = `
  <div class="a-hd"><div class="seg" id="perSeg"><span class="thumb"></span></div><button class="a-btn" id="toDash" type="button">${T('Bericht als CSV','Report as CSV')}</button></div>
  <div class="a-grid g4">
    <div class="a-kpi"><span class="mono">${T('Zurückgeholt','Brought back')}</span><div class="v">€ <span class="roll" id="kEur">0</span></div><div class="d">▲ 18 %</div></div>
    <div class="a-kpi"><span class="mono">${T('Kunden zurück','Customers back')}</span><div class="v"><span class="roll" id="kBack">0</span></div><div class="d">▲ 9</div></div>
    <div class="a-kpi"><span class="mono">${T('Aktive Karten','Active cards')}</span><div class="v"><span class="roll" id="kCards">0</span></div><div class="d">▲ ${Math.round(64 * f)}</div></div>
    <div class="a-kpi"><span class="mono">${T('Wiederkehrrate','Return rate')}</span><div class="v"><span class="roll" id="kRate">0</span> %</div><div class="d">▲ 6 %</div></div>
  </div>
  <div class="a-grid g21" style="margin-top:14px">
    <div class="a-card"><div class="a-hd"><div><h2>${T('Besuche pro Woche','Visits per week')}</h2><p>${T('Alle Besuche und davon von Aewin Automates zurückgeholt','All visits and those brought back by Aewin Automates')}</p></div><div class="a-legend"><span><i style="background:var(--tx)"></i>${T('Alle','All')}</span><span><i style="background:var(--glow)"></i>${T('Zurückgeholt','Brought back')}</span></div></div>
      ${lineChart([{d:wk, c:'var(--tx)'}, {d:back, c:'var(--glow)', fill:true}], {labels:wk.map((_, i) => 'KW' + (34 + i))})}</div>
    <div class="a-card"><div class="a-hd"><div><h2>${T('Gefährdet','At risk')}</h2><p>${T('Deutlich später dran als sonst','Much later than usual')}</p></div><span class="a-tag bad">${risk.length}</span></div>
      <div class="a-list" id="riskList">${risk.slice(0, 5).map(c => `<div class="a-row">${av(c)}<div class="t"><b>${esc(c.name)}</b><span>${TF('alle {0} Wo. · seit {1} Wo. weg', 'every {0} wks · away {1} wks', [Math.round(c.rhythm / 7), Math.round(c.last / 7)])}</span></div>${c.contacted ? `<span class="a-tag ok">${T('Gesendet','Sent')}</span>` : `<button class="a-btn p" data-wb="${c.id}" type="button">${T('Zurückholen','Win back')}</button>`}</div>`).join('') || `<div class="a-empty">${T('Niemand gefährdet. Stark!','Nobody at risk. Nice!')}</div>`}</div>
      ${risk.length > 5 ? `<button class="a-btn" style="width:100%;margin-top:10px" id="allRisk" type="button">${TF('Alle {0} zurückholen', 'Win back all {0}', [risk.length])}</button>` : ''}</div>
  </div>
  <div class="a-grid g2" style="margin-top:14px">
    <div class="a-card"><div class="a-hd"><h2>${T('Live-Aktivität','Live activity')}</h2><span class="a-tag ok"><span class="a-dot" style="background:var(--ok)"></span>Live</span></div><div class="a-list a-feed" id="feedList"></div></div>
    <div class="a-card"><div class="a-hd"><div><h2>${T('Was am meisten bringt','What brings the most')}</h2><p>${T('Umsatz pro Automation, diesen Monat','Revenue per automation, this month')}</p></div></div><div id="topAuto"></div></div>
  </div>`;
  segment($('perSeg'), () => [T('7 Tage','7 days'), T('30 Tage','30 days'), T('90 Tage','90 days')], i => { ST.period = i; save(); rerender(); }, ST.period);
  roll($('kEur'), fmt(ST.eur * f)); roll($('kBack'), String(Math.round(ST.back * f))); roll($('kCards'), fmt(cards)); roll($('kRate'), '64');
  const AU = [[T('Win-back Autopilot','Win-back autopilot'), 520 * f], [T('Freunde werben','Bring a friend'), 330 * f], [T('Doppelstempel-Montag','Double-stamp Monday'), 280 * f], [T('Geburtstag','Birthday'), 175 * f], [T('In der Nähe','Nearby'), 130 * f]];
  const mx = AU[0][1]; $('topAuto').innerHTML = AU.map(a => `<div class="a-bar" style="grid-template-columns:150px minmax(0,1fr) 70px"><span>${a[0]}</span><i style="width:${a[1] / mx * 100}%"></i><b>${eur(a[1])}</b></div>`).join('');
  el.querySelectorAll('[data-wb]').forEach(b => b.onclick = () => winBack([cust(+b.dataset.wb)]));
  const all = $('allRisk'); if (all) all.onclick = () => winBack(atRisk().filter(c => !c.contacted));
  $('toDash').onclick = () => download('Aewin Automates-bericht.csv', 'Woche;Besuche;Zurueckgeholt\n' + wk.map((v, i) => `KW${34 + i};${v};${back[i]}`).join('\n'));
  renderFeed();
});
VIEWS[VIEWS.length - 1].after = () => { loops.push(setInterval(() => { if (document.hidden) return; const r = Math.random(), c = ST.customers[Math.floor(Math.random() * ST.customers.length)];
  if (r < .6) feed('stamp', TF('Stempel · {0} · {1}/{2}', 'Stamp · {0} · {1}/{2}', [c.name, (c.stamps % 10) + 1, ST.card.total]));
  else if (r < .72 && midAt()) feed('mid', TF('Halbzeit · {0} · {1}', 'Halfway · {0} · {1}', [c.name, midGift()]));
  else if (r < .87) feed('new', TF('Neue Karte · {0} · {1}', 'New card · {0} · {1}', [FIRST[Math.floor(Math.random() * 30)], ST.locations[Math.floor(Math.random() * 3)].name]));
  else feed('reward', TF('Belohnung eingelöst · {0} · {1}', 'Reward redeemed · {0} · {1}', [c.name, CFG().reward])); }, 5200)); };
function renderFeed(){ const el = $('feedList'); if (!el) return; if (!ST.feed.length) { ST.feed = [{type:'reward', text:T('Belohnung eingelöst · Jonas K.','Reward redeemed · Jonas K.'), t:Date.now() - 6e4}, {type:'new', text:T('Neue Karte · Max H. · Wien 7','New card · Max H. · Vienna 7'), t:Date.now() - 18e4}, {type:'back', text:T('Zurück! · Anna M. · + € 38','Back! · Anna M. · + €38'), t:Date.now() - 4e5}, {type:'stamp', text:T('Stempel · Lena P. · 7/10','Stamp · Lena P. · 7/10'), t:Date.now() - 9e5}]; }
  const col = {stamp:'var(--tx)', new:'#2340D6', reward:'var(--glow)', back:'var(--ok)', mid:'#E8B84A'};
  el.innerHTML = ST.feed.slice(0, 6).map(f => `<div class="a-row"><span class="a-dot" style="background:${col[f.type]}"></span><div class="t"><b style="font-weight:500">${esc(f.text)}</b></div><span class="a-muted">${Math.max(0, Math.round((Date.now() - f.t) / 6e4)) ? TF('vor {0} Min.', '{0} min ago', [Math.round((Date.now() - f.t) / 6e4)]) : T('gerade','now')}</span></div>`).join(''); }
function winBack(list){ if (!list.length) return; list.forEach(c => c.contacted = true); save();
  toast(list.length === 1 ? TF('Nachricht an {0} gesendet', 'Message sent to {0}', [list[0].name]) : TF('{0} Nachrichten gesendet', '{0} messages sent', [list.length])); rerender();
  const c = list[0]; setTimeout(() => { c.last = 0; c.visits++; c.stamps++; c.contacted = false; ST.eur += 38; ST.back++; save(); feed('back', TF('Zurück! · {0} · + € 38', 'Back! · {0} · + €38', [c.name])); toast(TF('{0} ist zurück. + € 38', '{0} is back. + €38', [c.name])); if (cur === 'home') rerender(); }, 6500); }
function download(name, text){ toast(TF('{0} erstellt. In der Vorschau ist der Download deaktiviert.', '{0} created. Downloads are off in this preview.', [name])); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + text], {type:'text/csv;charset=utf-8'})); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }

/* ---------- CUSTOMERS ---------- */
let cFilter = 0, cQuery = '';
view('customers', 'users', 'Kunden', 'Customers', '', 'Jeder Kunde, jeder Besuch, jeder Stempel.', 'Every customer, every visit, every stamp.', el => {
  const F = [T('Alle','All'), T('Stammkunden','Regulars'), T('Gefährdet','At risk'), T('Neu','New'), T('Geburtstag im Monat','Birthday this month')];
  const m = new Date().getMonth() + 1, risk = new Set(atRisk().map(c => c.id));
  const list = ST.customers.filter(c => [() => true, () => c.visits >= 10, () => risk.has(c.id), () => c.visits < 3, () => c.bday === m][cFilter]() && (!cQuery || c.name.toLowerCase().includes(cQuery.toLowerCase())) && (ST.loc < 0 || c.loc === ST.loc));
  el.innerHTML = `<div class="a-card"><div class="a-hd" style="flex-wrap:wrap"><div class="a-chips" id="cf">${F.map((f, i) => `<button class="pchip ${i === cFilter ? 'on' : ''}" data-f="${i}" type="button">${f}</button>`).join('')}</div>
    <div style="display:flex;gap:8px"><input class="a-in" id="cq" placeholder="${T('Name suchen','Search name')}" value="${esc(cQuery)}" style="height:34px;width:180px"><button class="a-btn" id="csv" type="button">CSV</button></div></div>
    <div class="a-tblwrap"><table class="a-tbl"><thead><tr><th>${T('Kunde','Customer')}</th><th>${T('Karte','Card')}</th><th>${T('Besuche','Visits')}</th><th>${T('Zuletzt','Last visit')}</th><th>${T('Stufe','Level')}</th><th>${T('Umsatz','Revenue')}</th></tr></thead>
    <tbody>${list.map(c => `<tr data-c="${c.id}"><td><span style="display:inline-flex;align-items:center;gap:10px">${av(c)}<b style="font-weight:500">${esc(c.name)}</b>${risk.has(c.id) ? `<span class="a-tag bad">${T('gefährdet','at risk')}</span>` : ''}</span></td><td><span class="a-prog"><i style="width:${c.stamps / ST.card.total * 100}%"></i></span>${c.stamps}/${ST.card.total}</td><td>${c.visits}</td><td>${ago(c.last)}</td><td>${tierTag(c)}</td><td>${eur(c.spent)}</td></tr>`).join('')}</tbody></table>
    ${list.length ? '' : `<div class="a-empty">${T('Keine Kunden gefunden.','No customers found.')}</div>`}</div><p class="a-muted" style="margin:12px 0 0">${list.length} ${T('Kunden','customers')}</p></div>`;
  el.querySelectorAll('#cf button').forEach(b => b.onclick = () => { cFilter = +b.dataset.f; rerender(); });
  const q = $('cq'); q.oninput = () => { cQuery = q.value; const pos = q.selectionStart; rerender(); const n = $('cq'); n.focus(); n.setSelectionRange(pos, pos); };
  el.querySelectorAll('tr[data-c]').forEach(tr => tr.onclick = () => openCustomer(+tr.dataset.c));
  $('csv').onclick = () => download('Aewin Automates-kunden.csv', 'Name;Besuche;Stempel;Zuletzt (Tage);Umsatz\n' + list.map(c => `${c.name};${c.visits};${c.stamps};${c.last};${c.spent}`).join('\n'));
});
function openCustomer(id){ const c = cust(id), d = $('drawer'), full = c.stamps >= ST.card.total;
  d.innerHTML = `<div class="a-hd"><div style="display:flex;align-items:center;gap:12px">${av(c)}<div><h2 style="font:500 20px/1.1 var(--f-d)">${esc(c.name)}</h2><p>${T('Kunde seit','Customer for')} ${Math.round(c.joined / 30)} ${T('Monaten','months')} · ${ST.locations[c.loc].name}</p></div></div><button class="a-btn" id="dx" type="button" aria-label="Schließen">✕</button></div>
    <div class="ppass"><canvas id="dcv" width="750" height="980"></canvas></div>
    <div class="a-stats"><div><span class="mono">${T('Besuche','Visits')}</span><b>${c.visits}</b></div><div><span class="mono">${T('Rhythmus','Rhythm')}</span><b>${Math.round(c.rhythm / 7)} ${T('Wo.','wks')}</b></div><div><span class="mono">${T('Umsatz','Revenue')}</span><b>${eur(c.spent)}</b></div></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px"><button class="a-btn g" id="dS" type="button">+ ${T('Stempel','Stamp')}</button><button class="a-btn" id="dB" type="button">${T('Bonus-Stempel','Bonus stamp')}</button><button class="a-btn" id="dM" type="button">${T('Nachricht','Message')}</button>${full ? `<button class="a-btn p" id="dR" type="button">${T('Belohnung einlösen','Redeem reward')}</button>` : ''}</div>
    <div class="a-swrow"><div><b>${T('Stufe','Level')}</b><span>${ST.program.tiers ? TF('ab {0} Besuchen Silber, ab {1} Gold', 'Silver from {0}, gold from {1} visits', [ST.program.silver, ST.program.gold]) : T('VIP-Stufen sind aus','VIP levels are off')}</span></div>${tierTag(c)}</div>
    ${midAt() ? `<div class="a-swrow"><div><b>${T('Halbzeit-Bonus','Halfway bonus')}</b><span>${esc(midGift())}</span></div>${c.stamps < midAt() ? `<span class="a-muted">${TF('ab Stempel {0}', 'from stamp {0}', [midAt()])}</span>` : c.midDone ? `<span class="a-tag ok">${T('Mitgegeben','Handed over')}</span>` : `<button class="a-btn p" id="dMid" type="button">${T('Mitgeben','Hand over')}</button>`}</div>` : ''}
    <div class="a-swrow"><div><b>${T('Freunde geworben','Friends brought')}</b><span>${T('über den persönlichen Link','via the personal link')}</span></div><b>${c.refs}</b></div>
    <div class="a-swrow"><div><b>${T('Geburtstag','Birthday')}</b><span>${T('Bonus-Stempel um 9 Uhr','Bonus stamp at 9 am')}</span></div><span class="a-muted">${new Date(2026, c.bday - 1, 1).toLocaleDateString(LOC(), {month:'long'})}</span></div>
    <h3 style="margin-top:20px">${T('Verlauf','History')}</h3>
    <div class="a-tl">${[0, 1, 2, 3].map(i => `<div>${i === 0 ? T('Besuch & Stempel','Visit & stamp') : i === 1 ? T('Mitteilung erhalten: Stempel','Notification: stamp') : i === 2 ? T('Besuch & Stempel','Visit & stamp') : T('Karte ins Wallet gelegt','Card added to Wallet')}<span>${ago(c.last + i * c.rhythm)}</span></div>`).join('')}</div>`;
  d.classList.add('open'); if (full) paintRewardCard($('dcv').getContext('2d'), CFG(), {...RW_DEF, ...(ST.reward || {})}, c.name, c.visits); else paintApple($('dcv').getContext('2d'), {...CFG(), member:c.name}, Math.min(c.stamps, ST.card.total), null);
  $('dx').onclick = closeDrawer;
  $('dS').onclick = () => giveStamp(c, 1, false, () => openCustomer(id));
  $('dB').onclick = () => { c.stamps = Math.min(ST.card.total, c.stamps + 1); save(); toast(TF('Bonus-Stempel für {0}', 'Bonus stamp for {0}', [c.name])); openCustomer(id); };
  $('dM').onclick = () => sheet(`<h2 style="font:500 20px/1.2 var(--f-d);margin:0 0 14px">${T('Nachricht an','Message to')} ${esc(c.name)}</h2><textarea class="a-in" id="mt" rows="3">${T('Hallo! Wir haben diese Woche noch Termine frei. Komm vorbei, der nächste Stempel zählt doppelt.','Hi! We still have slots this week. Drop by, your next stamp counts double.')}</textarea><p class="a-muted">${T('Erscheint am Sperrbildschirm mit deinem Logo.','Appears on the lock screen with your logo.')}</p><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button class="a-btn" id="mc" type="button">${T('Abbrechen','Cancel')}</button><button class="a-btn p" id="ms" type="button">${T('Senden','Send')}</button></div>`,
    b => { b.querySelector('#mc').onclick = closeSheet; b.querySelector('#ms').onclick = () => { closeSheet(); toast(T('Nachricht gesendet','Message sent')); }; });
  const dm = $('dMid'); if (dm) dm.onclick = () => { c.midDone = true; save(); feed('mid', TF('Halbzeit-Bonus mitgegeben · {0}', 'Halfway bonus handed over · {0}', [c.name])); toast(T('Mitgegeben. Auf der nächsten Karte gibt es ihn wieder.','Handed over. The next card has it again.')); openCustomer(id); };
  const r = $('dR'); if (r) r.onclick = () => { c.stamps = 0; c.midDone = false; save(); feed('reward', TF('Belohnung eingelöst · {0}', 'Reward redeemed · {0}', [c.name])); toast(T('Belohnung eingelöst. Neue Karte startet bei 0.','Reward redeemed. New card starts at 0.')); openCustomer(id); };
}

/* ---------- STAMPING ---------- */
function giveStamp(c, n, override, after){ const cd = ST.program.cooldown * 36e5;
  if (!override && cd && c.stampedAt && Date.now() - c.stampedAt < cd) {
    sheet(`<div class="a-banner" style="margin:0 0 14px"><b>${T('Heute schon gestempelt','Already stamped today')}</b></div><p style="margin:0">${TF('{0} hat innerhalb der Sperrzeit ({1} h) schon einen Stempel bekommen. So bleibt es bei einem Stempel pro Besuch.', '{0} already got a stamp within the cooldown ({1} h). That keeps it to one stamp per visit.', [c.name, ST.program.cooldown])}</p><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:18px"><button class="a-btn" id="oc" type="button">OK</button><button class="a-btn p" id="oo" type="button">${T('Trotzdem stempeln (Inhaber)','Stamp anyway (owner)')}</button></div>`,
      b => { b.querySelector('#oc').onclick = closeSheet; b.querySelector('#oo').onclick = () => { closeSheet(); giveStamp(c, n, true, after); }; }); return; }
  const before = c.stamps, ma = midAt(); c.stamps = Math.min(ST.card.total, c.stamps + n); c.visits++; c.last = 0; c.stampedAt = Date.now(); c.spent += 35; if (ma && before < ma && c.stamps >= ma) c.midDone = false; save();
  if (ma && before < ma && c.stamps >= ma && c.stamps < ST.card.total) { feed('mid', TF('Halbzeit · {0} · {1}', 'Halfway · {0} · {1}', [c.name, midGift()])); setTimeout(() => toast(TF('Halbzeit für {0}: {1} mitgeben', 'Halfway for {0}: hand over {1}', [c.name, midGift()])), 900); }
  feed('stamp', `${T('Stempel','Stamp')} · ${c.name} · ${c.stamps}/${ST.card.total}`);
  if (c.stamps >= ST.card.total) setTimeout(() => { const R = {...RW_DEF, ...(ST.reward || {})}; rwFullscreen(R.effect, R, CFG()); }, 50);
  toast(c.stamps >= ST.card.total ? TF('{0}: Karte voll, Belohnung bereit!', '{0}: card full, reward ready!', [c.name]) : TF('{0} Stempel für {1} · {2}/{3}', '{0} stamp{4} for {1} · {2}/{3}', [n, c.name, c.stamps, ST.card.total, n > 1 ? 's' : '']));
  after && after(); }
function stampSheet(c){ let n = 1; const spend = ST.program.mode === 'spend';
  const draw = () => sheet(`<div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">${av(c)}<div><h2 style="font:500 20px/1.1 var(--f-d);margin:0">${esc(c.name)}</h2><p class="a-muted" style="margin:4px 0 0">${c.stamps}/${ST.card.total} · ${tierOf(c) ? tierTag(c) : ''}</p></div></div>
    ${spend ? `<label class="a-field"><span>${T('Betrag','Amount')}</span><input class="a-in" id="amt" inputmode="decimal" value="42,80"></label><p class="a-muted" id="amtN"></p>` : `<div class="a-swrow"><div><b>${T('Anzahl Stempel','Number of stamps')}</b><span>${T('z. B. zwei Kaffees in einem Besuch','e.g. two coffees in one visit')}</span></div><div class="a-step"><button id="m" type="button">−</button><b id="nn">1</b><button id="p" type="button">+</button></div></div>`}
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:18px"><button class="a-btn" id="sc" type="button">${T('Abbrechen','Cancel')}</button><button class="a-btn g" id="sg" type="button">${T('Stempel vergeben','Give stamp')}</button></div>`, b => {
    const nn = b.querySelector('#nn'); if (nn) { b.querySelector('#m').onclick = () => { n = Math.max(1, n - 1); nn.textContent = n; }; b.querySelector('#p').onclick = () => { n = Math.min(5, n + 1); nn.textContent = n; }; }
    const amt = b.querySelector('#amt'); if (amt) { const upd = () => { n = Math.max(0, Math.floor(parseFloat(amt.value.replace(',', '.')) / ST.program.per) || 0); b.querySelector('#amtN').textContent = TF('= {0} Stempel (1 je € {1})', '= {0} stamps (1 per €{1})', [n, ST.program.per]); }; amt.oninput = upd; upd(); }
    b.querySelector('#sc').onclick = closeSheet; b.querySelector('#sg').onclick = () => { closeSheet(); if (n > 0) giveStamp(c, n, false, () => { if (cur !== 'stamp') rerender(); else rerender(); }); }; });
  draw(); }
let stTab = 0, scanId = null;
view('stamp', 'qr', 'Stempeln', 'Stamping', '', 'Team-Scan mit jedem Handy oder Self-Service-Station.', 'Team scan with any phone or self-service station.', el => {
  el.innerHTML = `<div class="a-hd"><div class="seg" id="stSeg"><span class="thumb"></span></div></div><div id="stBody"></div>`;
  segment($('stSeg'), () => [T('Team-Scan','Team scan'), T('Stempel-Station','Stamp station')], i => { stTab = i; drawStampTab(); }, stTab); drawStampTab(); });
function drawStampTab(){ stopLoops(); const b = $('stBody'), cfg = CFG();
  if (stTab === 0) {
    b.innerHTML = `<div class="a-grid g12"><div class="a-card"><div class="a-scan" id="scanBox"><div class="ppass"><canvas id="scv" width="750" height="980"></canvas></div><div class="vf"></div><span class="hint">${T('Kamera auf die Karte des Kunden richten','Point the camera at the customer’s card')}</span></div>
      <button class="a-btn g" id="doScan" type="button" style="width:100%;height:46px;margin-top:12px">${T('Karte scannen (Demo)','Scan card (demo)')}</button><button class="a-btn" id="nextCard" type="button" style="width:100%;margin-top:8px">${T('Andere Kundenkarte','Another customer card')}</button><p class="a-muted" style="text-align:center;margin:10px 0 0">${T('Tipp: dieselbe Karte zweimal scannen zeigt die Sperrzeit.','Tip: scan the same card twice to see the cooldown.')}</p></div>
      <div class="a-card"><h2>${T('Oder Kunden suchen','Or search a customer')}</h2><p class="a-muted">${T('Für Kunden ohne Handy dabei.','For customers without their phone.')}</p><input class="a-in" id="sq" placeholder="${T('Name','Name')}" style="margin:12px 0"><div class="a-list" id="sres"></div>
      <div class="a-swrow" style="margin-top:8px"><div><b>${T('Sperrzeit','Cooldown')}</b><span>${T('Ein Stempel pro Besuch','One stamp per visit')}</span></div><span class="a-tag">${ST.program.cooldown ? ST.program.cooldown + ' h' : T('aus','off')}</span></div></div></div>`;
    if (!scanId || !cust(scanId)) scanId = ST.customers[Math.floor(Math.random() * ST.customers.length)].id; const pick = cust(scanId); paintApple($('scv').getContext('2d'), {...cfg, member:pick.name}, Math.min(pick.stamps, cfg.total), null);
    $('doScan').onclick = () => stampSheet(pick);
    $('nextCard').onclick = () => { scanId = null; drawStampTab(); };
    const sres = () => { const q = $('sq').value.toLowerCase(); $('sres').innerHTML = ST.customers.filter(c => !q || c.name.toLowerCase().includes(q)).slice(0, 5).map(c => `<div class="a-row">${av(c)}<div class="t"><b>${esc(c.name)}</b><span>${c.stamps}/${ST.card.total} · ${ago(c.last)}</span></div><button class="a-btn" data-s="${c.id}" type="button">+ ${T('Stempel','Stamp')}</button></div>`).join('');
      $('sres').querySelectorAll('[data-s]').forEach(x => x.onclick = () => stampSheet(cust(+x.dataset.s))); };
    $('sq').oninput = sres; sres();
  } else {
    b.innerHTML = `<div class="a-grid g12"><div class="a-card" style="display:grid;place-items:center;background:#0B0B0D"><div id="stWrap" style="width:min(100%,420px);aspect-ratio:834/1194;border-radius:22px;overflow:hidden"><canvas id="stcv" width="1001" height="1433" style="width:100%;height:100%;display:block"></canvas></div></div>
      <div class="a-card"><h2>${T('So richtest du die Station ein','Setting up the station')}</h2><div class="a-tl" style="margin-top:14px"><div>${T('Altes Tablet oder Handy an die Theke stellen','Put an old tablet or phone on the counter')}<span>${T('Halterung reicht, kein Kabel zur Kassa','A stand is enough, no cable to the till')}</span></div><div>${T('Diese Seite öffnen und Vollbild starten','Open this page and go fullscreen')}<span>${T('Der Code wechselt alle 20 Sekunden und ist signiert','The code changes every 20 seconds and is signed')}</span></div><div>${T('Kunden scannen mit der Handy-Kamera','Customers scan with their phone camera')}<span>${T('Der Stempel landet in einer Sekunde im Wallet','The stamp lands in the Wallet within a second')}</span></div><div>${T('Oder die Wallet-Karte vor die Kamera der Station halten','Or hold the Wallet card up to the station’s camera')}<span>${T('Die Station erkennt die Karte und stempelt','The station recognises the card and stamps')}</span></div></div>
      <button class="a-btn p" id="fs" type="button" style="width:100%;height:46px;margin-top:18px">${T('Vollbild starten','Start fullscreen')}</button></div></div>`;
    const cx = $('stcv').getContext('2d'), st = {phase:'qr', k:0, have:6, member:'Lena P.', sec:20}; let t0 = performance.now(), n = 0;
    const tick = () => { const now = performance.now(), el = now - t0; st.sec = 20 - Math.floor(Date.now() / 1000) % 20;
      if (st.phase === 'qr') { st.k = el / 5200; if (el > 5200) { st.phase = 'ok'; t0 = now; n++; st.member = MEMBERS[n % MEMBERS.length]; st.have = st.have >= cfg.total ? 2 : st.have + 1; } }
      else { st.k = el / 3400; if (el > 3400) { st.phase = 'qr'; t0 = now; } }
      cx.setTransform(1.2, 0, 0, 1.2, 0, 0); paintStation(cx, 834, 1194, cfg, st); };
    tick(); loops.push(setInterval(tick, 33));
    $('fs').onclick = () => { const w = $('stWrap'); (w.requestFullscreen || w.webkitRequestFullscreen || (() => {})).call(w); };
  } }
