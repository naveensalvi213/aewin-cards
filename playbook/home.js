/* r175 · the homepage offer: "Bonus: your regulars playbook". Pick an industry, see the plays the setup switches on for it.
   Texts: public/playbook/<lang>.js (scripts/playbook), industry names: INDUSTRIES + the site's T (index.html). */
(function () {
  const box = document.getElementById('playbook'); if (!box) return;
  const sel = box.querySelector('#pbkInd'), body = box.querySelector('#pbkBody'), go = box.querySelector('#pbkGo');
  const S = window.RC_SITE; if (!S || !S.INDUSTRIES || !sel || !body) return;   // set by the page's own script (index.html)
  const INDUSTRIES = S.INDUSTRIES, tr = (de, en) => (S.T ? S.T(de, en) : en);
  const lang = () => (S.lang && S.lang()) || document.documentElement.lang || 'en';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const fill = (s, v) => String(s || '').replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m));
  const cache = {};
  const load = (l) => cache[l] || (cache[l] = new Promise((res) => { const s = document.createElement('script'); s.src = (document.querySelector('meta[name="rc-base"]')?.content || '') + 'playbook/' + l + '.js?v=175';
    s.onload = () => res(window.RC_PB && window.RC_PB.lang === l ? window.RC_PB : null); s.onerror = () => res(null); document.head.appendChild(s); })).then((pb) => pb || (l !== 'en' ? load('en') : null));
  let cur = 4;   // cafés: the most common first visitor
  try { const q = new URLSearchParams(location.search).get('industry'); if (q && /^\d+$/.test(q) && INDUSTRIES[+q]) cur = +q; } catch (e) {}
  const order = () => (S.indFind ? S.indFind('', (i) => tr(INDUSTRIES[i][1], INDUSTRIES[i][2]), lang()) : INDUSTRIES.map((d, i) => i));
  const options = () => { sel.innerHTML = order().map((i) => `<option value="${i}"${i === cur ? ' selected' : ''}>${esc(tr(INDUSTRIES[i][1], INDUSTRIES[i][2]))}</option>`).join(''); };
  const tick = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  async function paint() {
    const pb = await load(lang()); if (!pb) { body.innerHTML = ''; return; }
    const d = INDUSTRIES[cur], slug = d[0] || 'other', p = pb.ind[slug] || pb.ind.other, total = +d[9] || 10, tot1 = Math.min(20, total + 1);
    const v = { total, total1: tot1, paid: Math.max(1, total - 1), pct: Math.round(200 / tot1), half: Math.ceil(tot1 / 2), reward: tr(d[7], d[8]), days: p[3], after: p[4], gift: pb.ui.gift2 };
    const sig = pb.sig[slug] || pb.sig.other, plays = (pb.arche[p[0]] || pb.arche.retail);
    body.innerHTML = `<div class="pbk-sig"><span>${esc(pb.ui.sig)}</span><b>${esc(sig.t)}</b><p>${esc(sig.d)}</p></div>
      <ol class="pbk-list">${plays.map((k) => `<li><i aria-hidden="true">${tick}</i><div><b>${esc(fill(pb.plays[k].t, v))}</b><p>${esc(fill(pb.plays[k].d, v))}</p><em>${esc(pb.auto.includes(k) ? pb.ui.on : pb.ui.later)}</em></div></li>`).join('')}</ol>
      <div class="pbk-ask"><b>${esc(pb.plays.ask.t)}</b><p>${esc(fill(pb.plays.ask.d, v))}</p></div><p class="pbk-src">${esc(pb.ui.src)}</p>`;
    if (go) go.href = 'signup.html?industry=' + cur;
  }
  sel.onchange = () => { cur = +sel.value; paint(); };
  options(); paint();
  if (Array.isArray(S.onLang)) S.onLang.push(() => { options(); paint(); });
})();
