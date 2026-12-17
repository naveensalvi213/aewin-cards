/* Aewin Automates dashboard prototype: card, signup page, campaigns, programs, growth, setup. */

/* ---------- CAMPAIGNS ---------- */
const AUTO = () => [
  ['winback', 'send', T('Win-back Autopilot','Win-back autopilot'), T('Wenn ein Kunde 50 % länger weg ist als sonst','When a customer is away 50% longer than usual'), 520],
  ['birthday', 'gift', T('Geburtstag','Birthday'), T('Bonus-Stempel am Geburtstag, 9 Uhr','Bonus stamp on the birthday, 9 am'), 175],
  ['review', 'msg', T('Google-Bewertung','Google review'), T('Nach dem 3. Besuch, 2 Stunden später','After the 3rd visit, 2 hours later'), 0],
  ['referral', 'users', T('Freunde werben','Bring a friend'), TF('Beide bekommen {0} Bonus-Stempel', 'Both get {0} bonus stamps', [ST.referral.bonus]), 330],
  ['nearby', 'pin', T('In der Nähe','Nearby'), T('Karte am Sperrbildschirm, wenn Kunden vorbeigehen','Card on the lock screen when customers walk by'), 130]];
const BTT = () => [T('Seit 30 Tagen nicht da','Away for 30 days'), T('Nach dem 5. Besuch','After the 5th visit'), T('Jeden Montag, 8 Uhr','Every Monday, 8 am'), T('Karte ist gerade voll','Card just filled up'), T('Regen in der Vorhersage','Rain in the forecast')];
const BTM = () => [T('Wir vermissen dich!','We miss you!'), T('Danke für deinen 5. Besuch!','Thanks for your 5th visit!'), T('Neue Woche, gute Nachricht:','New week, good news:'), T('Deine Karte ist voll, Glückwunsch!','Your card is full, congrats!'), T('Schmuddelwetter? Komm ins Warme:','Grey day? Come in from the rain:')];
const BAA = () => [[T('Alle Kunden','All customers'), 612], [T('Stammkunden, 10+ Besuche','Regulars, 10+ visits'), 148], [T('Neue Kunden, unter 3 Besuchen','New customers, under 3 visits'), 203], [T('Geburtstag diesen Monat','Birthday this month'), 41], [T('Gefährdete Kunden','Customers at risk'), atRisk().length]];
const BRR = () => [[T('Doppelstempel für 7 Tage','Double stamps for 7 days'), T('Die nächsten 7 Tage zählt jeder Besuch doppelt.','For the next 7 days every visit counts twice.')], [T('Bonus-Stempel sofort','Bonus stamp right away'), T('Ein Bonus-Stempel ist schon auf deiner Karte.','A bonus stamp is already on your card.')], [T('Kleines Extra beim nächsten Besuch','Small extra on the next visit'), T('Beim nächsten Besuch gibt es ein kleines Extra gratis.','Your next visit comes with a small free extra.')], [T('Nur eine Nachricht','Just a message'), T('Wir freuen uns auf dich.','We look forward to seeing you.')]];
view('campaigns', 'send', 'Kampagnen', 'Campaigns', '', 'Automationen laufen von selbst. Eigene Kampagnen baust du in 30 Sekunden.', 'Automations run on their own. Build your own in 30 seconds.', el => {
  el.innerHTML = `<div class="a-banner">${ico('send').replace('<svg', '<svg width="18" height="18"')}<span>${T('Höchstens <b>eine Werbe-Nachricht pro Woche</b> und Kunde. Stempel- und Belohnungs-Mitteilungen zählen nicht dazu.','At most <b>one marketing message per week</b> per customer. Stamp and reward notifications don’t count.')}</span></div>
  <div class="a-grid g2"><div class="a-card"><div class="a-hd"><div><h2>${T('Automationen','Automations')}</h2><p>${T('Einmal einschalten, läuft für immer','Switch on once, runs forever')}</p></div></div>
    ${AUTO().map(a => `<div class="a-auto"><span class="a-ico">${ico(a[1])}</span><div><b>${a[2]}</b><span>${a[3]}</span></div><span class="a-res">${a[4] ? '+ ' + eur(a[4]) : '+ 23 ★'}</span><button class="mini-sw" type="button" data-a="${a[0]}" aria-pressed="${ST.autos[a[0]]}" aria-label="${a[2]}"></button></div>`).join('')}</div>
  <div class="a-card"><div class="a-hd"><div><h2>${T('Eigene Kampagnen','Your campaigns')}</h2><p>${T('Gesendet, geplant und was sie gebracht haben','Sent, scheduled and what they brought')}</p></div><button class="a-btn p" id="newC" type="button">+ ${T('Neu','New')}</button></div>
    <div class="a-list">${ST.camps.map(c => `<div class="a-row"><span class="a-ico">${ico('send')}</span><div class="t"><b>${esc(c.name)}</b><span>${BTT()[c.t]} · ${BAA()[c.a][0]}</span></div>${c.status === 'live' ? `<span class="a-res">${c.back} ${T('zurück','back')}</span>` : `<span class="a-tag glow">${T('Geplant','Scheduled')}</span>`}</div>`).join('')}</div></div></div>`;
  el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const k = b.dataset.a; ST.autos[k] = !ST.autos[k]; b.setAttribute('aria-pressed', ST.autos[k]); save(); toast(ST.autos[k] ? T('Automation eingeschaltet','Automation on') : T('Automation pausiert','Automation paused')); });
  $('newC').onclick = builder;
});
function builder(){ const s = {t:0, a:4, r:0, when:0, name:''};
  const msg = () => BTM()[s.t] + ' ' + BRR()[s.r][1], opt = (arr, k) => arr.map((x, i) => `<option value="${i}" ${s[k] === i ? 'selected' : ''}>${esc(Array.isArray(x) ? x[0] : x)}</option>`).join('');
  sheet(`<h2 style="font:500 22px/1.2 var(--f-d);margin:0 0 4px">${T('Neue Kampagne','New campaign')}</h2><p class="a-muted" style="margin:0 0 16px">${T('Wähle Auslöser, Zielgruppe und Belohnung.','Pick a trigger, an audience and a reward.')}</p>
    <label class="a-blk"><span class="kw">${T('WENN','WHEN')}</span><select class="a-in" data-k="t">${opt(BTT(), 't')}</select></label>
    <label class="a-blk"><span class="kw">${T('WER','WHO')}</span><select class="a-in" data-k="a">${opt(BAA(), 'a')}</select></label>
    <label class="a-blk"><span class="kw">${T('DANN','THEN')}</span><select class="a-in" data-k="r">${opt(BRR(), 'r')}</select></label>
    <label class="a-field" style="margin-top:12px"><span>${T('Nachricht (KI-Vorschlag, frei änderbar)','Message (AI draft, edit freely)')}</span><textarea class="a-in" id="bm" rows="3"></textarea></label>
    <div class="notif" style="animation:none;margin-bottom:14px"><img src="${iconURL(CFG())}" alt=""><div style="flex:1;min-width:0"><div class="nt"><b>${esc(CFG().shop)}</b><span>${T('jetzt','now')}</span></div><span id="bp"></span></div></div>
    <div class="a-swrow"><div><b>${T('Erreicht','Reaches')}</b><span>${T('nach Abzug des Wochen-Limits','after the weekly limit')}</span></div><b style="font:500 22px/1 var(--f-d)" id="br"></b></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px"><button class="a-btn" id="bc" type="button">${T('Abbrechen','Cancel')}</button><button class="a-btn" id="bl" type="button">${T('Planen','Schedule')}</button><button class="a-btn g" id="bs" type="button">${T('Jetzt starten','Start now')}</button></div>`, b => {
    const upd = (fromMsg) => { if (!fromMsg) b.querySelector('#bm').value = msg(); b.querySelector('#bp').textContent = b.querySelector('#bm').value; b.querySelector('#br').textContent = Math.round(BAA()[s.a][1] * .92) + ' ' + T('Kunden','customers'); };
    b.querySelectorAll('select').forEach(x => x.onchange = () => { s[x.dataset.k] = +x.value; upd(); });
    b.querySelector('#bm').oninput = () => upd(true); upd();
    const add = status => { ST.camps.unshift({id:Date.now(), name:BTT()[s.t] + ' → ' + BRR()[s.r][0], t:s.t, a:s.a, r:s.r, status, sent:Math.round(BAA()[s.a][1] * .92), back:0}); save(); closeSheet(); toast(status === 'live' ? T('Kampagne gestartet','Campaign started') : T('Kampagne geplant','Campaign scheduled')); if (cur === 'campaigns') rerender(); };
    b.querySelector('#bc').onclick = closeSheet; b.querySelector('#bs').onclick = () => add('live'); b.querySelector('#bl').onclick = () => add('plan'); }); }

/* ---------- CARD DESIGNER ---------- */
let cvTab = 0;
view('card', 'card', 'Karte & Stempel', 'Card & stamp', 'setup', 'Was du hier änderst, landet in Minuten auf jeder Karte.', 'What you change here reaches every card within minutes.', el => {
  const c = ST.card, cfg = CFG();
  el.innerHTML = `<div class="a-grid g12"><div class="a-card">
    <div class="a-field"><span>${T('Vorlage','Template')}</span><div class="a-chips">${PRESETS.map((p, i) => `<button class="pchip ${c.preset === i ? 'on' : ''}" data-p="${i}" type="button">${p.label[L]}</button>`).join('')}</div></div>
    <label class="a-field"><span>${T('Name deines Ladens','Shop name')}</span><input class="a-in" id="dn" value="${esc(c.shop)}"></label>
    <div class="a-field"><span>Logo</span><div style="display:flex;gap:8px;align-items:center"><label class="a-btn">${T('Logo hochladen','Upload logo')}<input type="file" id="dl" accept="image/*" hidden></label>${c._img ? `<button class="a-btn" id="dlx" type="button">${T('Entfernen','Remove')}</button>` : ''}</div></div>
    <div class="a-field"><span>${T('Kartenfarbe','Card colour')}</span><div class="a-sw">${PAL.map((p, i) => `<button class="a-col ${p.bg === c.bg ? 'on' : ''}" data-pal="${i}" style="background:linear-gradient(135deg,${p.bg} 50%,${p.strip} 50%)" type="button" aria-label="${p.bg}"></button>`).join('')}</div></div>
    <div class="a-field"><span>${T('Symbol','Symbol')}</span><div class="a-sw" id="dg"></div></div>
    <div class="a-field"><span>${T('Stempelform','Stamp shape')}</span><div class="a-chips">${[['round', T('Rund','Round')], ['square', T('Eckig','Square')], ['badge', T('Siegel','Seal')]].map(([k, l]) => `<button class="pchip ${c.stamp.shape === k ? 'on' : ''}" data-sh="${k}" type="button">${l}</button>`).join('')}${[['ink', T('Tinte','Ink')], ['clean', 'Clean']].map(([k, l]) => `<button class="pchip ${c.stamp.style === k ? 'on' : ''}" data-sy="${k}" type="button">${l}</button>`).join('')}</div></div>
    <div class="a-field"><span>${T('Stempelfarbe','Stamp colour')}</span><div class="a-sw">${INKS.map(k => `<button class="a-col ${c.stamp.ink === k ? 'on' : ''}" data-ink="${k}" style="background:${k}" type="button" aria-label="${k}"></button>`).join('')}</div></div>
    <div class="a-grid g2" style="gap:10px"><div class="a-field"><span>${T('Stempel bis zur Belohnung','Stamps to reward')}</span><div class="a-chips">${[6, 8, 10, 12].map(n => `<button class="pchip ${c.total === n ? 'on' : ''}" data-t="${n}" type="button">${n}</button>`).join('')}</div></div>
    <label class="a-field"><span>${T('Belohnung','Reward')}</span><input class="a-in" id="dr" value="${esc(T(c.reward, c.rewardEn || c.reward))}"></label></div>
    <div class="a-midbox"><div class="a-swrow" style="border:0;padding:0"><div><b>${T('Halbzeit-Bonus','Halfway bonus')} <span class="a-tag glow">${T('Neu','New')}</span></b><span>${T('Eine kleine Belohnung auf halbem Weg. Ein zweites, nahes Ziel: Kunden kommen schneller wieder und bleiben bis zur vollen Karte dran.','A small reward halfway. A second goal close by: customers come back sooner and stay until the card is full.')}</span></div><button class="mini-sw" id="dmOn" aria-pressed="${!!(c.mid && c.mid.on)}" type="button" aria-label="${T('Halbzeit-Bonus','Halfway bonus')}"></button></div>
      ${c.mid && c.mid.on ? `<div class="a-grid g2" style="gap:10px;margin-top:12px"><div class="a-field" style="margin:0"><span>${T('Nach Stempel','After stamp')}</span><div class="a-chips">${Array.from({length:c.total - 2}, (_, k) => k + 2).map(n => `<button class="pchip ${midAt() === n ? 'on' : ''}" data-ma="${n}" type="button">${n}</button>`).join('')}</div></div><label class="a-field" style="margin:0"><span>${T('Geschenk','Gift')}</span><input class="a-in" id="dmG" maxlength="40" value="${esc(midGift())}" placeholder="${T('z. B. Gratis-Cookie','e.g. free cookie')}"></label></div>` : ''}</div>
    <button class="a-btn p" id="dsave" type="button" style="width:100%;height:46px">${T('Änderungen veröffentlichen','Publish changes')}</button></div>
  <div><div class="a-hd"><div class="seg" id="cvSeg"><span class="thumb"></span></div></div><div class="a-prev"><div class="ppass"><canvas id="dpv" width="750" height="980"></canvas></div></div></div></div>`;
  const paint = () => { const k = CFG(), x = $('dpv').getContext('2d'); if (cvTab === 0) paintApple(x, k, 6, null); else paintGoogle(x, k, 6, null); };
  segment($('cvSeg'), ['Apple Wallet', 'Google Wallet'], i => { cvTab = i; paint(); }, cvTab); paint();
  $('dg').innerHTML = GLYPHS.map(g => `<button class="a-gl ${c.glyph === g ? 'on' : ''}" data-g="${g}" type="button" aria-label="${g}"><canvas width="52" height="52"></canvas></button>`).join('');
  $('dg').querySelectorAll('canvas').forEach((cv, i) => { const x = cv.getContext('2d'); x.scale(1.3, 1.3); x.fillStyle = x.strokeStyle = getComputedStyle(document.body).color; G[GLYPHS[i]](x); });
  const set = fn => { fn(); save(); rerender(); shell(); };
  el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => set(() => { const p = PRESETS[+b.dataset.p], pl = PAL[p.pal]; Object.assign(c, {preset:+b.dataset.p, shop:p.shop, bg:pl.bg, fg:pl.fg, strip:pl.strip, sfg:pl.sfg, glow:p.glow, total:p.total, reward:p.reward.de, rewardEn:p.reward.en, glyph:p.glyph, stamp:baseStamp(p.ink)}); }));
  el.querySelectorAll('[data-pal]').forEach(b => b.onclick = () => set(() => { const pl = PAL[+b.dataset.pal]; Object.assign(c, {bg:pl.bg, fg:pl.fg, strip:pl.strip, sfg:pl.sfg}); }));
  el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => set(() => c.glyph = b.dataset.g));
  el.querySelectorAll('[data-sh]').forEach(b => b.onclick = () => set(() => c.stamp = {...c.stamp, shape:b.dataset.sh}));
  el.querySelectorAll('[data-sy]').forEach(b => b.onclick = () => set(() => c.stamp = {...c.stamp, style:b.dataset.sy}));
  el.querySelectorAll('[data-ink]').forEach(b => b.onclick = () => set(() => c.stamp = {...c.stamp, ink:b.dataset.ink}));
  el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => set(() => c.total = +b.dataset.t));
  $('dmOn').onclick = () => set(() => { const m = c.mid || {}; c.mid = {...m, on:!m.on, at:m.at || Math.floor(c.total / 2), gift:m.gift || T('Gratis-Cookie','Free cookie')}; });
  el.querySelectorAll('[data-ma]').forEach(b => b.onclick = () => set(() => { c.mid = {...c.mid, at:+b.dataset.ma}; }));
  const mg = $('dmG'); if (mg) mg.oninput = () => { if (L === 'de') c.mid.gift = mg.value; else c.mid.giftEn = mg.value; save(); };
  $('dn').oninput = e => { c.shop = e.target.value; save(); paint(); };
  $('dr').oninput = e => { if (L === 'de') c.reward = e.target.value; else c.rewardEn = e.target.value; save(); paint(); };
  $('dl').onchange = e => { const f = e.target.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => { const im = new Image(); im.onload = () => { c._img = im; c.stamp = {...c.stamp, src:'logo'}; rerender(); shell(); }; im.src = rd.result; }; rd.readAsDataURL(f); };
  const lx = $('dlx'); if (lx) lx.onclick = () => { c._img = null; c.stamp = {...c.stamp, src:'glyph'}; rerender(); shell(); };
  $('dsave').onclick = () => toast(TF('Veröffentlicht. Landet in Minuten auf {0} Karten.', 'Published. Reaches {0} cards within minutes.', [fmt(612)]));
});

/* ---------- SIGNUP PAGE ---------- */
view('signup', 'page', 'Anmeldeseite', 'Signup page', 'setup', 'Die Seite, die sich beim Scannen des Posters öffnet.', 'The page that opens when customers scan the poster.', el => {
  const s = ST.signup, cfg = CFG();
  el.innerHTML = `<div class="a-grid g12"><div class="a-card">
    <label class="a-field"><span>${T('Überschrift','Headline')}</span><input class="a-in" data-s="title" value="${esc(s.title)}"></label>
    <label class="a-field"><span>${T('Text','Text')}</span><textarea class="a-in" data-s="text" rows="2">${esc(s.text)}</textarea></label>
    <div class="a-swrow"><div><b>${T('Willkommens-Stempel','Welcome stamp')}</b><span>${T('Erster Stempel gleich beim Anmelden','First stamp right at signup')}</span></div><button class="mini-sw" data-b="welcome" aria-pressed="${s.welcome}" type="button"></button></div>
    <div class="a-swrow"><div><b>${T('Geburtstag abfragen','Ask for birthday')}</b><span>${T('Für den Geburtstags-Stempel','For the birthday stamp')}</span></div><button class="mini-sw" data-b="birthday" aria-pressed="${s.birthday}" type="button"></button></div>
    <div class="a-swrow"><div><b>${T('E-Mail abfragen','Ask for email')}</b><span>${T('Optional, mit Einwilligung','Optional, with consent')}</span></div><button class="mini-sw" data-b="email" aria-pressed="${s.email}" type="button"></button></div>
    <div class="a-swrow"><div><b>${T('Telefon abfragen','Ask for phone')}</b><span>${T('Optional','Optional')}</span></div><button class="mini-sw" data-b="phone" aria-pressed="${s.phone}" type="button"></button></div>
    <div class="a-grid g2" style="gap:10px;margin-top:14px"><label class="a-field"><span>${T('Öffnungszeiten','Opening hours')}</span><input class="a-in" data-s="hours" value="${esc(s.hours)}"></label><label class="a-field"><span>Instagram</span><input class="a-in" data-s="insta" value="${esc(s.insta)}"></label></div>
    <label class="a-field"><span>${T('Adresse','Address')}</span><input class="a-in" data-s="addr" value="${esc(s.addr)}"></label>
    <div class="a-swrow"><div><b>White-Label <span class="a-tag">Pro</span></b><span>${T('Ohne Aewin Automates-Branding, unter deiner Domain','No Aewin Automates branding, on your own domain')}</span></div><button class="mini-sw" data-b="whiteLabel" aria-pressed="${s.whiteLabel}" type="button"></button></div>
    <label class="a-field" style="margin-top:12px"><span>${T('Eigene Domain','Own domain')}</span><input class="a-in" data-s="domain" value="${esc(s.domain)}" ${s.whiteLabel ? '' : 'disabled'}></label>
    <div style="display:flex;gap:8px"><button class="a-btn p" id="poster" type="button">${T('Theken-Poster (PDF) herunterladen','Download counter poster (PDF)')}</button></div></div>
  <div class="a-prev"><div class="a-phone"><div class="in" id="suPrev"></div></div></div></div>`;
  const draw = () => { const k = CFG(); $('suPrev').innerHTML = `<div class="su-cover" style="background:${k.bg}"><img src="${iconURL(k)}" alt="" style="width:58px;height:58px;border-radius:16px;box-shadow:0 8px 20px rgba(0,0,0,.2)"></div>
    <div class="su-body"><div style="font-size:10px;color:#999;text-align:center">${s.whiteLabel ? esc(s.domain) : 'Aewin Automates.com/' + esc(k.shop.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}</div><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p>
    <div class="su-in">${T('Vorname','First name')}</div>${s.birthday ? `<div class="su-in">${T('Geburtstag (TT.MM.)','Birthday (DD.MM.)')}</div>` : ''}${s.email ? `<div class="su-in">${T('E-Mail (optional)','Email (optional)')}</div>` : ''}${s.phone ? `<div class="su-in">${T('Telefon (optional)','Phone (optional)')}</div>` : ''}
    <div class="su-wal"><span> Wallet</span><span>Google Wallet</span></div>${s.welcome ? `<div style="text-align:center;font-size:11px;color:${k.glow};font-weight:600">${T('+ 1 Willkommens-Stempel','+ 1 welcome stamp')}</div>` : ''}
    <div class="su-meta"><span>🕒 ${esc(s.hours)}</span><span>📍 ${esc(s.addr)}</span><span>${esc(s.insta)}</span></div></div>${s.whiteLabel ? '' : '<div class="su-foot">Powered by Aewin Automates</div>'}`; };
  draw();
  el.querySelectorAll('[data-s]').forEach(i => i.oninput = () => { s[i.dataset.s] = i.value; save(); draw(); });
  el.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { s[b.dataset.b] = !s[b.dataset.b]; save(); rerender(); });
  $('poster').onclick = () => toast(T('Poster-PDF wird erstellt (in der Demo nicht verfügbar)','Poster PDF is being created (not available in the demo)'));
});

/* ---------- REWARD STUDIO ---------- */
view('reward', 'gift', 'Belohnungs-Moment', 'Reward moment', 'setup', 'So fühlt sich der letzte Stempel für deine Kunden an.', 'How the last stamp feels for your customers.', el => {
  el.innerHTML = `<div id="appReward"></div><p class="a-muted" style="margin-top:12px">${T('Änderungen gelten sofort für alle Karten, die ab jetzt voll werden. Die Karte im Wallet bekommt die Veredelung, Effekt und Finale laufen auf der Karten-Seite, die sich beim Tippen auf die Mitteilung öffnet.','Changes apply to every card that fills up from now on. The Wallet card gets the finish; effect and finale run on the card page that opens when the notification is tapped.')}</p>`;
  mountRewardStudio($('appReward'), () => CFG(), {state:ST.reward || {}, onChange:r => { ST.reward = r; save(); }}); });
/* ---------- POSTER ---------- */
view('poster', 'page', 'Theken-Poster', 'Counter poster', 'setup', 'Das Poster für den ersten Scan. Druckfertig in zwei Minuten.', 'The poster for the first scan. Print-ready in two minutes.', el => {
  el.innerHTML = `<div id="appPoster"></div><p class="a-muted" style="margin-top:12px">${T('Tipp: QR-Code ziehen zum Verschieben, an den Ecken ziehen zum Skalieren. Der Export lädt eine PNG in Druckqualität (in der fertigen App: PDF mit 3 mm Beschnitt).','Tip: drag the QR code to move it, drag its corners to resize. Export downloads a print-quality PNG (in the finished app: a PDF with 3 mm bleed).')}</p>`;
  mountPosterEditor($('appPoster'), () => CFG(), {}); });
/* ---------- PROGRAMS ---------- */
view('programs', 'layers', 'Programme', 'Programs', 'setup', 'Wie gestempelt wird, 10er-Blöcke und VIP-Stufen.', 'How stamps are earned, 10-session passes and VIP levels.', el => {
  const p = ST.program;
  el.innerHTML = `<div class="a-grid g2"><div class="a-card"><h2>${T('Stempel-Regel','Stamp rule')}</h2><p class="a-muted">${T('Wofür gibt es einen Stempel?','What earns a stamp?')}</p>
    <div class="a-chips" style="margin:14px 0">${[['visit', T('Pro Besuch','Per visit')], ['item', T('Pro Produkt','Per item')], ['spend', T('Pro Umsatz','Per spend')]].map(([k, l]) => `<button class="pchip ${p.mode === k ? 'on' : ''}" data-m="${k}" type="button">${l}</button>`).join('')}</div>
    ${p.mode === 'spend' ? `<label class="a-field"><span>${T('1 Stempel je','1 stamp per')} €</span><input class="a-in" id="pper" inputmode="numeric" value="${p.per}"></label>` : ''}
    <div class="a-field"><span>${T('Sperrzeit pro Karte','Cooldown per card')}</span><select class="a-in" id="pcd">${[[0, T('Keine','None')], [1, '1 h'], [3, '3 h'], [24, T('24 h (1 pro Tag)','24 h (1 a day)')]].map(([v, l]) => `<option value="${v}" ${p.cooldown === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
    <p class="a-muted">${T('Scannt jemand innerhalb der Sperrzeit nochmal, gibt es keinen Stempel. Dein Team kann als Inhaber überschreiben.','A repeat scan within the cooldown gives no stamp. Owners can override.')}</p></div>
  <div class="a-card"><div class="a-hd"><div><h2>${T('10er-Blöcke & Abos','10-session passes')}</h2><p>${T('Vorausbezahlt, zählt im Wallet herunter','Prepaid, counts down in the Wallet')}</p></div><button class="a-btn p" id="addPack" type="button">+ ${T('Block','Pass')}</button></div>
    <div class="a-list">${p.packs.map(k => `<div class="a-row"><span class="a-ico">${ico('layers')}</span><div class="t"><b>${esc(k.name)}</b><span>${k.size} ${T('Einheiten','sessions')} · ${eur(k.price)}</span></div><span class="a-tag ok">${T('aktiv','active')}</span></div>`).join('')}</div></div>
  <div class="a-card"><div class="a-hd"><div><h2>${T('VIP-Stufen','VIP levels')}</h2><p>${T('Die Besten bekommen mehr','The best get more')}</p></div><button class="mini-sw" id="ptier" aria-pressed="${p.tiers}" type="button"></button></div>
    <div style="opacity:${p.tiers ? 1 : .45}"><div class="a-grid g2" style="gap:10px"><label class="a-field"><span>${T('Silber ab Besuchen','Silver from visits')}</span><input class="a-in" data-n="silver" value="${p.silver}" inputmode="numeric"></label><label class="a-field"><span>${T('Gold ab Besuchen','Gold from visits')}</span><input class="a-in" data-n="gold" value="${p.gold}" inputmode="numeric"></label></div>
    <label class="a-field"><span>${T('Vorteil Silber','Silver perk')}</span><input class="a-in" data-s="perkSilver" value="${esc(p.perkSilver)}"></label><label class="a-field"><span>${T('Vorteil Gold','Gold perk')}</span><input class="a-in" data-s="perkGold" value="${esc(p.perkGold)}"></label>
    <p class="a-muted">${ST.customers.filter(c => c.visits >= p.gold).length} Gold · ${ST.customers.filter(c => c.visits >= p.silver && c.visits < p.gold).length} ${T('Silber','Silver')}</p></div></div></div>`;
  el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { p.mode = b.dataset.m; save(); rerender(); });
  const per = $('pper'); if (per) per.oninput = () => { p.per = Math.max(1, +per.value || 10); save(); };
  $('pcd').onchange = e => { p.cooldown = +e.target.value; save(); toast(T('Sperrzeit gespeichert','Cooldown saved')); };
  $('ptier').onclick = () => { p.tiers = !p.tiers; save(); rerender(); };
  el.querySelectorAll('[data-n]').forEach(i => i.onchange = () => { p[i.dataset.n] = Math.max(1, +i.value || 1); save(); rerender(); });
  el.querySelectorAll('[data-s]').forEach(i => i.oninput = () => { p[i.dataset.s] = i.value; save(); });
  $('addPack').onclick = () => sheet(`<h2 style="font:500 20px/1.2 var(--f-d);margin:0 0 14px">${T('Neuer Block','New pass')}</h2><label class="a-field"><span>Name</span><input class="a-in" id="kn" value="${T('5er-Block Haarschnitt','5-pass haircut')}"></label><div class="a-grid g2" style="gap:10px"><label class="a-field"><span>${T('Einheiten','Sessions')}</span><input class="a-in" id="ks" value="5"></label><label class="a-field"><span>${T('Preis','Price')} €</span><input class="a-in" id="kp" value="150"></label></div><p class="a-muted">${T('Bezahlt wird wie gewohnt an deiner Kassa.','Paid as usual at your till.')}</p><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button class="a-btn" id="kc" type="button">${T('Abbrechen','Cancel')}</button><button class="a-btn p" id="ko" type="button">${T('Anlegen','Create')}</button></div>`,
    b => { b.querySelector('#kc').onclick = closeSheet; b.querySelector('#ko').onclick = () => { p.packs.push({name:b.querySelector('#kn').value, size:+b.querySelector('#ks').value || 5, price:+b.querySelector('#kp').value || 0}); save(); closeSheet(); toast(T('Block angelegt','Pass created')); rerender(); }; });
});

/* ---------- REFERRAL ---------- */
view('referral', 'gift', 'Freunde werben', 'Bring a friend', 'grow', 'Kunden bringen Kunden. Beide bekommen einen Bonus.', 'Customers bring customers. Both get a bonus.', el => {
  const r = ST.referral, top = [...ST.customers].filter(c => c.refs).sort((a, b) => b.refs - a.refs).slice(0, 5);
  el.innerHTML = `<div class="a-grid g4"><div class="a-kpi"><span class="mono">${T('Einladungen','Invites')}</span><div class="v">${r.invites}</div></div><div class="a-kpi"><span class="mono">${T('Neue Kunden','New customers')}</span><div class="v">${r.newc}</div><div class="d">▲ 8</div></div><div class="a-kpi"><span class="mono">${T('Umsatz durch Freunde','Revenue from friends')}</span><div class="v">${eur(r.newc * 35)}</div></div><div class="a-kpi"><span class="mono">${T('Kosten pro Neukunde','Cost per new customer')}</span><div class="v">${r.bonus * 2} ${T('Stempel','stamps')}</div></div></div>
  <div class="a-grid g2" style="margin-top:14px"><div class="a-card"><div class="a-hd"><h2>${T('Einstellungen','Settings')}</h2><button class="mini-sw" id="ron" aria-pressed="${r.on}" type="button"></button></div>
    <div class="a-swrow"><div><b>${T('Bonus für beide','Bonus for both')}</b><span>${T('Wenn der Freund seinen ersten Stempel holt','When the friend gets their first stamp')}</span></div><div class="a-step"><button id="rm" type="button">−</button><b>${r.bonus}</b><button id="rp" type="button">+</button></div></div>
    <div class="a-swrow"><div><b>${T('Link auf der Karte','Link on the card')}</b><span>Aewin Automates.com/r/lena-m</span></div><span class="a-tag ok">${T('aktiv','active')}</span></div>
    <p class="a-muted" style="margin-top:12px">${T('Der Bonus zählt erst beim echten Besuch, nicht beim Anmelden. So gibt es keine Fake-Konten.','The bonus only counts on a real visit, not on signup. No fake accounts.')}</p></div>
  <div class="a-card"><h2>${T('Top-Werber','Top referrers')}</h2><div class="a-list" style="margin-top:8px">${top.map(c => `<div class="a-row">${av(c)}<div class="t"><b>${esc(c.name)}</b><span>${c.refs} ${T('Freunde gebracht','friends brought')}</span></div><span class="a-res">${eur(c.refs * 35)}</span></div>`).join('')}</div></div></div>`;
  $('ron').onclick = () => { r.on = !r.on; save(); rerender(); };
  $('rm').onclick = () => { r.bonus = Math.max(1, r.bonus - 1); save(); rerender(); }; $('rp').onclick = () => { r.bonus = Math.min(5, r.bonus + 1); save(); rerender(); };
});

/* ---------- LOCATIONS ---------- */
view('locations', 'pin', 'Standorte', 'Locations', 'grow', 'Eine Karte für alle Filialen. Erinnerung in der Nähe pro Standort.', 'One card for every location. Nearby reminder per location.', el => {
  const cfg = CFG();
  el.innerHTML = `<div class="a-banner">${ico('pin').replace('<svg', '<svg width="18" height="18"')}<span>${T('<b>Business-Plan:</b> 5 Standorte inklusive, weitere ab € 19 im Monat, je mehr, desto günstiger.','<b>Business plan:</b> 5 locations included, more from €19 a month, the more the cheaper.')}</span></div>
  <div class="a-grid g21" style="margin-bottom:14px"><div class="a-card"><div class="a-hd"><div><h2>${T('Karte','Map')}</h2><p>${T('Alle Filialen auf einen Blick. Tipp auf einen Pin.','Every location at a glance. Tap a pin.')}</p></div></div>
    <div class="a-map" id="aMap"><svg viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 220 C 120 190, 220 240, 330 170 S 520 80, 640 104"/><path d="M80 -20 C 120 80, 180 140, 190 320"/><path d="M400 -20 C 392 100, 460 200, 520 320"/><path d="M-20 70 C 140 90, 300 40, 640 60" class="m"/></svg>
      ${ST.locations.map((l, i) => { const P = [[26, 64], [55, 40], [80, 70], [40, 26], [68, 18], [15, 30]][i % 6]; return `<button class="a-pin ${i === 0 ? 'on' : ''}" data-pin="${i}" style="left:${P[0]}%;top:${P[1]}%" type="button" aria-label="${esc(l.name)}"><b>${i + 1}</b></button>`; }).join('')}
      <div class="a-pop" id="aPop"></div></div></div>
  <div class="a-card"><div class="a-hd"><div><h2>${T('Vergleich','Comparison')}</h2><p>${T('Letzte 30 Tage','Last 30 days')}</p></div></div><div class="a-tblwrap"><table class="a-tbl"><thead><tr><th>${T('Standort','Location')}</th><th>${T('Besuche','Visits')}</th><th>${T('Neue Karten','New cards')}</th><th>${T('Wiederkehr','Return')}</th></tr></thead>
    <tbody>${ST.locations.map((l, i) => `<tr data-row="${i}"><td><b style="font-weight:500">${i + 1} · ${esc(l.name)}</b></td><td>${l.visits}</td><td>${Math.round(l.visits * .26)}</td><td>${[64, 58, 49][i] || 50} %</td></tr>`).join('')}</tbody></table></div></div></div>
  <div class="a-grid g3">${ST.locations.map((l, i) => `<div class="a-card"><div class="a-hd"><div><h2>${esc(l.name)}</h2><p>${esc(l.addr)}</p></div><span class="a-tag">${l.visits} ${T('Besuche','visits')}</span></div>
    <div class="a-swrow"><div><b>${T('Erinnerung in der Nähe','Nearby reminder')}</b><span>${T('Karte am Sperrbildschirm','Card on the lock screen')}</span></div><button class="mini-sw" data-ln="${i}" aria-pressed="${l.nearby}" type="button"></button></div>
    <label class="a-field" style="margin-top:12px"><span>${T('Text','Text')}</span><input class="a-in" data-lt="${i}" value="${esc(l.text)}" ${l.nearby ? '' : 'disabled'}></label>
    <div class="notif" style="animation:none;opacity:${l.nearby ? 1 : .4}"><img src="${iconURL(cfg)}" alt=""><div style="flex:1;min-width:0"><div class="nt"><b>${esc(cfg.shop)}</b><span>120 m</span></div><span data-lp="${i}">${esc(fillNear(l.text))}</span></div></div></div>`).join('')}
    <button class="a-card" id="addLoc" type="button" style="border:0;cursor:pointer;display:grid;place-items:center;min-height:200px;color:var(--tx-2);font:500 15px var(--f-b);background:var(--s2)">+ ${T('Standort hinzufügen','Add location')}</button></div>`;
  const pick = i => { const l = ST.locations[i]; el.querySelectorAll('[data-pin]').forEach(p => p.classList.toggle('on', +p.dataset.pin === i)); el.querySelectorAll('[data-row]').forEach(r => r.classList.toggle('dm-on', +r.dataset.row === i));
    const pin = el.querySelector(`[data-pin="${i}"]`), pop = $('aPop'); pop.innerHTML = `<b>${esc(l.name)}</b><span>${esc(l.addr)}</span><span>${l.visits} ${T('Besuche','visits')} · ${T('Station aktiv','Station active')}</span>`; pop.style.left = pin.style.left; pop.style.top = pin.style.top; pop.classList.add('on'); };
  el.querySelectorAll('[data-pin]').forEach(p => p.onclick = () => pick(+p.dataset.pin)); el.querySelectorAll('[data-row]').forEach(r => r.onclick = () => pick(+r.dataset.row)); pick(0);
  el.querySelectorAll('[data-ln]').forEach(b => b.onclick = () => { const l = ST.locations[+b.dataset.ln]; l.nearby = !l.nearby; save(); rerender(); });
  el.querySelectorAll('[data-lt]').forEach(i => i.oninput = () => { const l = ST.locations[+i.dataset.lt]; l.text = i.value; save(); el.querySelector(`[data-lp="${i.dataset.lt}"]`).textContent = fillNear(l.text); });
  $('addLoc').onclick = () => sheet(`<h2 style="font:500 20px/1.2 var(--f-d);margin:0 0 14px">${T('Neuer Standort','New location')}</h2><label class="a-field"><span>Name</span><input class="a-in" id="lnn" value="Graz, Herrengasse"></label><label class="a-field"><span>${T('Adresse','Address')}</span><input class="a-in" id="lna" value="Herrengasse 9"></label><p class="a-muted">${ST.locations.length >= 3 ? T('Ab dem 4. Standort ab € 29 im Monat.','From the 4th location: from €29 a month.') : ''}</p><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button class="a-btn" id="lc" type="button">${T('Abbrechen','Cancel')}</button><button class="a-btn p" id="lo" type="button">${T('Hinzufügen','Add')}</button></div>`,
    b => { b.querySelector('#lc').onclick = closeSheet; b.querySelector('#lo').onclick = () => { ST.locations.push({name:b.querySelector('#lnn').value, addr:b.querySelector('#lna').value, visits:0, nearby:true, text:'Noch {n} Stempel bis {reward}.'}); save(); closeSheet(); shell(); toast(T('Standort hinzugefügt','Location added')); rerender(); }; });
});
const fillNear = t => t.replace('{n}', '3').replace('{reward}', CFG().reward);

/* ---------- TEAM ---------- */
const ROLES = () => ({owner:T('Inhaber','Owner'), manager:T('Manager','Manager'), staff:T('Mitarbeiter','Staff')});
const PERMS = () => [['redeem', T('Belohnungen einlösen','Redeem rewards')], ['passes', T('Blöcke verkaufen','Sell passes')], ['override', T('Sperrzeit übergehen','Override the cooldown')], ['bonus', T('Bonus-Stempel geben','Give bonus stamps')], ['feedback', T('Feedback beantworten','Reply to feedback')], ['customers', T('Kunden ansehen','View customers')], ['stats', T('Statistik ansehen','View stats')]];
const PDEF = {redeem:true, passes:true};
const mPerm = (m, k) => m.role !== 'staff' ? true : m.perms && typeof m.perms[k] === 'boolean' ? m.perms[k] : !!PDEF[k];
const seenTxt = d => d === 0 ? T('heute aktiv','active today') : d === 1 ? T('gestern aktiv','active yesterday') : TF('vor {0} Tagen aktiv', 'active {0} days ago', [d]);
function memberSheet(i){ const m = ST.team[i], isNew = i < 0, mm = isNew ? {name:'', role:'staff', loc:Math.max(0, ST.loc), perms:{...PDEF}} : m; let role = mm.role, perms = {...PDEF, ...(mm.perms || {})};
  const draw = () => sheet(`<h2 style="font:500 20px/1.2 var(--f-d);margin:0 0 4px">${isNew ? T('Teammitglied einladen','Invite a team member') : esc(m.name)}</h2><p class="a-muted" style="margin:0 0 14px">${isNew ? T('Die Einladung kommt per E-Mail.','The invite arrives by email.') : seenTxt(m.seen || 0)}</p>
    ${isNew ? `<label class="a-field"><span>${T('E-Mail','Email')}</span><input class="a-in" id="ie" placeholder="name@laden.at" type="email"></label>` : ''}
    <div class="a-field"><span>${T('Rolle','Role')}</span><div class="dm-roles">${['staff', 'manager'].map(r => `<button type="button" class="dm-role ${role === r ? 'on' : ''}" data-role="${r}"><b>${ROLES()[r]}</b><span>${r === 'manager' ? T('Führt den ganzen Laden: Karte, Kampagnen, Team, Statistik. Keine Abrechnung.','Runs the whole shop: card, campaigns, team, stats. No billing.') : T('Stempelt. Was sonst erlaubt ist, legst du unten fest.','Stamps. What else is allowed you set below.')}</span></button>`).join('')}</div></div>
    ${role === 'staff' ? `<div class="a-field"><span>${T('Darf außerdem','May also')}</span>${PERMS().map(([k, l]) => `<div class="a-swrow"><div><b>${l}</b></div><button class="mini-sw" data-pk="${k}" aria-pressed="${!!perms[k]}" type="button" aria-label="${l}"></button></div>`).join('')}</div>` : ''}
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px">${!isNew ? `<button class="a-btn" id="mr" type="button" style="margin-right:auto;color:var(--bad)">${T('Entfernen','Remove')}</button>` : ''}<button class="a-btn" id="mc" type="button">${T('Abbrechen','Cancel')}</button><button class="a-btn p" id="ms" type="button">${isNew ? T('Einladung senden','Send invite') : T('Speichern','Save')}</button></div>`,
    x => { x.querySelectorAll('[data-role]').forEach(b => b.onclick = () => { role = b.dataset.role; draw(); });
      x.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => { perms[b.dataset.pk] = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', perms[b.dataset.pk]); });
      x.querySelector('#mc').onclick = closeSheet;
      const rm = x.querySelector('#mr'); if (rm) rm.onclick = () => { ST.team.splice(i, 1); save(); closeSheet(); toast(T('Aus dem Team entfernt','Removed from the team')); rerender(); };
      x.querySelector('#ms').onclick = () => { if (isNew) { const e = x.querySelector('#ie').value || 'neu@laden.at'; ST.team.push({name:e.split('@')[0], role, loc:Math.max(0, ST.loc), signups:0, seen:0, perms:role === 'staff' ? perms : {}}); toast(T('Einladung gesendet','Invite sent')); }
        else { m.role = role; m.perms = role === 'staff' ? perms : {}; toast(T('Gespeichert','Saved')); } save(); closeSheet(); rerender(); }; });
  draw(); }
view('team', 'team', 'Team', 'Team', 'grow', 'Rollen, Rechte und wer die meisten Karten anmeldet.', 'Roles, permissions and who signs up the most cards.', el => {
  const mx = Math.max(...ST.team.map(m => m.signups), 1), on = '<span class="dm-y">✓</span>', off = '<span class="dm-n">—</span>', set = `<span class="dm-s">${T('einstellbar','per person')}</span>`;
  const MX = [[T('Stempeln & Kunden suchen','Stamp & find customers'), on, on, on], [T('Belohnungen einlösen','Redeem rewards'), on, on, set], [T('Statistik & Umsatz','Stats & revenue'), on, on, set], [T('Karte, Kampagnen, Team','Card, campaigns, team'), on, on, off], [T('Abrechnung & Plan','Billing & plan'), on, off, off]];
  el.innerHTML = `<div class="a-grid g12"><div class="a-card"><div class="a-hd"><h2>${T('Mitglieder','Members')}</h2><button class="a-btn p" id="inv" type="button">+ ${T('Einladen','Invite')}</button></div>
    <div class="a-list">${ST.team.map((m, i) => `<button type="button" class="a-row dm-row" data-m="${i}" ${m.role === 'owner' ? 'disabled' : ''}><span class="a-av" style="background:${AVC[i + 3]}">${esc(m.name.split(' ').map(x => x[0]).join(''))}</span><div class="t"><b>${esc(m.name)}</b><span>${m.loc < 0 ? T('Alle Standorte','All locations') : esc((ST.locations[m.loc] || ST.locations[0]).name)} · ${seenTxt(m.seen || 0)}</span>${m.role === 'staff' ? `<span class="dm-chips">${PERMS().filter(([k]) => mPerm(m, k)).map(([, l]) => `<i>${l}</i>`).join('')}</span>` : ''}</div><span class="a-tag ${m.role === 'manager' ? 'glow' : ''}">${ROLES()[m.role]}</span></button>`).join('')}</div>
    <p class="a-muted" style="margin-top:12px">${T('Tipp auf ein Mitglied: Rolle und Rechte ändern. Manager gibt es im Business-Plan.','Tap a member to change role and permissions. Managers come with the Business plan.')}</p></div>
  <div class="a-card"><h2>${T('Wer darf was','Who can do what')}</h2><div class="dm-mx"><div class="dm-mr dm-mh"><span></span><span>${ROLES().owner}</span><span>${ROLES().manager}</span><span>${ROLES().staff}</span></div>${MX.map(r => `<div class="dm-mr"><span>${r[0]}</span>${r.slice(1).map(x => `<span>${x}</span>`).join('')}</div>`).join('')}</div>
    <h2 style="margin-top:22px">${T('Neue Karten diesen Monat','New cards this month')}</h2><p class="a-muted">${T('Ein kleiner Wettbewerb fürs Team','A friendly team contest')}</p><div style="margin-top:14px">${[...ST.team].sort((a, b) => b.signups - a.signups).map(m => `<div class="a-bar"><span>${esc(m.name.split(' ')[0])}</span><i style="width:${m.signups / mx * 100}%"></i><b>${m.signups}</b></div>`).join('')}</div></div></div>`;
  el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => memberSheet(+b.dataset.m));
  $('inv').onclick = () => memberSheet(-1);
});

/* ---------- FEEDBACK ---------- */
view('feedback', 'msg', 'Feedback', 'Feedback', 'grow', 'Privates Feedback nach dem Besuch. Nur du siehst es.', 'Private feedback after the visit. Only you see it.', el => {
  const fb = ST.feedback, avg = fb.reduce((a, f) => a + f.stars, 0) / fb.length;
  el.innerHTML = `<div class="a-grid g4" style="margin-bottom:14px"><div class="a-kpi"><span class="mono">${T('Durchschnitt','Average')}</span><div class="v">${avg.toLocaleString(LOC(), {minimumFractionDigits:1, maximumFractionDigits:1})} <span class="a-stars" style="font-size:16px">★</span></div></div><div class="a-kpi"><span class="mono">${T('Offen','Open')}</span><div class="v">${fb.filter(f => !f.done).length}</div></div><div class="a-kpi"><span class="mono">${T('Google-Bewertungen','Google reviews')}</span><div class="v">+ 23</div><div class="d">${T('diesen Monat','this month')}</div></div><div class="a-kpi"><span class="mono">${T('Antwortzeit','Reply time')}</span><div class="v">2 h</div></div></div>
  <div class="a-card">${fb.map((f, i) => `<div class="a-swrow" style="align-items:flex-start;opacity:${f.done ? .5 : 1}"><div><b>${esc(f.name)} <span class="a-stars">${'★'.repeat(f.stars)}<span style="color:var(--s3)">${'★'.repeat(5 - f.stars)}</span></span></b><span style="color:var(--tx);font-size:14px;margin-top:6px">${esc(f.text)}</span><span>${ago(f.d)}</span></div><div style="display:flex;gap:6px;flex:none">${f.done ? `<span class="a-tag ok">${T('Erledigt','Done')}</span>` : `<button class="a-btn" data-rep="${i}" type="button">${T('Antworten','Reply')}</button><button class="a-btn" data-done="${i}" type="button">✓</button>`}</div></div>`).join('')}</div>`;
  el.querySelectorAll('[data-done]').forEach(b => b.onclick = () => { fb[+b.dataset.done].done = true; save(); shell(); rerender(); });
  el.querySelectorAll('[data-rep]').forEach(b => b.onclick = () => { const f = fb[+b.dataset.rep]; sheet(`<h2 style="font:500 20px/1.2 var(--f-d);margin:0 0 6px">${T('Antwort an','Reply to')} ${esc(f.name)}</h2><p class="a-muted" style="margin:0 0 12px">„${esc(f.text)}“</p><textarea class="a-in" id="rt" rows="3">${T('Danke für dein ehrliches Feedback! Das tut uns leid. Beim nächsten Besuch geht ein Extra-Stempel auf uns.','Thanks for your honest feedback, and sorry! Your next visit comes with an extra stamp on us.')}</textarea><div class="a-swrow"><div><b>${T('Bonus-Stempel mitschicken','Add a bonus stamp')}</b></div><button class="mini-sw" aria-pressed="true" type="button" onclick="this.setAttribute('aria-pressed', this.getAttribute('aria-pressed') !== 'true')"></button></div><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button class="a-btn" id="rc" type="button">${T('Abbrechen','Cancel')}</button><button class="a-btn p" id="rs" type="button">${T('Senden','Send')}</button></div>`,
    x => { x.querySelector('#rc').onclick = closeSheet; x.querySelector('#rs').onclick = () => { f.done = true; save(); closeSheet(); shell(); toast(T('Antwort gesendet','Reply sent')); rerender(); }; }); });
});

/* ---------- SETTINGS ---------- */
view('settings', 'gear', 'Einstellungen', 'Settings', 'setup', 'Plan, Daten und Datenschutz.', 'Plan, data and privacy.', el => {
  el.innerHTML = `<div class="a-grid g3">${[['Start', 39, T('1 Standort, bis 300 aktive Kunden','1 location, up to 300 active customers')], ['Pro', 59, T('Alle Automationen, White-Label','All automations, white-label')], ['Business', 149, T('5 Standorte, Manager-Konten','5 locations, manager accounts')]].map(([n, p, d]) => `<div class="a-card" style="${n === 'Pro' ? 'box-shadow:inset 0 0 0 1.5px var(--tx),var(--shadow)' : ''}"><div class="a-hd"><h2>${n}</h2>${n === 'Pro' ? `<span class="a-tag glow">${T('Aktuell','Current')}</span>` : ''}</div><div style="font:500 34px/1 var(--f-d);letter-spacing:-.04em">€ ${p}<span class="a-muted" style="font:400 13px var(--f-b)"> / ${T('Monat','month')}</span></div><p class="a-muted">${d}</p>${n === 'Pro' ? `<button class="a-btn" type="button" style="width:100%" disabled>${T('Testphase: noch 24 Tage','Trial: 24 days left')}</button>` : `<button class="a-btn" data-plan="${n}" type="button" style="width:100%">${T('Wechseln','Switch')}</button>`}</div>`).join('')}</div>
  <div class="a-grid g3" style="margin-top:14px"><div class="a-card"><h2>${T('Daten','Data')}</h2>
    <div class="a-swrow"><div><b>${T('Kunden exportieren','Export customers')}</b><span>CSV ${T('für Excel','for Excel')}</span></div><button class="a-btn" id="ex" type="button">CSV</button></div>
    <div class="a-swrow"><div><b>${T('Auftragsverarbeitungsvertrag','Data processing agreement')}</b><span>${T('DSGVO, Server in der EU','GDPR, EU servers')}</span></div><button class="a-btn" id="avv" type="button">PDF</button></div>
    <div class="a-swrow"><div><b>${T('Demo zurücksetzen','Reset demo')}</b><span>${T('Alle Änderungen in dieser Demo verwerfen','Discard all changes in this demo')}</span></div><button class="a-btn" id="rst" type="button">${T('Zurücksetzen','Reset')}</button></div></div>
  <div class="a-card"><h2>${T('Dashboard als App','Dashboard as an app')}</h2><p class="a-muted">${T('Auf dem Home-Bildschirm, ohne Adressleiste, mit einem Tipp beim Stempeln.','On the home screen, no address bar, one tap away from stamping.')}</p>
    <div class="a-tl" style="margin-top:12px"><div>iPhone<span>${T('Teilen, dann „Zum Home-Bildschirm“','Share, then “Add to Home Screen”')}</span></div><div>Android<span>${T('In Chrome öffnen, dann „App installieren“','Open in Chrome, then “Install app”')}</span></div></div></div>
  <div class="a-card"><h2>${T('Garantie','Guarantee')}</h2><p class="a-muted">${T('Nicht zufrieden? Innerhalb von 30 Tagen nach deiner ersten Zahlung bekommst du dein Geld zurück. Eine E-Mail genügt.','Not happy? Within 30 days of your first payment you get your money back. One email is enough.')}</p></div></div>`;
  $('ex').onclick = () => download('Aewin Automates-kunden.csv', 'Name;Besuche;Stempel;Umsatz\n' + ST.customers.map(c => `${c.name};${c.visits};${c.stamps};${c.spent}`).join('\n'));
  $('avv').onclick = () => toast(T('In der Demo nicht verfügbar','Not available in the demo'));
  el.querySelectorAll('[data-plan]').forEach(b => b.onclick = () => toast(TF('Wechsel zu {0} vorgemerkt', 'Switch to {0} noted', [b.dataset.plan])));
  $('rst').onclick = () => { try { localStorage.removeItem(KEY); } catch(e){} ST = freshState(); shell(); go('home'); toast(T('Demo zurückgesetzt','Demo reset')); };
});

/* ---------- MORE (mobile) ---------- */
view('more', 'more', 'Mehr', 'More', '', 'Alle Bereiche', 'All sections', el => {
  el.innerHTML = `<div class="a-more">${VIEWS.filter(v => v.grp).map(v => `<button class="a-nav" type="button" data-go2="${v.id}">${ico(v.icon)}<span>${T(v.de, v.en)}</span></button>`).join('')}</div>
    <div class="a-card" style="margin-top:14px"><div class="a-swrow"><div><b>${T('Standort','Location')}</b></div><select class="a-in" id="mloc" style="width:auto;height:36px">${`<option value="-1">${T('Alle','All')}</option>` + ST.locations.map((l, i) => `<option value="${i}" ${ST.loc === i ? 'selected' : ''}>${esc(l.name)}</option>`).join('')}</select></div>
    <div class="a-swrow"><div><b>${T('Sprache & Design','Language & theme')}</b></div><div style="display:flex;gap:6px"><button class="a-btn" id="mlang" type="button">${LANGS[L]} ▾</button><button class="a-btn" id="mtheme" type="button">${T('Hell/Dunkel','Light/Dark')}</button></div></div>
    <div class="a-swrow"><div><b>${T('Zur Website','To the website')}</b></div><a class="a-btn" href="/">Aewin Automates.com →</a></div></div>`;
  el.querySelectorAll('[data-go2]').forEach(b => b.onclick = () => go(b.dataset.go2));
  $('mloc').onchange = e => { ST.loc = +e.target.value; save(); shell(); };
  $('mlang').onclick = e => { e.stopPropagation(); $('langBtn').click(); }; $('mtheme').onclick = () => $('themeBtn').click();
});

/* ---------- start ---------- */
function appStart(){
  const order = ['home', 'customers', 'stamp', 'campaigns', 'referral', 'locations', 'team', 'feedback', 'card', 'signup', 'poster', 'reward', 'programs', 'settings', 'more'];
  VIEWS.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  shell(); const h = location.hash.slice(1); go(VIEWS.some(v => v.id === h) ? h : 'home');
  onLang.push(() => { shell(); rerender(); }); onTheme.push(() => { if (cur === 'card') rerender(); });
  $('stampBtn').onclick = () => go('stamp');
  $('q').addEventListener('input', e => { cQuery = e.target.value; if (cur !== 'customers') go('customers'); else rerender(); });
  $('sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeSheet(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeSheet(); closeDrawer(); } });
  document.addEventListener('click', e => { const d = $('drawer'); if (d.classList.contains('open') && !d.contains(e.target) && !e.target.closest('tr[data-c]') && !e.target.closest('.a-sheet')) closeDrawer(); });
}
