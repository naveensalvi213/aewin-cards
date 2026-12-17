/* r149: errors in the browser go to Admin → Errors (/api/err): the message, where in the code, the page, and the last clicks before it.
   Never typed text, emails, long numbers or card links. At most 8 reports per page, each error once. Loaded before everything else. */
(function () {
  if (window.__rcErr) return; window.__rcErr = 1;
  /* r163: browser translation (Google Translate & co.) moves our text into its own tags; React then removes a node that is no longer
     where it put it and the page breaks ("removeChild … not a child", "NotFoundError"). Tolerate exactly that case (the React team's
     known workaround); for every normal call nothing changes. */
  try {
    var rmc = Node.prototype.removeChild, ins = Node.prototype.insertBefore;
    Node.prototype.removeChild = function (c) { if (c && c.parentNode !== this) return c; return rmc.apply(this, arguments); };
    Node.prototype.insertBefore = function (n, r) { if (r && r.parentNode !== this) return n; return ins.apply(this, arguments); };
  } catch (e) {}
  /* r163: a gradient colour like #F2D27A44 (8-digit hex) is not understood by every browser: use the same colour as rgba() */
  try {
    var acs = CanvasGradient.prototype.addColorStop;
    CanvasGradient.prototype.addColorStop = function (o, c) {
      try { return acs.call(this, o, c); } catch (e) {
        var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(c || ''));
        return acs.call(this, o, m ? 'rgba(' + parseInt(m[1], 16) + ',' + parseInt(m[2], 16) + ',' + parseInt(m[3], 16) + ',' + (parseInt(m[4], 16) / 255).toFixed(3) + ')' : 'rgba(0,0,0,0)');
      }
    };
  } catch (e) {}
  /* r190: a browser without FileReader (seen: Chrome on an iOS beta) can't read a chosen logo or photo: the same small API,
     built on Blob.arrayBuffer() / Blob.text(), so every upload in the dashboard keeps working */
  try {
    if (typeof window.FileReader === 'undefined' && typeof Blob !== 'undefined' && Blob.prototype.arrayBuffer) {
      var FR = function () { this.result = null; this.error = null; this.readyState = 0; this.onload = null; this.onerror = null; this.onloadend = null; };
      var fin = function (r, ok, v) { r.readyState = 2; if (ok) { r.result = v; r.onload && r.onload({ target: r }); } else { r.error = v; r.onerror && r.onerror({ target: r }); } r.onloadend && r.onloadend({ target: r }); };
      FR.prototype.readAsArrayBuffer = function (b) { var r = this; r.readyState = 1; b.arrayBuffer().then(function (v) { fin(r, true, v); }, function (e) { fin(r, false, e); }); };
      FR.prototype.readAsText = function (b) { var r = this; r.readyState = 1; b.text().then(function (v) { fin(r, true, v); }, function (e) { fin(r, false, e); }); };
      FR.prototype.readAsDataURL = function (b) { var r = this; r.readyState = 1; b.arrayBuffer().then(function (buf) { var u = new Uint8Array(buf), out = '', i;
        for (i = 0; i < u.length; i += 0x8000) out += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
        fin(r, true, 'data:' + (b.type || 'application/octet-stream') + ';base64,' + btoa(out)); }, function (e) { fin(r, false, e); }); };
      FR.prototype.abort = function () {}; FR.prototype.addEventListener = function (k, f) { this['on' + k] = f; };
      window.FileReader = FR;
    }
  } catch (e) {}
  /* r163: a browser too old for today's JavaScript (e.g. iOS 12) can't run the pages anyway: its errors say nothing about our code */
  var OLD = false; try { new Function('var a={};return a?.b??1'); } catch (e) { OLD = true; }
  /* r164: tell that visitor why the page doesn't work, in their language, instead of a blank or broken page */
  if (OLD) {
    var TX = { de: ['Dein Browser ist zu alt', 'Diese Seite braucht einen neueren Browser. Bitte aktualisiere dein Handy (Einstellungen → Softwareupdate) oder öffne den Link auf einem anderen Handy oder Computer.'],
      en: ['Your browser is too old', 'This page needs a newer browser. Please update your phone (Settings → Software Update) or open the link on another phone or computer.'],
      fr: ['Votre navigateur est trop ancien', 'Cette page nécessite un navigateur plus récent. Mettez à jour votre téléphone (Réglages → Mise à jour logicielle) ou ouvrez le lien sur un autre téléphone ou ordinateur.'],
      it: ['Il tuo browser è troppo vecchio', 'Questa pagina richiede un browser più recente. Aggiorna il telefono (Impostazioni → Aggiornamento software) o apri il link su un altro telefono o computer.'],
      es: ['Tu navegador es demasiado antiguo', 'Esta página necesita un navegador más reciente. Actualiza tu móvil (Ajustes → Actualización de software) o abre el enlace en otro móvil u ordenador.'],
      pt: ['O teu navegador é demasiado antigo', 'Esta página precisa de um navegador mais recente. Atualiza o telemóvel (Definições → Atualização de software) ou abre o link noutro telemóvel ou computador.'],
      nl: ['Je browser is te oud', 'Deze pagina heeft een nieuwere browser nodig. Werk je telefoon bij (Instellingen → Software-update) of open de link op een andere telefoon of computer.'],
      pl: ['Twoja przeglądarka jest zbyt stara', 'Ta strona wymaga nowszej przeglądarki. Zaktualizuj telefon (Ustawienia → Uaktualnienia) lub otwórz link na innym telefonie lub komputerze.'],
      cs: ['Tvůj prohlížeč je příliš starý', 'Tato stránka potřebuje novější prohlížeč. Aktualizuj telefon (Nastavení → Aktualizace softwaru) nebo otevři odkaz na jiném telefonu či počítači.'],
      sk: ['Tvoj prehliadač je príliš starý', 'Táto stránka potrebuje novší prehliadač. Aktualizuj telefón (Nastavenia → Aktualizácia softvéru) alebo otvor odkaz na inom telefóne či počítači.'],
      hu: ['A böngésződ túl régi', 'Ehhez az oldalhoz újabb böngésző kell. Frissítsd a telefonod (Beállítások → Szoftverfrissítés), vagy nyisd meg a linket egy másik telefonon vagy számítógépen.'],
      hr: ['Tvoj preglednik je prestar', 'Ova stranica treba noviji preglednik. Ažuriraj mobitel (Postavke → Ažuriranje softvera) ili otvori poveznicu na drugom mobitelu ili računalu.'],
      sl: ['Tvoj brskalnik je prestar', 'Ta stran potrebuje novejši brskalnik. Posodobi telefon (Nastavitve → Posodobitev programske opreme) ali odpri povezavo na drugem telefonu ali računalniku.'],
      ro: ['Browserul tău este prea vechi', 'Această pagină are nevoie de un browser mai nou. Actualizează telefonul (Setări → Actualizare software) sau deschide linkul pe alt telefon sau computer.'],
      tr: ['Tarayıcınız çok eski', 'Bu sayfa daha yeni bir tarayıcı gerektiriyor. Telefonunuzu güncelleyin (Ayarlar → Yazılım Güncelleme) veya bağlantıyı başka bir telefonda ya da bilgisayarda açın.'],
      ru: ['Ваш браузер устарел', 'Для этой страницы нужен более новый браузер. Обновите телефон (Настройки → Обновление ПО) или откройте ссылку на другом телефоне или компьютере.'] };
    var show = function () {
      if (document.getElementById('rc-old')) return; var l = String((navigator.languages && navigator.languages[0]) || navigator.language || 'en').slice(0, 2).toLowerCase(), t = TX[l] || TX.en;
      var d = document.createElement('div'); d.id = 'rc-old'; d.setAttribute('role', 'alert');
      d.style.cssText = 'position:fixed;left:0;right:0;top:0;bottom:0;z-index:2147483647;background:#F4F2ED;color:#141414;display:flex;align-items:center;justify-content:center;padding:24px;font:16px/1.5 -apple-system,Helvetica,Arial,sans-serif;text-align:center';
      d.innerHTML = '<div style="max-width:360px"><div style="width:56px;height:56px;border-radius:16px;background:#141414;color:#fff;margin:0 auto 18px;font:600 28px/56px Helvetica,Arial,sans-serif">!</div><h1 style="font-size:22px;line-height:1.25;margin:0 0 10px"></h1><p style="margin:0;color:#55585F"></p></div>';
      d.querySelector('h1').textContent = t[0]; d.querySelector('p').textContent = t[1]; document.body.appendChild(d);
    };
    if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
  }
  /* r163: not ours: in-app browsers of Facebook/Instagram (iOS and Android), Firefox for iOS, crypto-wallet extensions, cancelled
     requests and a dropped connection, and React complaining about text a browser translation changed */
  var NET = /^(TypeError: )?(Load failed|Failed to fetch|NetworkError when attempting to fetch resource\.?|The network connection was lost\.?|cancelled|The Internet connection appears to be offline\.?|Network request failed)$/i;
  var INJ = /SCDynimacBridge|WebViewJavascriptBridge|__gCrWeb|gCrWeb|_AutofillCallbackHandler|ucbrowser|MiuiBrowser|vivoNews|tt\.miniProgram|AlipayJSBridge|WeixinJSBridge/;
  /* code an app or browser injects runs inside the page and is reported at the page's own address, never from a .js file of ours */
  var injected = function (stack) { var st = String(stack || ''); if (!st) return false; return !/\.js[:?]|\/_next\//.test(st); };
  var NOISE = /Java object is gone|iabjs:\/\/|dispatchToBridge|sendDataToNative|_META\.IABInnerFrame|__firefox__|window\.ethereum|webkit\.messageHandlers|AbortError|aborted without reason|Fetch is aborted|The operation was aborted|^Load failed$|^Failed to fetch$|NetworkError when attempting to fetch/;
  var translated = function () { try { return /translated-(ltr|rtl)/.test(document.documentElement.className) || !!document.querySelector('font[style*="vertical-align"]'); } catch (e) { return false; } };
  /* r163: a new release while the page was open (or a dropped connection) leaves a piece of the app missing: reload once, quietly */
  function reloadOnce() { try { var k = 'rc-reload-at', t = +sessionStorage.getItem(k) || 0; if (Date.now() - t < 60000) return false; sessionStorage.setItem(k, String(Date.now())); location.reload(); return true; } catch (e) { return false; } }
  var trail = [], sent = 0, seen = {}, t0 = Date.now(), V = '';
  try { V = (document.currentScript && document.currentScript.getAttribute('data-v')) || ''; } catch (e) {}
  function scrub(s) { return String(s == null ? '' : s).replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '[email]').replace(/\b[A-Za-z0-9_-]{24,}\b/g, ':token').replace(/\d{6,}/g, '#'); }
  function path() { return location.pathname.split('/').map(function (x) { return /^[0-9a-f]{20,}$/i.test(x) || (/^[A-Za-z0-9_-]{24,}$/.test(x) && /\d/.test(x)) ? ':token' : x; }).join('/'); }
  function crumb(k, n) { trail.push({ k: k, n: scrub(n).slice(0, 60), p: path() + (/^\/(dashboard|admin)/.test(location.pathname) ? location.hash.slice(0, 30) : ''), at: Date.now() }); if (trail.length > 15) trail.shift(); }
  crumb('load', document.title || '');
  var last = location.pathname + location.hash;
  setInterval(function () { var now = location.pathname + location.hash; if (now !== last) { last = now; crumb('page', document.title || ''); } }, 700);
  addEventListener('click', function (e) {
    var el = e.target && e.target.closest && e.target.closest('button,a,[role=button],[role=tab],[role=switch],input[type=checkbox],input[type=radio],select,summary,label');
    if (!el) return;
    if (el.closest('[data-notrack]')) { crumb('click', '(private)'); return; }
    var t = el.tagName === 'INPUT' || el.tagName === 'SELECT' ? (el.getAttribute('aria-label') || el.name || el.type) : (el.getAttribute('aria-label') || el.getAttribute('title') || el.innerText || el.textContent || el.tagName);
    crumb('click', String(t).replace(/\s+/g, ' ').trim());
  }, true);
  function shopId() { try { return typeof RC !== 'undefined' && RC && RC.shop ? RC.shop.id : ''; } catch (e) { return ''; } }
  function send(type, msg, src, stack) {
    msg = String(msg || '').slice(0, 300); stack = String(stack || '');
    if (type !== 'resource' && (NET.test(msg.trim()) || INJ.test(msg + '\n' + stack) || (type === 'js' && injected(stack) && !/\.js:/.test(src)))) return;
    if (OLD || NOISE.test(msg + '\n' + stack + '\n' + src) || (translated() && /removeChild|insertBefore|NotFoundError|Minified React error #4(18|19|21|23|25)/.test(msg + stack))) return;
    if (/ChunkLoadError|Loading (CSS )?chunk [\w-]+ failed/.test(msg) && reloadOnce()) return;
    if (type === 'resource' && Date.now() - t0 < 20000 && reloadOnce()) return;   // r190: right after opening, a missing file breaks the page: reload once, quietly
    if (type === 'resource' && seen.__res) return; if (type === 'resource') seen.__res = 1;   // a dropped connection fails every file at once: one report is enough
    if (!msg || /^Script error\.?$/i.test(msg) || /ResizeObserver loop/i.test(msg) || /(chrome|moz|safari(-web)?)-extension:\/\//.test(src + stack)) return;
    if (/Minified React error #4(18|19|21|23|25)/.test(msg)) stack = stack + '\n[page] ' + hydHint();
    var key = type + '|' + msg + '|' + src; if (seen[key] || sent >= 8) return; seen[key] = 1; sent++;
    var now = Date.now(), body = JSON.stringify({ type: type, msg: scrub(msg), src: scrub(src), stack: scrub(stack).slice(0, 2000), page: path(), hash: /^\/(dashboard|admin)/.test(location.pathname) ? location.hash.slice(0, 31) : '',
      trail: trail.map(function (x) { return { k: x.k, n: x.n, p: x.p, t: x.at - now }; }), v: V, lang: document.documentElement.lang || '', screen: innerWidth + 'x' + innerHeight, shop: shopId() });
    try { if (navigator.sendBeacon && navigator.sendBeacon('/api/err', new Blob([body], { type: 'application/json' }))) return; } catch (e) {}
    try { fetch('/api/err', { method: 'POST', body: body, keepalive: true, headers: { 'Content-Type': 'application/json' } }); } catch (e) {}
  }
  /* r190: hydration errors: React redraws the page by itself; note what did not come from us (extensions, in-app browsers) */
  function hydHint() { try { var x = [], add = function (k) { if (x.indexOf(k) < 0) x.push(k); };
      [].slice.call(document.querySelectorAll('body > *, head > *')).forEach(function (e) { var t = e.tagName.toLowerCase(); if (t.indexOf('-') > 0) add(t); });
      if (document.querySelector('[data-lastpass-icon-root],[data-lastpass-root]')) add('lastpass'); if (document.querySelector('grammarly-desktop-integration,[data-grammarly-shadow-root]')) add('grammarly');
      if (document.querySelector('[data-1p-ignore],com-1password-button')) add('1password'); if (document.querySelector('[bis_skin_checked]')) add('bis');
      if (translated()) add('translated'); var ua = navigator.userAgent || ''; if (/FBAN|FBAV|Instagram|Line\/|Snapchat|TikTok|musical_ly|; wv\)/.test(ua)) add('in-app');
      return x.length ? x.join(',') : 'nothing unusual'; } catch (e) { return '?'; } }
  function where(f, l, c) { return f ? String(f).split('?')[0].split('/').pop() + ':' + (l || 0) + ':' + (c || 0) : ''; }
  addEventListener('error', function (e) {
    var t = e.target;
    if (t && t !== window && t.tagName) {   // a script or stylesheet of ours that did not load
      var s = t.src || t.href || ''; if (/\/(dash|_next|vendor)\//.test(s) || /\/(app|site)\.css/.test(s)) send('resource', 'Could not load ' + String(s).split('?')[0].split('/').slice(-2).join('/'), '', '');
      return;
    }
    send('js', e.message || 'Error', where(e.filename, e.lineno, e.colno), e.error && e.error.stack);
  }, true);
  addEventListener('unhandledrejection', function (e) { var r = e.reason; if (r == null) return;   // r163: a rejection without any reason tells nothing
    var m = r.message || (typeof r === 'string' ? r : ''); if (!m) { try { m = 'Unhandled promise rejection: ' + (r.name || (r.constructor && r.constructor.name) || typeof r) + ' ' + JSON.stringify(r).slice(0, 160); } catch (x) { m = 'Unhandled promise rejection: ' + String(r).slice(0, 160); } }
    send('promise', m, '', r && r.stack); });
  var ce = console.error;
  console.error = function () { try { var a = arguments[0]; if (a instanceof Error) send('console', a.message, '', a.stack); } catch (x) {} return ce.apply(console, arguments); };
  window.rcReportError = function (err, ctx) { try { send('console', (ctx ? ctx + ': ' : '') + (err && err.message || err), '', err && err.stack); } catch (x) {} };
})();
