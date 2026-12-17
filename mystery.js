/* Aewin Automates · mystery rewards, full screen: wheel of fortune, scratch card, gift box, pick a card.
   The prize is decided by the server (o.draw); the game only reveals it. Every round wins, the chances can be shown.
     rcGame({ game: 'wheel'|'scratch'|'box'|'cards', prizes: [{id, name, w}], lang, cfg, R, who: 'customer'|'team',
              draw: async () => ({id, name}), showOdds, onDone(prize), onClose })
   Built on the website renderer (rwPalette, rwEffect). Same texts in all 14 languages. */
(function () {
  const LANGS = ['de', 'en', 'fr', 'it', 'es', 'pt', 'nl', 'pl', 'cs', 'sk', 'hu', 'hr', 'sl', 'ro', 'tr', 'ru'];
  const GX = {
    kick: ['ÜBERRASCHUNG', 'SURPRISE', 'SURPRISE', 'SORPRESA', 'SORPRESA', 'SURPRESA', 'VERRASSING', 'NIESPODZIANKA', 'PŘEKVAPENÍ', 'PREKVAPENIE', 'MEGLEPETÉS', 'IZNENAĐENJE', 'PRESENEČENJE', 'SURPRIZĂ'],
    t_wheel: ['Dreh am Glücksrad', 'Spin the wheel', 'Fais tourner la roue', 'Gira la ruota', 'Gira la ruleta', 'Gira a roda', 'Draai aan het rad', 'Zakręć kołem', 'Zatoč kolem', 'Zatoč kolesom', 'Pörgesd meg a kereket', 'Zavrti kotač', 'Zavrti kolo', 'Învârte roata'],
    t_scratch: ['Rubbel dein Los frei', 'Scratch your card', 'Gratte ton ticket', 'Gratta il tuo biglietto', 'Rasca tu tarjeta', 'Raspa o teu bilhete', 'Kras je lot open', 'Zdrap swój los', 'Setři svůj los', 'Zotri svoj žreb', 'Kaparj!', 'Ostruži svoju srećku', 'Postrgaj svojo srečko', 'Răzuiește biletul'],
    t_box: ['Öffne dein Geschenk', 'Open your gift', 'Ouvre ton cadeau', 'Apri il tuo regalo', 'Abre tu regalo', 'Abre o teu presente', 'Open je cadeau', 'Otwórz prezent', 'Otevři svůj dárek', 'Otvor svoj darček', 'Nyisd ki az ajándékod', 'Otvori svoj poklon', 'Odpri svoje darilo', 'Deschide-ți cadoul'],
    t_cards: ['Wähle eine Karte', 'Pick a card', 'Choisis une carte', 'Scegli una carta', 'Elige una carta', 'Escolhe uma carta', 'Kies een kaart', 'Wybierz kartę', 'Vyber si kartu', 'Vyber si kartu', 'Válassz egy kártyát', 'Odaberi kartu', 'Izberi karto', 'Alege o carte'],
    spin: ['Drehen', 'Spin', 'Tourner', 'Gira', 'Girar', 'Girar', 'Draaien', 'Zakręć', 'Zatočit', 'Zatočiť', 'Pörgetés', 'Zavrti', 'Zavrti', 'Învârte'],
    h_scratch: ['Mit dem Finger freirubbeln', 'Scratch with your finger', 'Gratte avec ton doigt', 'Gratta con il dito', 'Rasca con el dedo', 'Raspa com o dedo', 'Kras met je vinger', 'Zdrapuj palcem', 'Setři prstem', 'Zotri prstom', 'Kaparj az ujjaddal', 'Ostruži prstom', 'Postrgaj s prstom', 'Răzuiește cu degetul'],
    h_box: ['Tippe auf das Geschenk', 'Tap the gift', 'Touche le cadeau', 'Tocca il regalo', 'Toca el regalo', 'Toca no presente', 'Tik op het cadeau', 'Dotknij prezentu', 'Klepni na dárek', 'Ťukni na darček', 'Koppints az ajándékra', 'Dodirni poklon', 'Tapni darilo', 'Atinge cadoul'],
    h_cards: ['Tippe auf eine Karte', 'Tap a card', 'Touche une carte', 'Tocca una carta', 'Toca una carta', 'Toca numa carta', 'Tik op een kaart', 'Dotknij karty', 'Klepni na kartu', 'Ťukni na kartu', 'Koppints egy kártyára', 'Dodirni kartu', 'Tapni karto', 'Atinge o carte'],
    reveal: ['Alles aufdecken', 'Reveal all', 'Tout découvrir', 'Scopri tutto', 'Destapar todo', 'Revelar tudo', 'Alles onthullen', 'Odkryj wszystko', 'Odkrýt vše', 'Odkryť všetko', 'Mindent felfed', 'Otkrij sve', 'Razkrij vse', 'Dezvăluie tot'],
    won: ['Du hast gewonnen', 'You won', 'Tu as gagné', 'Hai vinto', 'Has ganado', 'Ganhaste', 'Je hebt gewonnen', 'Wygrywasz', 'Vyhráváš', 'Vyhrávaš', 'Nyereményed', 'Osvojio/la si', 'Zadel/a si', 'Ai câștigat'],
    to_reward: ['Zur Belohnung', 'To my reward', 'Vers ma récompense', 'Al mio premio', 'A mi premio', 'Para a minha recompensa', 'Naar mijn beloning', 'Do nagrody', 'K odměně', 'K odmene', 'A jutalmamhoz', 'Na nagradu', 'K nagradi', 'La recompensă'],
    done: ['Fertig', 'Done', 'Terminé', 'Fatto', 'Listo', 'Concluído', 'Klaar', 'Gotowe', 'Hotovo', 'Hotovo', 'Kész', 'Gotovo', 'Končano', 'Gata'],
    terms: ["Jede Runde gewinnt eine echte Belohnung. Keine Barauszahlung, nicht übertragbar. Veranstalter ist {shop}, nicht Apple oder Google.", "Every round wins a real reward. No cash payout, not transferable. Run by {shop}, not by Apple or Google.", "Chaque partie gagne une vraie récompense. Pas de paiement en espèces, non transférable. Organisé par {shop}, pas par Apple ni Google.", "Ogni giro vince un premio vero. Nessun pagamento in denaro, non cedibile. Organizzato da {shop}, non da Apple o Google.", "Cada ronda gana un premio real. Sin pago en efectivo, no transferible. Lo organiza {shop}, no Apple ni Google.", "Cada jogada ganha uma recompensa real. Sem pagamento em dinheiro, não transmissível. Organizado por {shop}, não pela Apple nem pela Google.", "Elke ronde wint een echte beloning. Geen uitbetaling in geld, niet overdraagbaar. Georganiseerd door {shop}, niet door Apple of Google.", "Każda runda wygrywa prawdziwą nagrodę. Bez wypłaty gotówki, nieprzenoszalna. Organizator: {shop}, nie Apple ani Google.", "Každé kolo vyhrává skutečnou odměnu. Bez výplaty v hotovosti, nepřenosné. Pořádá {shop}, ne Apple ani Google.", "Každé kolo vyhráva skutočnú odmenu. Bez vyplatenia v hotovosti, neprenosné. Organizuje {shop}, nie Apple ani Google.", "Minden kör valódi jutalmat nyer. Készpénzre nem váltható, nem átruházható. Szervező: {shop}, nem az Apple vagy a Google.", "Svaka runda osvaja pravu nagradu. Bez isplate u gotovini, nije prenosivo. Organizator je {shop}, a ne Apple ili Google.", "Vsak krog zadene pravo nagrado. Brez izplačila v gotovini, ni prenosljivo. Organizator je {shop}, ne Apple ali Google.", "Fiecare rundă câștigă o recompensă reală. Fără plată în bani, netransferabil. Organizat de {shop}, nu de Apple sau Google."],
    odds: ['Gewinnchancen', 'Chances', 'Chances de gain', 'Probabilità di vincita', 'Probabilidades', 'Probabilidades', 'Winkansen', 'Szanse na wygraną', 'Šance na výhru', 'Šance na výhru', 'Nyerési esélyek', 'Šanse za dobitak', 'Možnosti za dobitek', 'Șanse de câștig'],
    always: ['Jede Runde gewinnt.', 'Every round wins.', 'Chaque partie gagne.', 'Ogni giro vince.', 'Siempre hay premio.', 'Todas as jogadas ganham.', 'Elke ronde wint.', 'Każda runda wygrywa.', 'Každé kolo vyhrává.', 'Každé kolo vyhráva.', 'Minden kör nyer.', 'Svaka runda dobiva.', 'Vsak krog zmaga.', 'Fiecare rundă câștigă.'],
    err: ['Keine Verbindung. Bitte nochmal versuchen.', 'No connection. Please try again.', 'Pas de connexion. Réessaie.', 'Nessuna connessione. Riprova.', 'Sin conexión. Inténtalo de nuevo.', 'Sem ligação. Tenta de novo.', 'Geen verbinding. Probeer het opnieuw.', 'Brak połączenia. Spróbuj ponownie.', 'Žádné připojení. Zkus to znovu.', 'Žiadne pripojenie. Skús to znova.', 'Nincs kapcsolat. Próbáld újra.', 'Nema veze. Pokušaj ponovno.', 'Ni povezave. Poskusi znova.', 'Fără conexiune. Încearcă din nou.'],
    retry: ['Nochmal versuchen', 'Try again', 'Réessayer', 'Riprova', 'Reintentar', 'Tentar de novo', 'Opnieuw proberen', 'Spróbuj ponownie', 'Zkusit znovu', 'Skúsiť znova', 'Újrapróbálás', 'Pokušaj ponovno', 'Poskusi znova', 'Încearcă din nou'],
    close: ['Schließen', 'Close', 'Fermer', 'Chiudi', 'Cerrar', 'Fechar', 'Sluiten', 'Zamknij', 'Zavřít', 'Zavrieť', 'Bezárás', 'Zatvori', 'Zapri', 'Închide'],
    play: ['Überraschung aufdecken', 'Reveal your surprise', 'Découvre ta surprise', 'Scopri la sorpresa', 'Descubre tu sorpresa', 'Descobre a tua surpresa', 'Onthul je verrassing', 'Odkryj niespodziankę', 'Odhal překvapení', 'Odhaľ prekvapenie', 'Fedd fel a meglepetést', 'Otkrij iznenađenje', 'Razkrij presenečenje', 'Descoperă surpriza'],
    unlock_myst: ["Deine Überraschung wartet auf dich. Jede Runde gewinnt.", "Your surprise is waiting for you. Every round wins.", "Ta surprise t’attend. Chaque partie gagne.", "La tua sorpresa ti aspetta. Ogni giro vince.", "Tu sorpresa te espera. Siempre hay premio.", "A tua surpresa está à tua espera. Todas as jogadas ganham.", "Je verrassing wacht op je. Elke ronde wint.", "Twoja niespodzianka czeka. Każda runda wygrywa.", "Tvoje překvapení na tebe čeká. Každé kolo vyhrává.", "Tvoje prekvapenie na teba čaká. Každé kolo vyhráva.", "Vár a meglepetésed. Minden kör nyer.", "Tvoje iznenađenje te čeka. Svaka runda dobiva.", "Tvoje presenečenje te čaka. Vsak krog zmaga.", "Surpriza ta te așteaptă. Fiecare rundă câștigă."],
    team_top: ['Zeig das deinem Kunden', 'Show this to your customer', 'Montre ça à ton client', 'Mostralo al tuo cliente', 'Enséñaselo a tu cliente', 'Mostra isto ao teu cliente', 'Laat dit aan je klant zien', 'Pokaż to klientowi', 'Ukaž to zákazníkovi', 'Ukáž to zákazníkovi', 'Mutasd meg a vendégnek', 'Pokaži ovo kupcu', 'Pokaži to stranki', 'Arată-i asta clientului']
  };
  /* r92 · Turkish and Russian (positions 14 and 15) */
  for (const [k, v] of Object.entries({ kick: ['SÜRPRİZ', 'СЮРПРИЗ'], t_wheel: ['Çarkı çevir', 'Крутите колесо'], t_scratch: ['Kazı kazanını kazı', 'Сотрите защитный слой'],
    t_box: ['Hediyeni aç', 'Откройте подарок'], t_cards: ['Bir kart seç', 'Выберите карту'], spin: ['Çevir', 'Крутить'], h_scratch: ['Parmağınla kazı', 'Сотрите пальцем'],
    h_box: ['Hediyeye dokun', 'Нажмите на подарок'], h_cards: ['Bir karta dokun', 'Нажмите на карту'], reveal: ['Hepsini aç', 'Открыть всё'], won: ['Kazandın', 'Вы выиграли'],
    to_reward: ['Ödülüme git', 'К моей награде'], done: ['Tamam', 'Готово'],
    terms: ['Her tur gerçek bir ödül kazanır. Nakit ödeme yok, devredilemez. Düzenleyen {shop}, Apple veya Google değil.', 'Каждый раунд выигрывает настоящую награду. Без выплаты деньгами, не подлежит передаче. Организатор — {shop}, а не Apple или Google.'],
    odds: ['Kazanma şansı', 'Шансы'], always: ['Her tur kazanır.', 'Каждый раунд выигрывает.'], err: ['Bağlantı yok. Lütfen tekrar dene.', 'Нет соединения. Попробуйте ещё раз.'],
    retry: ['Tekrar dene', 'Попробовать снова'], close: ['Kapat', 'Закрыть'], play: ['Sürprizini aç', 'Откройте сюрприз'],
    unlock_myst: ['Sürprizin seni bekliyor. Her tur kazanır.', 'Вас ждёт сюрприз. Каждый раунд выигрывает.'], team_top: ['Bunu müşterine göster', 'Покажите это клиенту'] }))
    if (GX[k] && GX[k].length === 14) GX[k].push(...v);
  window.rcGameTexts = GX;   // for the translation check
  const gt = (lang, k) => { const a = GX[k]; return a[Math.max(0, LANGS.indexOf(lang))] || a[1]; };
  window.rcGameText = gt;
  const CSS = `
.rg{position:fixed;inset:0;z-index:2100;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(12px,2.4vh,22px);padding:calc(18px + env(safe-area-inset-top,0px)) 18px calc(20px + env(safe-area-inset-bottom,0px));
  background:radial-gradient(110% 75% at 50% 40%,var(--rg-glow,#3a2a08) 0%,transparent 64%),var(--rg-bg,#0B0B0D);color:#F3F1EC;text-align:center;opacity:0;transition:opacity .35s;overflow:hidden;font-family:var(--f-b,system-ui);-webkit-user-select:none;user-select:none;touch-action:manipulation}
.rg.in{opacity:1}.rg.out{opacity:0;transition:opacity .4s}
.rg canvas.rg-fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:6}
.rg-x{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:12px;z-index:8;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:#fff;cursor:pointer;display:grid;place-items:center}
.rg-x svg{width:20px;height:20px}
.rg-top{font:500 12px/1 var(--f-m,monospace);letter-spacing:.14em;text-transform:uppercase;opacity:.6;min-height:12px}
.rg-kick{font:600 12px/1 var(--f-m,monospace);letter-spacing:.32em;color:var(--rg-gold,#F2D27A)}
.rg-title{font:500 clamp(26px,4.8vh,46px)/1.04 var(--f-d,system-ui);letter-spacing:-.035em;max-width:92vw}
.rg-stage{position:relative;width:min(84vw,46vh,420px);aspect-ratio:1;display:grid;place-items:center;z-index:2}
.rg-hint{font:500 14px/1.4 var(--f-b,system-ui);opacity:.7;min-height:20px}
.rg-btn{min-width:200px;height:56px;padding:0 28px;border:0;border-radius:28px;cursor:pointer;background:var(--rg-gold,#F2D27A);color:var(--rg-ink,#1d1606);font:600 17px/1 var(--f-b,system-ui);box-shadow:0 14px 34px -14px var(--rg-gold,#F2D27A);transition:transform .15s,opacity .2s}
.rg-btn:active{transform:scale(.97)}.rg-btn[disabled]{opacity:.5}
.rg-btn.ghost{background:rgba(255,255,255,.12);color:#fff;box-shadow:none}
.rg-foot{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:12.5px;opacity:.65}
.rg-terms{display:block!important;font-size:12px;opacity:.75;line-height:1.4;padding-top:6px}.rg-odds{border:0;background:none;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:4px}
.rg-oddl{display:none;margin:0;padding:10px 14px;border-radius:12px;background:rgba(255,255,255,.08);list-style:none;text-align:left;min-width:220px}
.rg-oddl.on{display:block}.rg-oddl li{display:flex;justify-content:space-between;gap:18px;padding:3px 0}
.rg-res{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;opacity:0;pointer-events:none;transition:opacity .5s;background:radial-gradient(90% 60% at 50% 45%,var(--rg-glow,#3a2a08),transparent 70%),var(--rg-bg,#0B0B0D)}
.rg-res.on{opacity:1;pointer-events:auto}
.rg-res .rg-prize{font:600 clamp(34px,7vh,64px)/1.02 var(--f-d,system-ui);letter-spacing:-.04em;max-width:90vw;overflow-wrap:anywhere;background:linear-gradient(100deg,#fff 20%,var(--rg-gold,#F2D27A) 50%,#fff 80%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rggl 3s ease-in-out infinite}
@keyframes rggl{0%,100%{background-position:100% 0}50%{background-position:0 0}}
.rg-res .rg-prize{transform:scale(.6);transition:transform .7s cubic-bezier(.2,1.6,.4,1)}.rg-res.on .rg-prize{transform:none}
.rg-err{color:#FFB4A8;font-size:14px}
/* wheel */
.rg-wheel{position:relative;width:100%;height:100%}
.rg-wheel canvas{width:100%;height:100%;display:block;border-radius:50%;box-shadow:0 30px 80px -30px rgba(0,0,0,.8),0 0 0 6px rgba(255,255,255,.08)}
.rg-pin{position:absolute;left:50%;top:-6px;width:34px;height:42px;translate:-50% 0;z-index:2;filter:drop-shadow(0 4px 6px rgba(0,0,0,.4))}
.rg-hub{position:absolute;left:50%;top:50%;width:22%;height:22%;translate:-50% -50%;border-radius:50%;background:var(--rg-gold,#F2D27A);box-shadow:0 6px 18px rgba(0,0,0,.45),inset 0 -4px 0 rgba(0,0,0,.15);display:grid;place-items:center;overflow:hidden}
.rg-hub img{width:72%;height:72%;object-fit:contain;border-radius:50%}
/* scratch */
.rg-scr{position:relative;width:100%;aspect-ratio:1.45;border-radius:22px;overflow:hidden;background:#fff;color:#1d1606;box-shadow:0 30px 80px -30px rgba(0,0,0,.8);touch-action:none}
.rg-scr .under{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:16px;background:linear-gradient(135deg,#fff,#FFF6DD)}
.rg-scr .under small{font:600 11px/1 var(--f-m,monospace);letter-spacing:.2em;opacity:.55}
.rg-scr .under b{font:600 clamp(22px,4.6vh,36px)/1.05 var(--f-d,system-ui);letter-spacing:-.03em;overflow-wrap:anywhere}
.rg-scr canvas{position:absolute;inset:0;width:100%;height:100%;cursor:crosshair}
/* box */
.rg-box{position:relative;width:62%;aspect-ratio:1;cursor:pointer;border:0;background:none;padding:0}
.rg-box .body{position:absolute;left:6%;right:6%;bottom:0;height:62%;border-radius:10px;background:linear-gradient(135deg,var(--rg-a),var(--rg-b));box-shadow:0 30px 60px -24px rgba(0,0,0,.7),inset 0 -10px 0 rgba(0,0,0,.12)}
.rg-box .lid{position:absolute;left:0;right:0;top:22%;height:20%;border-radius:10px;background:linear-gradient(135deg,var(--rg-b),var(--rg-a));box-shadow:0 10px 18px -8px rgba(0,0,0,.5);transition:transform .9s cubic-bezier(.3,1.4,.4,1),opacity .9s}
.rg-box .rib{position:absolute;left:50%;width:14%;translate:-50% 0;top:22%;bottom:0;background:var(--rg-gold,#F2D27A);box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.rg-box .bow{position:absolute;left:50%;top:4%;width:46%;height:22%;translate:-50% 0;transition:transform .9s cubic-bezier(.3,1.4,.4,1),opacity .9s}
.rg-box .bow::before,.rg-box .bow::after{content:"";position:absolute;bottom:0;width:48%;height:100%;border:6px solid var(--rg-gold,#F2D27A);border-radius:50% 50% 10% 50%}
.rg-box .bow::before{left:0;transform:rotate(-18deg)}.rg-box .bow::after{right:0;transform:scaleX(-1) rotate(-18deg)}
.rg-box.s1{animation:rgshake .45s}.rg-box.s2{animation:rgshake .45s 2}
@keyframes rgshake{20%{transform:rotate(-6deg)}40%{transform:rotate(6deg) scale(1.03)}60%{transform:rotate(-4deg)}80%{transform:rotate(3deg)}}
.rg-box.open .lid{transform:translateY(-140%) rotate(-24deg);opacity:0}.rg-box.open .bow{transform:translateY(-220%) rotate(30deg);opacity:0}
/* cards */
.rg-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:4%;width:100%;align-self:center;perspective:1000px}
.rg-cd{position:relative;aspect-ratio:.68;border:0;padding:0;background:none;cursor:pointer;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.3,1.3,.4,1)}
.rg-cd:hover:not(.flip){transform:translateY(-6px)}
.rg-cd.flip{transform:rotateY(180deg)}
.rg-cd>span{position:absolute;inset:0;border-radius:14px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:grid;place-items:center;padding:8px;box-shadow:0 18px 40px -18px rgba(0,0,0,.7)}
.rg-cd .bk{background:linear-gradient(135deg,var(--rg-a),var(--rg-b));border:3px solid rgba(255,255,255,.25)}
.rg-cd .bk svg{width:38%;height:38%;color:var(--rg-gold,#F2D27A)}
.rg-cd .fr{transform:rotateY(180deg);background:#fff;color:#1d1606;font:600 clamp(13px,2vh,17px)/1.15 var(--f-d,system-ui);overflow-wrap:anywhere}
.rg-cd.dim .fr{opacity:.45}
.rg-cd.win .fr{box-shadow:0 0 0 4px var(--rg-gold,#F2D27A),0 20px 50px -14px var(--rg-gold,#F2D27A)}
@media (prefers-reduced-motion:reduce){.rg-res .rg-prize{animation:none}.rg-box.s1,.rg-box.s2{animation:none}}`;
  let styled = false, audio = null;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function ac() { try { if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); } catch (e) {} return audio; }
  function tone(f, d, g, delay, type) { const a = ac(); if (!a || a.state !== 'running') return; const t = a.currentTime + (delay || 0), o = a.createOscillator(), v = a.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + 0.008); v.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(v).connect(a.destination); o.start(t); o.stop(t + d + 0.05); }
  const tick = (on) => on && tone(1800, 0.04, 0.05, 0, 'square');
  const fanfare = (on) => on && [784, 987.8, 1174.7, 1568, 1975.5].forEach((f, i) => { tone(f, 1.5, 0.1, i * 0.085); tone(f * 2.01, 0.8, 0.03, i * 0.085); });
  const vib = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
  const lumHex = (h) => { const n = parseInt(String(h).slice(1, 7), 16); return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };

  window.rcGame = function (o) {
    if (!styled) { const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); styled = true; }
    ac();   // the tap that opened the game unlocks sound
    const lang = LANGS.includes(o.lang) ? o.lang : 'de', tx = (k) => gt(lang, k), cfg = o.cfg || {}, R = Object.assign({}, typeof RW_DEF !== 'undefined' ? RW_DEF : {}, o.R || {});
    const P = typeof rwPalette === 'function' ? rwPalette(R, cfg) : { fx: ['#E9C46A', '#F2D27A', '#C9971C'], stops: ['#6E4F10', '#C9971C', '#FFF1C1'] };
    const game = ['wheel', 'scratch', 'box', 'cards'].includes(o.game) ? o.game : 'wheel', who = o.who || 'customer', sound = R.sound !== false;
    const prizes = (o.prizes || []).filter((p) => p && p.name).slice(0, 8); if (!prizes.length) return null;
    const sum = prizes.reduce((s, p) => s + Math.max(1, +p.w || 1), 0), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = document.createElement('div'); el.className = 'rg'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', tx('kick'));
    const gold = P.fx[1] || '#F2D27A', a = P.stops[1] || '#C9971C', b = P.stops[Math.min(4, P.stops.length - 1)] || '#6E4F10';
    el.style.setProperty('--rg-glow', P.fx[0] + '55'); el.style.setProperty('--rg-gold', gold); el.style.setProperty('--rg-ink', lumHex(gold) > 0.55 ? '#1d1606' : '#FFFFFF');
    el.style.setProperty('--rg-a', a); el.style.setProperty('--rg-b', b); if (R.bgstyle === 'brand' && cfg.bg) el.style.setProperty('--rg-bg', cfg.bg);
    const title = { wheel: tx('t_wheel'), scratch: tx('t_scratch'), box: tx('t_box'), cards: tx('t_cards') }[game];
    const odds = prizes.map((p) => `<li><span>${esc(p.name)}</span><b>${(Math.round(Math.max(1, +p.w || 1) / sum * 1000) / 10).toLocaleString(lang)} %</b></li>`).join('');
    el.innerHTML = `<canvas class="rg-fx"></canvas>
      <button class="rg-x" type="button" aria-label="${esc(tx('close'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>
      <div class="rg-top">${esc(who === 'team' ? tx('team_top') : cfg.shop || '')}</div><div class="rg-kick">${esc(tx('kick'))}</div><div class="rg-title">${esc(title)}</div>
      <div class="rg-stage"></div><div class="rg-hint" aria-live="polite"></div><div class="rg-act"></div>
      <div class="rg-foot"><span>${esc(tx('always'))}</span><button class="rg-odds" type="button">${esc(tx('odds'))}</button><ul class="rg-oddl">${odds}<li class="rg-terms">${esc(tx('terms').replace('{shop}', cfg.shop || ''))}</li></ul></div>
      <div class="rg-res"><div class="rg-kick">${esc(tx('won'))}</div><div class="rg-prize"></div><div class="rg-resact"></div></div>`;
    ['click', 'pointerdown', 'mousedown', 'touchstart'].forEach((t) => el.addEventListener(t, (e) => e.stopPropagation()));   // taps in the game never reach the page behind it
    document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('in'));
    const q = (s) => el.querySelector(s), stage = q('.rg-stage'), hint = q('.rg-hint'), act = q('.rg-act'), fx = q('.rg-fx');
    let closed = false, prize = null, drawing = null, stops = [], timers = [];
    const later = (ms, f) => timers.push(setTimeout(f, ms));
    const close = () => { if (closed) return; closed = true; timers.forEach(clearTimeout); stops.forEach((s) => { try { s(); } catch (e) {} }); el.classList.add('out'); setTimeout(() => el.remove(), 420); removeEventListener('keydown', key); o.onClose && o.onClose(prize); };
    const key = (e) => { if (e.key === 'Escape') close(); }; addEventListener('keydown', key);
    q('.rg-x').onclick = close;
    const ob = q('.rg-odds'); if (ob) ob.onclick = () => q('.rg-oddl').classList.toggle('on');
    /* the server's answer; asked once, kept for retries of the animation */
    const getPrize = () => { if (prize) return Promise.resolve(prize); if (!drawing) drawing = withTimeout(Promise.resolve().then(o.draw), 12000).then((p) => { if (!p || !p.name) throw new Error('no prize'); prize = p; return p; }).catch((e) => { drawing = null; throw e; }); return drawing; };
    const fail = (restart) => { hint.innerHTML = `<span class="rg-err">${esc(tx('err'))}</span>`; act.innerHTML = `<button class="rg-btn ghost" type="button">${esc(tx('retry'))}</button>`; act.querySelector('button').onclick = () => { act.innerHTML = ''; restart(); }; };
    const win = () => {
      const r = q('.rg-res'); q('.rg-prize').textContent = prize.name; r.classList.add('on'); fanfare(sound); vib([40, 60, 120]);
      if (!reduce && typeof rwEffect === 'function') try { stops.push(rwEffect(fx, R.effect === 'stamps' ? 'confetti' : R.effect || 'confetti', R, cfg, [innerWidth / 2, innerHeight * 0.42])); } catch (e) {}
      const ra = q('.rg-resact'); ra.innerHTML = `<button class="rg-btn" type="button">${esc(who === 'team' ? tx('done') : tx('to_reward'))}</button>`;
      later(400, () => { const bt = ra.querySelector('button'); bt.onclick = () => { const p = prize; closed = true; timers.forEach(clearTimeout); stops.forEach((s) => { try { s(); } catch (e) {} }); el.classList.add('out'); setTimeout(() => el.remove(), 420); removeEventListener('keydown', key); o.onDone && o.onDone(p); }; bt.focus(); });
    };

    /* ---- wheel: segment size = chance, the wheel lands inside the winning segment ---- */
    if (game === 'wheel') {
      stage.innerHTML = `<div class="rg-wheel"><svg class="rg-pin" viewBox="0 0 34 42"><path d="M17 41L3 14a14 14 0 1128 0z" fill="#fff"/><circle cx="17" cy="14" r="6" fill="${esc(a)}"/></svg><canvas width="840" height="840"></canvas><div class="rg-hub">${cfg.logoData ? `<img src="${esc(cfg.logoData)}" alt="">` : ''}</div></div>`;
      const cv = stage.querySelector('canvas'), c = cv.getContext('2d'), S = 840, cx = S / 2, R0 = S / 2 - 6;
      const segs = []; let acc = 0; prizes.forEach((p) => { const w = Math.max(1, +p.w || 1) / sum * Math.PI * 2; segs.push({ p, a0: acc, a1: acc + w }); acc += w; });
      const cols = [P.stops[1] || a, P.stops[2] || '#FFF1C1', P.stops[4] || b, P.stops[3] || gold, P.fx[2] || a, P.fx[0] || gold];   // light and dark alternate
      const draw = (rot) => { c.clearRect(0, 0, S, S); c.save(); c.translate(cx, cx); c.rotate(rot);
        segs.forEach((s, i) => { let col = cols[i % cols.length]; if (segs.length > 1 && i === segs.length - 1 && col === cols[0]) col = cols[3];   // neighbours never share a colour
          c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R0, s.a0 - Math.PI / 2, s.a1 - Math.PI / 2); c.closePath(); c.fillStyle = col; c.fill();
          c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 4; c.stroke();
          const mid = (s.a0 + s.a1) / 2 - Math.PI / 2, span = s.a1 - s.a0; if (span < 0.12) return;
          c.save(); c.rotate(mid); c.fillStyle = lumHex(c.fillStyle) > 0.55 ? '#1d1606' : '#ffffff'; c.textAlign = 'right'; c.textBaseline = 'middle';
          let fs = Math.max(20, Math.min(40, span * 120)), t = s.p.name; const maxw = R0 * 0.7; c.font = `600 ${fs}px "Geist", Arial, sans-serif`;
          while (c.measureText(t).width > maxw && fs > 20) { fs -= 2; c.font = `600 ${fs}px "Geist", Arial, sans-serif`; }   // smaller before shorter
          while (c.measureText(t).width > maxw && t.length > 3) t = t.slice(0, -2) + '…';
          c.fillText(t, R0 - 26, 0); c.restore(); });
        c.restore(); c.beginPath(); c.arc(cx, cx, R0, 0, Math.PI * 2); c.lineWidth = 10; c.strokeStyle = 'rgba(255,255,255,.18)'; c.stroke(); };
      let rot = 0; draw(rot);
      const start = () => {
        hint.textContent = ''; act.innerHTML = ''; let spinning = true, last = performance.now(), speed = 0, lastSeg = -1;
        const segAt = (r) => { const at = ((-r % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2); return segs.findIndex((s) => at >= s.a0 && at < s.a1); };
        const free = (now) => { if (!spinning || closed) return; const dt = Math.min(50, now - last); last = now; speed = Math.min(0.022, speed + 0.0006 * dt / 16); rot += speed * dt; draw(rot); const sg = segAt(rot); if (sg !== lastSeg) { lastSeg = sg; tick(sound); } requestAnimationFrame(free); };
        requestAnimationFrame(free);
        getPrize().then((p) => {
          const i = Math.max(0, segs.findIndex((s) => s.p.id === p.id || s.p.name === p.name)), s = segs[i], inner = s.a0 + (s.a1 - s.a0) * (0.18 + Math.random() * 0.64);
          const minTurns = 4 + Math.floor(Math.random() * 2), cur = rot, base = Math.ceil((cur + minTurns * Math.PI * 2) / (Math.PI * 2)) * Math.PI * 2, target = base - inner + Math.PI * 2;
          spinning = false; const t0 = performance.now(), D = reduce ? 600 : 4200, from = rot;
          const ease = (t) => 1 - Math.pow(1 - t, 4);
          const land = (now) => { if (closed) return; const k = Math.min(1, (now - t0) / D); rot = from + (target - from) * ease(k); draw(rot); const sg = segAt(rot); if (sg !== lastSeg) { lastSeg = sg; tick(sound); vib(4); } if (k < 1) requestAnimationFrame(land); else later(450, win); };
          requestAnimationFrame(land);
        }).catch(() => { spinning = false; fail(start); });
      };
      act.innerHTML = `<button class="rg-btn" type="button">${esc(tx('spin'))}</button>`; act.querySelector('button').onclick = start;
    }

    /* ---- scratch card: foil in the reward finish, scratched with the finger; the prize is written underneath once known ---- */
    if (game === 'scratch') {
      stage.innerHTML = `<div class="rg-scr"><div class="under"><small>${esc(tx('won').toUpperCase())}</small><b>…</b></div><canvas></canvas></div>`;
      hint.textContent = tx('h_scratch');
      const box = stage.querySelector('.rg-scr'), cv = box.querySelector('canvas'), under = box.querySelector('.under b');
      const fit = () => { const r = box.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); };
      fit(); const c = cv.getContext('2d', { willReadFrequently: true });
      const foil = () => { const g = c.createLinearGradient(0, 0, cv.width, cv.height); P.stops.forEach((k, i) => g.addColorStop(i / (P.stops.length - 1), k)); c.globalCompositeOperation = 'source-over'; c.fillStyle = g; c.fillRect(0, 0, cv.width, cv.height);
        try { c.globalAlpha = 0.18; c.fillStyle = c.createPattern(grain, 'repeat'); c.fillRect(0, 0, cv.width, cv.height); c.globalAlpha = 1; } catch (e) {}
        c.fillStyle = lumHex(P.stops[2] || '#ffffff') > 0.55 ? 'rgba(29,22,6,.55)' : 'rgba(255,255,255,.75)'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `600 ${cv.height * 0.12}px "Geist", Arial, sans-serif`; c.fillText('?  ?  ?', cv.width / 2, cv.height / 2); };
      foil();
      let down = false, lastP = null, started = false, done = false, ready = false, moves = 0;
      const ask = () => getPrize().then((p) => { under.textContent = p.name; ready = true; }).catch(() => { started = false; fail(() => { hint.textContent = tx('h_scratch'); }); });
      const pos = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * cv.width, (e.clientY - r.top) / r.height * cv.height]; };
      const scratch = (p) => { c.globalCompositeOperation = 'destination-out'; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = cv.width * 0.11; c.beginPath(); c.moveTo((lastP || p)[0], (lastP || p)[1]); c.lineTo(p[0], p[1]); c.stroke(); lastP = p; };
      const cleared = () => { const d = c.getImageData(0, 0, cv.width, cv.height).data; let n = 0, t = 0; for (let i = 3; i < d.length; i += 64) { t++; if (d[i] < 40) n++; } return n / t; };
      const finish = () => { if (done) return; done = true; cv.style.transition = 'opacity .5s'; cv.style.opacity = '0'; later(500, win); };
      cv.addEventListener('pointerdown', (e) => { if (done) return; if (!started) { started = true; ask(); later(2500, () => { if (!done) { act.innerHTML = `<button class="rg-btn ghost" type="button">${esc(tx('reveal'))}</button>`; act.querySelector('button').onclick = () => { if (ready) finish(); else getPrize().then(finish, () => {}); }; } }); }
        down = true; lastP = null; cv.setPointerCapture(e.pointerId); scratch(pos(e)); });
      cv.addEventListener('pointermove', (e) => { if (!down || done) return; scratch(pos(e)); if (++moves % 6 === 0) { tick(sound && moves % 18 === 0); if (ready && cleared() > 0.52) finish(); } });
      const up = () => { down = false; lastP = null; if (ready && !done && cleared() > 0.4) finish(); };
      cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    }

    /* ---- gift box: three taps, the box shakes, then opens ---- */
    if (game === 'box') {
      stage.innerHTML = `<button class="rg-box" type="button" aria-label="${esc(tx('h_box'))}"><span class="body"></span><span class="rib"></span><span class="lid"></span><span class="bow"></span></button>`;
      hint.textContent = tx('h_box');
      const bx = stage.querySelector('.rg-box'); let taps = 0, opening = false;
      const go = () => { if (opening) return; taps++; bx.classList.remove('s1', 's2'); void bx.offsetWidth; vib(20); tick(sound);
        if (taps === 1) getPrize().catch(() => {});
        if (taps < 3) { bx.classList.add(taps === 1 ? 's1' : 's2'); return; }
        opening = true; hint.textContent = '';
        getPrize().then(() => { bx.classList.add('open'); vib([30, 40, 80]); later(reduce ? 200 : 750, win); }).catch(() => { opening = false; taps = 0; fail(() => { hint.textContent = tx('h_box'); }); });
      };
      bx.onclick = go;
    }

    /* ---- pick a card: the chosen card shows the prize, the others show what else was possible ---- */
    if (game === 'cards') {
      const star = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.6l-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/></svg>';
      stage.innerHTML = `<div class="rg-cards">${[0, 1, 2].map((i) => `<button class="rg-cd" type="button" data-i="${i}" aria-label="${i + 1}"><span class="bk">${star}</span><span class="fr"></span></button>`).join('')}</div>`;
      hint.textContent = tx('h_cards');
      let picked = false;
      stage.querySelectorAll('.rg-cd').forEach((cd) => cd.onclick = () => { if (picked) return; picked = true; hint.textContent = ''; vib(20); tick(sound);
        cd.style.transform = 'translateY(-10px) scale(1.04)';
        getPrize().then((p) => {
          const others = shuffle(prizes.filter((x) => x.id !== p.id && x.name !== p.name)); const pool = others.length ? others : prizes;
          cd.querySelector('.fr').textContent = p.name; cd.style.transform = ''; cd.classList.add('flip', 'win');
          let k = 0; stage.querySelectorAll('.rg-cd').forEach((o2) => { if (o2 === cd) return; o2.querySelector('.fr').textContent = pool[k++ % pool.length].name; later(700, () => o2.classList.add('flip', 'dim')); });
          later(reduce ? 400 : 1600, win);
        }).catch(() => { picked = false; cd.style.transform = ''; fail(() => { hint.textContent = tx('h_cards'); }); });
      });
    }
    return { close };
  };
})();
