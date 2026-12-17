/* r193 · the partner offer on the website. A visitor who came through a partner's link (aewinautomates.com/p/CODE, cookie rc-ref)
   or a link with ?partner=CODE sees a slim bar: the discount, who recommended Aewin Automates, and the way to sign up.
   The code itself is applied on the sign-up page. Nothing is shown for unknown or paused codes. */
(function () {
  var URL_ = 'https://alqcuqhkgvcnmatxalws.supabase.co', KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFscWN1cWhrZ3Zjbm1hdHhhbHdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQyMjAwNTYsImV4cCI6MjEwOTc5NjA1Nn0.51bjiUCVRQvBfwneXiybB66EJyURto72VEl5f2xSMSE';
  try {
    if (/^\/(partner|signup|login|dashboard|admin)(\/|$)/.test(location.pathname)) return;
    var q = (new URLSearchParams(location.search).get('partner') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    var ck = (document.cookie.match(/(?:^|; )rc-ref=([A-Z0-9]{4,16})/) || [])[1] || '';
    var code = /^[A-Z0-9]{4,16}$/.test(q) ? q : ck;
    if (!code) return;
    try { if (sessionStorage.getItem('rc-offer-off') === code) return; } catch (e) {}
    var L = (document.documentElement.lang || 'en').slice(0, 2), D = window.RC_I18N || {};   // the page's language (some pages have their own script instead of site.js)
    var tr = function (de, en) { if (L === 'de') return de; if (L === 'en') return en; var k = String(de).replace(/\s+/g, ' ').trim(); return D[k] != null ? D[k] : en; };
    var tf = function (de, en, a) { return tr(de, en).replace(/\{(\d+)\}/g, function (m, i) { return a[+i] != null ? a[+i] : ''; }); };
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    fetch(URL_ + '/rest/v1/rpc/partner_code_check', { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_code: code }) })
      .then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
        if (!d || !d.ok) return;
        if (q && q !== ck) document.cookie = 'rc-ref=' + d.code + ';path=/;max-age=' + ((d.days || 90) * 86400) + ';samesite=lax' + (location.protocol === 'https:' ? ';secure' : '');
        var st = document.createElement('style');
        st.textContent = '.rc-offer{position:fixed;z-index:80;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));translate:-50% 0;display:flex;align-items:center;gap:12px;max-width:min(680px,calc(100vw - 24px));padding:8px 8px 8px 16px;border-radius:16px;background:var(--tx,#0C0C0E);color:var(--bg,#fff);box-shadow:0 20px 50px -18px rgba(0,0,0,.5);font:500 14px/1.3 var(--f-b,system-ui);animation:rcof .5s cubic-bezier(.2,1.2,.4,1) both}'
          + '@keyframes rcof{from{opacity:0;translate:-50% 20px}}.rc-offer b{font-weight:600}.rc-offer small{display:block;opacity:.7;font-size:12.5px;font-weight:400}.rc-offer .rc-of-t{flex:1;min-width:0}'
          + '.rc-offer a{flex:none;padding:10px 14px;border-radius:11px;background:var(--brand,#EE3B1F);color:#fff;text-decoration:none;font-weight:600;white-space:nowrap}'
          + '.rc-offer button{flex:none;width:32px;height:32px;border:0;border-radius:9px;background:none;color:inherit;opacity:.6;cursor:pointer;font-size:18px;line-height:1}.rc-offer button:hover{opacity:1}'
          + '@media (max-width:560px){.rc-offer{display:grid;grid-template-columns:minmax(0,1fr) auto;left:12px;right:12px;translate:none;max-width:none;padding:12px 8px 8px 14px;animation-name:rcofm}.rc-offer .rc-of-t{grid-column:1;grid-row:1}.rc-offer button{grid-column:2;grid-row:1}.rc-offer a{grid-column:1/-1;grid-row:2;text-align:center}}@keyframes rcofm{from{opacity:0;transform:translateY(20px)}}'
          + 'body:has(.mcta.show) .rc-offer{bottom:calc(92px + env(safe-area-inset-bottom,0px))}@media (prefers-reduced-motion:reduce){.rc-offer{animation:none}}';
        document.head.appendChild(st);
        var el = document.createElement('div'); el.className = 'rc-offer'; el.setAttribute('role', 'status');
        el.innerHTML = '<span class="rc-of-t"><b>' + esc(tf('{0} % Rabatt für {1} Monate', '{0} % off for {1} months', [d.discount, d.months])) + '</b><small>'
          + esc(tf('Empfohlen von {0}', 'Recommended by {0}', [d.name])) + ' · ' + esc(d.code) + '</small></span>'
          + '<a href="signup.html?partner=' + encodeURIComponent(d.code) + '">' + esc(tr('30 Tage gratis starten →', 'Start 30 days free →')) + '</a>'
          + '<button type="button" aria-label="' + esc(tr('Schließen', 'Close')) + '">×</button>';
        el.querySelector('button').onclick = function () { el.remove(); try { sessionStorage.setItem('rc-offer-off', d.code); } catch (e) {} };
        document.body.appendChild(el);
      }, function () {});
  } catch (e) {}
})();
