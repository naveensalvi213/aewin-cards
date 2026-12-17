/* Aewin Automates · the reward moment, full screen.
   One choreography for every screen the customer can see: the counter station, the team's phone (turned to the customer)
   and the customer's own card page. Built on the website renderer (paintApple, paintRewardCard, rwEffect, rwPalette).
     rcShow({ cfg, R, name, visits, reward, lang, mode: 'unlock' | 'redeem' | 'ticket', bonus, who: 'station' | 'team' | 'customer', auto, onClose })
   Sound needs one tap on the page first (browser rule): call rcSoundArm() early. */
(function () {
  const CSS = `
.rx{position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(14px,2.6vh,26px);padding:24px 18px calc(24px + env(safe-area-inset-bottom,0px));
  background:radial-gradient(120% 80% at 50% 38%,var(--rx-glow,#3a2a08) 0%,transparent 62%),#0B0B0D;color:#F3F1EC;text-align:center;opacity:0;transition:opacity .35s ease;overflow:hidden;-webkit-user-select:none;user-select:none;font-family:var(--f-b,system-ui)}
.rx.in{opacity:1}.rx.out{opacity:0;transition:opacity .45s ease}
.rx canvas.rx-fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5}
.rx-rays{position:absolute;left:50%;top:40%;width:160vmax;height:160vmax;translate:-50% -50%;background:repeating-conic-gradient(from 0deg,var(--rx-ray,rgba(255,236,170,.13)) 0 7deg,transparent 7deg 20deg);
  -webkit-mask:radial-gradient(circle,#000 0,transparent 55%);mask:radial-gradient(circle,#000 0,transparent 55%);opacity:0;transition:opacity 1.2s;animation:rxspin 40s linear infinite}
.rx-rays.on{opacity:1}@keyframes rxspin{to{rotate:360deg}}
.rx-top{font:500 12px/1 var(--f-m,monospace);letter-spacing:.14em;text-transform:uppercase;opacity:.6;min-height:12px}
.rx-stage{perspective:1600px;position:relative;z-index:2}
.rx-card{position:relative;width:min(78vw,calc(50vh * 750 / 980));aspect-ratio:750/980;transform-style:preserve-3d;transform:scale(.82) translateY(16px);transition:transform .7s cubic-bezier(.2,1.2,.3,1)}
.rx.in .rx-card{transform:none}
.rx-card.hit{animation:rxhit .5s ease}@keyframes rxhit{20%{scale:.95}55%{scale:1.05}}
.rx.in .rx-card.flip{transform:rotateY(180deg);transition:transform 1.1s cubic-bezier(.3,1.25,.35,1)}
.rx.in .rx-card.spin{transform:rotateY(540deg);transition:transform 1.8s cubic-bezier(.3,1.15,.3,1)}
.rx-face{position:absolute;inset:0;border-radius:clamp(14px,2.4vh,22px);overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 40px 80px -30px rgba(0,0,0,.8)}
.rx-face canvas{width:100%;height:100%;display:block}
.rx-back{transform:rotateY(180deg);box-shadow:0 0 0 1px var(--rx-edge,rgba(242,210,122,.4)),0 30px 90px -20px var(--rx-shine,rgba(233,196,106,.55))}
.rx-back::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,244,214,.42) 48%,transparent 61%);transform:translateX(-130%)}
.rx-card.flip .rx-back::after,.rx-card.spin .rx-back::after{animation:rxsheen 1.6s 1s ease forwards}@keyframes rxsheen{to{transform:translateX(130%)}}
.rx-txt{position:relative;z-index:3;max-width:min(680px,92vw);min-height:clamp(96px,15vh,150px)}
.rx-txt>*{opacity:0;transform:translateY(10px);transition:opacity .5s,transform .6s cubic-bezier(.2,1,.3,1)}
.rx-txt.on>*{opacity:1;transform:none}.rx-txt.on>:nth-child(2){transition-delay:.12s}.rx-txt.on>:nth-child(3){transition-delay:.28s}
.rx-kick{display:block;font:600 12px/1 var(--f-m,monospace);letter-spacing:.32em;color:var(--rx-gold,#F2D27A);margin-bottom:10px}
.rx-title{display:block;font:500 clamp(28px,5.4vh,56px)/1.02 var(--f-d,system-ui);letter-spacing:-.035em;background:linear-gradient(100deg,#fff 20%,var(--rx-gold,#F2D27A) 50%,#fff 80%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rxgl 3.2s 1s ease-in-out infinite}
@keyframes rxgl{0%,100%{background-position:100% 0}50%{background-position:0 0}}
.rx-sub{display:block;margin-top:10px;font:400 clamp(15px,2.2vh,19px)/1.45 var(--f-b,system-ui);color:rgba(243,241,236,.78)}
.rx-act{position:relative;z-index:4;min-height:60px;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .5s}.rx-act.on{opacity:1}
.rx-hint{font:500 13px/1 var(--f-b,system-ui);opacity:.55}
.rx-play{min-width:240px;height:58px;padding:0 28px;border:0;border-radius:29px;cursor:pointer;background:var(--rx-gold,#F2D27A);color:#1d1606;font:600 17px/1 var(--f-b,system-ui);box-shadow:0 14px 34px -12px var(--rx-gold,#F2D27A);animation:rxpulse2 2s ease-in-out infinite}
@keyframes rxpulse2{50%{transform:scale(1.04)}}
.rx-x{position:absolute;top:calc(14px + env(safe-area-inset-top,0px));right:14px;z-index:8;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:#fff;font:400 20px/1 system-ui;cursor:pointer}
.rx-swipe{position:relative;width:min(340px,86vw);height:60px;border-radius:30px;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);overflow:hidden;touch-action:none}
.rx-swipe span{position:absolute;inset:0;display:grid;place-items:center;font:600 15px/1 var(--f-b,system-ui);color:rgba(255,255,255,.75);background:linear-gradient(90deg,rgba(255,255,255,.35),#fff,rgba(255,255,255,.35));background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rxgl 2.4s linear infinite}
.rx-fill{position:absolute;left:0;top:0;bottom:0;width:60px;border-radius:30px;background:var(--rx-gold,#F2D27A);opacity:.25}
.rx-knob{position:absolute;left:4px;top:4px;width:52px;height:52px;border-radius:50%;background:var(--rx-gold,#F2D27A);color:#1d1606;display:grid;place-items:center;font:700 22px/1 system-ui;cursor:grab;box-shadow:0 6px 18px rgba(0,0,0,.35)}
.rx-ticket{position:absolute;inset:0;z-index:7;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;background:#0B0B0D;opacity:0;pointer-events:none;transition:opacity .4s}
.rx-ticket.on{opacity:1;pointer-events:auto}
.rx-tk{position:relative;width:min(360px,86vw);aspect-ratio:3/4;border-radius:28px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#1d1606;padding:24px;
  box-shadow:0 40px 90px -30px var(--rx-shine,rgba(233,196,106,.6))}
.rx-holo{position:absolute;inset:-50%;background:conic-gradient(from 0deg,var(--tka),var(--tkb),var(--tkc),#FFF1C1,var(--tka));animation:rxspin 6s linear infinite;filter:saturate(1.2)}
.rx-tk[data-style="pulse"] .rx-holo{inset:0;background:radial-gradient(circle,var(--tkb) 0,var(--tka) 40%,var(--tkc) 100%);animation:rxpulse 1.6s ease-in-out infinite}
.rx-tk[data-style="aurora"] .rx-holo{inset:-20%;background:linear-gradient(120deg,var(--tka),var(--tkb),var(--tkc),var(--tka));background-size:300% 300%;filter:blur(10px);animation:rxaur 4s ease-in-out infinite}
@keyframes rxpulse{50%{transform:scale(1.18);filter:brightness(1.15)}}@keyframes rxaur{50%{background-position:100% 50%}}
.rx-tk>*:not(.rx-holo){position:relative}
.rx-chk{width:72px;height:72px;border-radius:50%;background:#1d1606;color:var(--tka,#F2D27A);display:grid;place-items:center;font:700 34px/1 system-ui}
.rx-tk b{font:600 clamp(24px,3.6vh,32px)/1.1 var(--f-d,system-ui);letter-spacing:-.02em}
.rx-tk time{font:600 30px/1 var(--f-m,monospace);letter-spacing:.04em}
.rx-tk small{font:500 13px/1.4 var(--f-b,system-ui);max-width:260px;opacity:.8}
@media (prefers-reduced-motion:reduce){.rx-rays{animation:none}.rx-title{animation:none}.rx-holo{animation-duration:20s}}`;

  /* every text of the moment, in the 14 languages (order: de en fr it es pt nl pl cs sk hu hr sl ro); plural forms via Intl.PluralRules */
  const LANGS = ['de', 'en', 'fr', 'it', 'es', 'pt', 'nl', 'pl', 'cs', 'sk', 'hu', 'hr', 'sl', 'ro', 'tr', 'ru'];
  const RX = {
    team_top: ['Zeig das deinem Kunden', 'Show this to your customer', 'Montre ça à ton client', 'Mostralo al tuo cliente', 'Enséñaselo a tu cliente', 'Mostra isto ao teu cliente', 'Laat dit aan je klant zien', 'Pokaż to klientowi', 'Ukaž to zákazníkovi', 'Ukáž to zákazníkovi', 'Mutasd meg a vendégnek', 'Pokaži ovo kupcu', 'Pokaži to stranki', 'Arată-i asta clientului'],
    unlocked: ['FREIGESCHALTET', 'UNLOCKED', 'DÉBLOQUÉ', 'SBLOCCATO', 'DESBLOQUEADO', 'DESBLOQUEADO', 'ONTGRENDELD', 'ODBLOKOWANE', 'ODEMČENO', 'ODOMKNUTÉ', 'FELOLDVA', 'OTKLJUČANO', 'ODKLENJENO', 'DEBLOCAT'],
    did_it_name: ['{name}, geschafft!', '{name}, you did it!', 'Bravo {name} !', '{name}, ce l’hai fatta!', '¡{name}, lo has conseguido!', '{name}, conseguiste!', '{name}, het is gelukt!', '{name}, udało się!', '{name}, máš to!', '{name}, máš to!', '{name}, sikerült!', '{name}, uspjelo je!', '{name}, uspelo ti je!', '{name}, ai reușit!'],
    did_it: ['Geschafft!', 'You did it!', 'Bravo !', 'Ce l’hai fatta!', '¡Lo has conseguido!', 'Conseguiste!', 'Het is gelukt!', 'Udało się!', 'Máš to!', 'Máš to!', 'Sikerült!', 'Uspjelo je!', 'Uspelo ti je!', 'Ai reușit!'],
    unlock_sub: [
      { one: '{reward} wartet auf dich. Danke für deinen Besuch!', other: '{reward} wartet auf dich. Danke für {n} Besuche!' },
      { one: '{reward} is waiting for you. Thank you for your visit!', other: '{reward} is waiting for you. Thank you for {n} visits!' },
      { one: '{reward} t’attend. Merci pour ta visite !', other: '{reward} t’attend. Merci pour tes {n} visites !' },
      { one: '{reward} ti aspetta. Grazie per la tua visita!', other: '{reward} ti aspetta. Grazie per le tue {n} visite!' },
      { one: '{reward} te espera. ¡Gracias por tu visita!', other: '{reward} te espera. ¡Gracias por tus {n} visitas!' },
      { one: '{reward} está à tua espera. Obrigado pela tua visita!', other: '{reward} está à tua espera. Obrigado pelas tuas {n} visitas!' },
      { one: '{reward} wacht op je. Bedankt voor je bezoek!', other: '{reward} wacht op je. Bedankt voor je {n} bezoeken!' },
      { one: '{reward} czeka na Ciebie. Dziękujemy za wizytę!', few: '{reward} czeka na Ciebie. Dziękujemy za {n} wizyty!', other: '{reward} czeka na Ciebie. Dziękujemy za {n} wizyt!' },
      { one: '{reward} na tebe čeká. Díky za návštěvu!', few: '{reward} na tebe čeká. Díky za {n} návštěvy!', other: '{reward} na tebe čeká. Díky za {n} návštěv!' },
      { one: '{reward} na teba čaká. Ďakujeme za návštevu!', few: '{reward} na teba čaká. Ďakujeme za {n} návštevy!', other: '{reward} na teba čaká. Ďakujeme za {n} návštev!' },
      { other: '{reward} vár rád. Köszönjük, hogy már {n} alkalommal nálunk jártál!' },
      { one: '{reward} te čeka. Hvala na {n} posjetu!', other: '{reward} te čeka. Hvala na {n} posjeta!' },
      { one: '{reward} te čaka. Hvala za {n} obisk!', two: '{reward} te čaka. Hvala za {n} obiska!', few: '{reward} te čaka. Hvala za {n} obiske!', other: '{reward} te čaka. Hvala za {n} obiskov!' },
      { one: '{reward} te așteaptă. Mulțumim pentru vizită!', few: '{reward} te așteaptă. Mulțumim pentru cele {n} vizite!', other: '{reward} te așteaptă. Mulțumim pentru cele {n} de vizite!' }
    ],
    redeemed: ['EINGELÖST', 'REDEEMED', 'UTILISÉE', 'RISCATTATO', 'CANJEADO', 'RESGATADO', 'INGEWISSELD', 'ODEBRANO', 'UPLATNĚNO', 'UPLATNENÉ', 'BEVÁLTVA', 'ISKORIŠTENO', 'UNOVČENO', 'FOLOSIT'],
    enjoy_name: ['Viel Spaß, {name}!', 'Enjoy, {name}!', 'Profite bien, {name} !', 'Goditelo, {name}!', '¡Disfrútalo, {name}!', 'Aproveita, {name}!', 'Geniet ervan, {name}!', 'Ciesz się, {name}!', 'Užij si to, {name}!', 'Uži si to, {name}!', 'Élvezd, {name}!', 'Uživaj, {name}!', 'Uživaj, {name}!', 'Bucură-te, {name}!'],
    enjoy: ['Viel Spaß!', 'Enjoy!', 'Profite bien !', 'Goditelo!', '¡Disfrútalo!', 'Aproveita!', 'Geniet ervan!', 'Ciesz się!', 'Užij si to!', 'Uži si to!', 'Élvezd!', 'Uživaj!', 'Uživaj!', 'Bucură-te!'],
    redeem_sub: ['{reward} gehört dir. Deine neue Karte läuft schon.', '{reward} is yours. Your new card has started.', 'Ta récompense : {reward}. Ta nouvelle carte a déjà commencé.', 'Ecco: {reward}. La tua nuova carta è già partita.', 'Aquí tienes: {reward}. Tu nueva tarjeta ya ha empezado.', 'Aqui está: {reward}. O teu novo cartão já começou.', '{reward} is voor jou. Je nieuwe kaart is al begonnen.', 'Nagroda odebrana: {reward}. Twoja nowa karta już działa.', 'Odměna je tvoje: {reward}. Tvoje nová karta už běží.', 'Odmena je tvoja: {reward}. Tvoja nová karta už beží.', 'A tiéd: {reward}. Az új kártyád már indul.', 'Nagrada je tvoja: {reward}. Tvoja nova kartica je već krenula.', 'Nagrada je tvoja: {reward}. Tvoja nova kartica že teče.', 'Recompensa e a ta: {reward}. Noul tău card a început deja.'],
    redeem_sub_bonus: [
      { one: '{reward} gehört dir. Deine neue Karte startet mit 1 Dankeschön-Stempel.', other: '{reward} gehört dir. Deine neue Karte startet mit {n} Dankeschön-Stempeln.' },
      { one: '{reward} is yours. Your new card starts with 1 thank-you stamp.', other: '{reward} is yours. Your new card starts with {n} thank-you stamps.' },
      { one: 'Ta récompense : {reward}. Ta nouvelle carte démarre avec 1 tampon cadeau.', other: 'Ta récompense : {reward}. Ta nouvelle carte démarre avec {n} tampons cadeaux.' },
      { one: 'Ecco: {reward}. La tua nuova carta parte con 1 timbro omaggio.', other: 'Ecco: {reward}. La tua nuova carta parte con {n} timbri omaggio.' },
      { one: 'Aquí tienes: {reward}. Tu nueva tarjeta empieza con 1 sello de regalo.', other: 'Aquí tienes: {reward}. Tu nueva tarjeta empieza con {n} sellos de regalo.' },
      { one: 'Aqui está: {reward}. O teu novo cartão começa com 1 carimbo de oferta.', other: 'Aqui está: {reward}. O teu novo cartão começa com {n} carimbos de oferta.' },
      { one: '{reward} is voor jou. Je nieuwe kaart begint met 1 bedankstempel.', other: '{reward} is voor jou. Je nieuwe kaart begint met {n} bedankstempels.' },
      { one: 'Nagroda odebrana: {reward}. Nowa karta startuje z 1 pieczątką w prezencie.', other: 'Nagroda odebrana: {reward}. Nowa karta startuje z {n} pieczątkami w prezencie.' },
      { one: 'Odměna je tvoje: {reward}. Nová karta začíná s 1 razítkem navíc.', other: 'Odměna je tvoje: {reward}. Nová karta začíná s {n} razítky navíc.' },
      { one: 'Odmena je tvoja: {reward}. Nová karta začína s 1 pečiatkou navyše.', other: 'Odmena je tvoja: {reward}. Nová karta začína s {n} pečiatkami navyše.' },
      { other: 'A tiéd: {reward}. Az új kártyád {n} ajándék pecséttel indul.' },
      { one: 'Nagrada je tvoja: {reward}. Nova kartica počinje s {n} pečatom na dar.', other: 'Nagrada je tvoja: {reward}. Nova kartica počinje s {n} pečata na dar.' },
      { one: 'Nagrada je tvoja: {reward}. Nova kartica se začne z {n} žigom za darilo.', two: 'Nagrada je tvoja: {reward}. Nova kartica se začne z {n} žigoma za darilo.', other: 'Nagrada je tvoja: {reward}. Nova kartica se začne z {n} žigi za darilo.' },
      { one: 'Recompensa e a ta: {reward}. Noul card începe cu o ștampilă cadou.', other: 'Recompensa e a ta: {reward}. Noul card începe cu {n} ștampile cadou.' }
    ],
    swipe: ['Zum Einlösen wischen', 'Swipe to redeem', 'Glisse pour utiliser', 'Scorri per riscattare', 'Desliza para canjear', 'Desliza para resgatar', 'Veeg om in te wisselen', 'Przesuń, aby odebrać', 'Přejeď pro uplatnění', 'Potiahni na uplatnenie', 'Húzd el a beváltáshoz', 'Povuci za iskorištavanje', 'Povleci za unovčenje', 'Glisează pentru a folosi'],
    ticket_note: ['Zeig das dem Team. Das Muster bewegt sich, Screenshots nicht.', 'Show this to the team. The pattern moves, screenshots don’t.', 'Montre ça à l’équipe. Le motif bouge, une capture d’écran non.', 'Mostralo al team. Il motivo si muove, uno screenshot no.', 'Enséñaselo al equipo. El patrón se mueve; una captura de pantalla, no.', 'Mostra isto à equipa. O padrão mexe-se, uma captura de ecrã não.', 'Laat dit aan het team zien. Het patroon beweegt, een screenshot niet.', 'Pokaż to obsłudze. Wzór się porusza, zrzut ekranu nie.', 'Ukaž to obsluze. Vzor se hýbe, snímek obrazovky ne.', 'Ukáž to obsluhe. Vzor sa hýbe, snímka obrazovky nie.', 'Mutasd meg a csapatnak. A minta mozog, a képernyőkép nem.', 'Pokaži ovo osoblju. Uzorak se miče, snimka zaslona ne.', 'Pokaži to osebju. Vzorec se premika, posnetek zaslona ne.', 'Arată asta echipei. Modelul se mișcă, o captură de ecran nu.'],
    ticket_hint: ['Das Team bestätigt das Einlösen. Danach startet deine neue Karte.', 'The team confirms the redemption. Then your new card starts.', 'L’équipe confirme. Ensuite, ta nouvelle carte démarre.', 'Il team conferma il riscatto. Poi parte la tua nuova carta.', 'El equipo confirma el canje. Después empieza tu nueva tarjeta.', 'A equipa confirma o resgate. Depois começa o teu novo cartão.', 'Het team bevestigt het inwisselen. Daarna begint je nieuwe kaart.', 'Obsługa potwierdza odbiór. Potem startuje Twoja nowa karta.', 'Obsluha potvrdí uplatnění. Pak začne tvoje nová karta.', 'Obsluha potvrdí uplatnenie. Potom začne tvoja nová karta.', 'A csapat megerősíti a beváltást. Utána indul az új kártyád.', 'Osoblje potvrđuje iskorištavanje. Zatim kreće tvoja nova kartica.', 'Osebje potrdi unovčenje. Nato se začne tvoja nova kartica.', 'Echipa confirmă. Apoi începe noul tău card.'],
    tap_close: ['Tippen zum Schließen', 'Tap to close', 'Touche pour fermer', 'Tocca per chiudere', 'Toca para cerrar', 'Toca para fechar', 'Tik om te sluiten', 'Dotknij, aby zamknąć', 'Klepnutím zavřeš', 'Ťuknutím zatvoríš', 'Koppints a bezáráshoz', 'Dodirni za zatvaranje', 'Tapni za zapiranje', 'Atinge pentru a închide'],
    team_close: ['Tippen zum Schließen. Einlösen geht über den Kunden.', 'Tap to close. Redeem from the customer.', 'Touche pour fermer. L’utilisation se fait depuis la fiche client.', 'Tocca per chiudere. Il riscatto si fa dal cliente.', 'Toca para cerrar. El canje se hace desde el cliente.', 'Toca para fechar. O resgate faz-se a partir do cliente.', 'Tik om te sluiten. Inwisselen gaat via de klant.', 'Dotknij, aby zamknąć. Odbiór zaznaczasz u klienta.', 'Klepnutím zavřeš. Uplatnění provedeš u zákazníka.', 'Ťuknutím zatvoríš. Uplatnenie urobíš pri zákazníkovi.', 'Koppints a bezáráshoz. A beváltás a vendég adatlapján történik.', 'Dodirni za zatvaranje. Iskorištavanje ide preko kupca.', 'Tapni za zapiranje. Unovčenje izvedeš pri stranki.', 'Atinge pentru a închide. Folosirea se face din fișa clientului.'],
    show_team: ['Zeig deine Karte dem Team, deine Belohnung wartet.', 'Show your card to the team, your reward is waiting.', 'Montre ta carte à l’équipe, ta récompense t’attend.', 'Mostra la tua carta al team, il premio ti aspetta.', 'Enseña tu tarjeta al equipo, tu premio te espera.', 'Mostra o teu cartão à equipa, a tua recompensa está à tua espera.', 'Laat je kaart aan het team zien, je beloning wacht.', 'Pokaż kartę obsłudze, nagroda czeka.', 'Ukaž kartu obsluze, odměna čeká.', 'Ukáž kartu obsluhe, odmena čaká.', 'Mutasd meg a kártyád a csapatnak, vár a jutalmad.', 'Pokaži karticu osoblju, nagrada te čeka.', 'Pokaži kartico osebju, nagrada te čaka.', 'Arată cardul echipei, recompensa te așteaptă.'],
    close: ['Schließen', 'Close', 'Fermer', 'Chiudi', 'Cerrar', 'Fechar', 'Sluiten', 'Zamknij', 'Zavřít', 'Zavrieť', 'Bezárás', 'Zatvori', 'Zapri', 'Închide']
  };
  function rxText(lang, key, vars) {
    const e = RX[key]; let v = e[Math.max(0, LANGS.indexOf(lang))] ?? e[1];
    if (v && typeof v === 'object') { let c = 'other'; try { c = new Intl.PluralRules(lang).select(Number(vars && vars.n)); } catch (er) {} v = v[c] ?? v.other; }
    return String(v).replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] != null ? vars[k] : m));
  }
  /* r92 · Turkish and Russian (positions 14 and 15) */
  for (const [k, v] of Object.entries({ team_top: ['Bunu müşterine göster', 'Покажите это клиенту'], unlocked: ['AÇILDI', 'ОТКРЫТО'], did_it_name: ['{name}, başardın!', '{name}, у вас получилось!'],
    did_it: ['Başardın!', 'Получилось!'],
    unlock_sub: [{ one: '{reward} seni bekliyor. Ziyaretin için teşekkürler!', other: '{reward} seni bekliyor. {n} ziyaret için teşekkürler!' },
      { one: 'Вас ждёт: {reward}. Спасибо за визит!', few: 'Вас ждёт: {reward}. Спасибо за {n} визита!', many: 'Вас ждёт: {reward}. Спасибо за {n} визитов!', other: 'Вас ждёт: {reward}. Спасибо за {n} визита!' }],
    redeemed: ['KULLANILDI', 'ПОЛУЧЕНО'], enjoy_name: ['Keyfini çıkar, {name}!', 'Наслаждайтесь, {name}!'], enjoy: ['Keyfini çıkar!', 'Наслаждайтесь!'],
    redeem_sub: ['{reward} artık senin. Yeni kartın başladı bile.', '{reward} — ваше. Новая карта уже началась.'],
    redeem_sub_bonus: [{ one: '{reward} artık senin. Yeni kartın {n} teşekkür damgasıyla başlıyor.', other: '{reward} artık senin. Yeni kartın {n} teşekkür damgasıyla başlıyor.' },
      { one: '{reward} — ваше. Новая карта начинается с {n} благодарственного штампа.', few: '{reward} — ваше. Новая карта начинается с {n} благодарственных штампов.', many: '{reward} — ваше. Новая карта начинается с {n} благодарственных штампов.', other: '{reward} — ваше. Новая карта начинается с {n} благодарственного штампа.' }],
    swipe: ['Kullanmak için kaydır', 'Проведите, чтобы получить'], ticket_note: ['Bunu ekibe göster. Desen hareket eder, ekran görüntüleri etmez.', 'Покажите это команде. Узор движется, скриншоты — нет.'],
    ticket_hint: ['Ekip kullanımı onaylar. Ardından yeni kartın başlar.', 'Команда подтверждает получение. Затем начинается ваша новая карта.'],
    tap_close: ['Kapatmak için dokun', 'Нажмите, чтобы закрыть'], team_close: ['Kapatmak için dokun. Kullanım müşterinin kartından yapılır.', 'Нажмите, чтобы закрыть. Награда выдаётся через клиента.'],
    show_team: ['Kartını ekibe göster, ödülün seni bekliyor.', 'Покажите карту команде, вас ждёт награда.'], close: ['Kapat', 'Закрыть'] }))
    if (RX[k] && RX[k].length === 14) RX[k].push(...v);
  window.rcShowTexts = RX;   // for the translation check
  let styled = false, audio = null, armed = false;
  function ac() { try { if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); } catch (e) {} return audio; }
  /* call once on pages that may celebrate: the first tap unlocks sound for the rest of the visit */
  window.rcSoundArm = function () { if (armed) return; armed = true; const f = () => ac(); addEventListener('pointerdown', f, { passive: true, capture: true }); addEventListener('keydown', f, { capture: true }); };
  function tone(a, f, t, d, g, type) { const o = a.createOscillator(), v = a.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + 0.008); v.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(v).connect(a.destination); o.start(t); o.stop(t + d + 0.05); }
  function sound(kind) {
    const a = audio; if (!a || a.state !== 'running') return; const t = a.currentTime + 0.02;
    if (kind === 'stamp') { tone(a, 140, t, 0.18, 0.35, 'sine'); tone(a, 70, t, 0.25, 0.3, 'sine'); return; }   // the "thunk" of the last stamp
    const seq = kind === 'redeem' ? [1046.5, 1568] : [784, 987.8, 1174.7, 1568, 1975.5];                         // bright bell arpeggio
    seq.forEach((f, i) => { const s = t + i * 0.085; tone(a, f, s, 1.6, 0.11, 'sine'); tone(a, f * 2.01, s, 0.9, 0.035, 'sine'); tone(a, f * 3.98, s, 0.4, 0.012, 'triangle'); });
  }
  const vib = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  window.rcShow = function (o) {
    if (!styled) { const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); styled = true; }
    const lang = LANGS.includes(o.lang) ? o.lang : 'de', tx = (k, v) => rxText(lang, k, v), R = Object.assign({}, typeof RW_DEF !== 'undefined' ? RW_DEF : {}, o.R || {}), cfg = o.cfg, total = cfg.total, P = rwPalette(R, cfg);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, mode = o.mode || 'unlock', who = o.who || 'customer';
    const name = o.name || '', first = name.split(' ')[0], reward = o.reward || cfg.reward || '', bonus = Math.max(0, Math.min(3, o.bonus == null ? (R.bonus == null ? 1 : +R.bonus) : o.bonus));
    // the shop's own headline and message, in the customer's language when the AI translated them for the current text
    const ownT = (() => { const t = R.i18n, src = `${R.title || ''}\n${R.msg || ''}`; const v = t && t._src === src && t[lang]; return { title: (v && v.title) || R.title || '', msg: (v && v.msg) || R.msg || '' }; })();
    const snd = (k) => { if (R.sound !== false) sound(k); };
    const fill = (s) => s.replace(/\{name\}/g, first).replace(/\{visits\}/g, o.visits || total).replace(/\{reward\}/g, reward);
    const el = document.createElement('div'); el.className = 'rx'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-live', 'assertive');
    el.style.setProperty('--rx-glow', P.fx[0] + '55'); el.style.setProperty('--rx-gold', P.fx[1] || '#F2D27A'); el.style.setProperty('--rx-ray', (P.fx[1] || '#F2D27A') + '22');
    el.style.setProperty('--rx-shine', (P.fx[0] || '#E9C46A') + '88'); el.style.setProperty('--tka', P.fx[0]); if (R.bgstyle === 'brand' && cfg.bg) el.style.background = `radial-gradient(120% 80% at 50% 38%,${P.fx[0]}55 0%,transparent 62%),${cfg.bg}`; el.style.setProperty('--tkb', P.fx[1] || P.fx[0]); el.style.setProperty('--tkc', P.fx[2] || P.fx[0]);
    const top = who === 'team' ? tx('team_top') : who === 'station' ? cfg.shop : '';
    el.innerHTML = `<div class="rx-rays"></div><canvas class="rx-fx"></canvas><canvas class="rx-fx rx-fx2"></canvas>
      ${who === 'customer' ? `<button class="rx-x" type="button" aria-label="${esc(tx('close'))}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="display:block;margin:auto"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>` : ''}
      <div class="rx-top">${esc(top)}</div>
      <div class="rx-stage"><div class="rx-card"><div class="rx-face"><canvas width="750" height="980"></canvas></div><div class="rx-face rx-back"><canvas width="750" height="980"></canvas></div></div></div>
      <div class="rx-txt"></div><div class="rx-act"></div>
      <div class="rx-ticket"><div class="rx-tk" data-style="${esc(R.ticket || 'holo')}"><div class="rx-holo"></div><div class="rx-chk"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg></div><b>${esc(reward)}</b><span>${esc(cfg.shop)} · ${esc(name)}</span><time></time><small>${esc(tx('ticket_note'))}</small></div></div>`;
    document.body.appendChild(el);
    const q = (s) => el.querySelector(s), card = q('.rx-card'), [front, back] = el.querySelectorAll('.rx-face canvas'), fc = front.getContext('2d'), bc = back.getContext('2d');
    const fx1 = el.querySelectorAll('.rx-fx')[0], fx2 = q('.rx-fx2'), txt = q('.rx-txt'), act = q('.rx-act');
    let timers = [], stops = [], clock = 0, closed = false;
    const later = (ms, f) => timers.push(setTimeout(f, ms));
    const close = () => { if (closed) return; closed = true; timers.forEach(clearTimeout); clearInterval(clock); stops.forEach((s) => { try { s(); } catch (e) {} }); el.classList.add('out'); setTimeout(() => el.remove(), 480); o.onClose && o.onClose(); };
    const effect = (cv, kind, at) => { if (reduce) return; try { const r = card.getBoundingClientRect(); stops.push(rwEffect(cv, kind, R, cfg, at || [r.left + r.width / 2, r.top + r.height * 0.35])); } catch (e) {} };
    const animStamp = (ctx, have, i, done) => { const t0 = performance.now(); const a = (now) => { const k = Math.min(1, (now - t0) / 380); paintApple(ctx, cfg, have, k < 1 ? { i, t: k } : null); if (k < 1) requestAnimationFrame(a); else done && done(); }; requestAnimationFrame(a); };
    const text = (kick, title, sub) => { txt.innerHTML = `<span class="rx-kick">${esc(kick)}</span><span class="rx-title">${esc(title)}</span><span class="rx-sub">${esc(sub)}</span>`; requestAnimationFrame(() => txt.classList.add('on')); };
    const showTicket = () => {
      const tk = q('.rx-ticket'); tk.classList.add('on'); snd('redeem'); vib(30);
      const tick = () => { q('.rx-tk time').textContent = new Date().toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit', second: '2-digit' }); }; tick(); clock = setInterval(tick, 1000);
      tk.insertAdjacentHTML('beforeend', `<span class="rx-hint">${esc(tx('ticket_hint'))}</span>`);
    };
    const swipe = () => {
      act.innerHTML = `<div class="rx-swipe"><i class="rx-fill"></i><span>${esc(tx('swipe'))}</span><b class="rx-knob"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13.5 6.5L19 12l-5.5 5.5"/></svg></b></div>`;
      const sw = q('.rx-swipe'), knob = q('.rx-knob'), fl = q('.rx-fill'); let drag = false, sx = 0;
      const set = (v) => { knob.style.transform = `translateX(${v}px)`; fl.style.width = v + 60 + 'px'; };
      knob.addEventListener('pointerdown', (e) => { drag = true; sx = e.clientX; knob.setPointerCapture(e.pointerId); });
      knob.addEventListener('pointermove', (e) => { if (drag) set(Math.max(0, Math.min(sw.offsetWidth - 60, e.clientX - sx))); });
      knob.addEventListener('pointerup', (e) => { if (!drag) return; drag = false; if (e.clientX - sx > (sw.offsetWidth - 60) * 0.8) { set(sw.offsetWidth - 60); showTicket(); } else set(0); });
    };
    if (who !== 'customer') el.addEventListener('click', close); else q('.rx-x').addEventListener('click', close);
    if (o.auto) later(o.auto, close);
    requestAnimationFrame(() => el.classList.add('in'));

    if (mode === 'ticket') { paintRewardCard(fc, cfg, R, first, o.visits || total); later(50, showTicket); return { close, mode }; }

    if (mode === 'redeem') {                                   // reward card turns into the new card (with the thank-you stamps)
      paintRewardCard(fc, cfg, R, first, o.visits || total); paintApple(bc, cfg, 0, null);
      later(700, () => { card.classList.add('flip'); snd('redeem'); vib([30, 50, 30]); });
      later(1500, () => { if (bonus) animStamp(bc, bonus, bonus - 1); effect(fx1, 'sparkle', [innerWidth / 2, innerHeight * 0.4]); });
      later(1700, () => text(tx('redeemed'), first ? tx('enjoy_name', { name: first }) : tx('enjoy'), bonus ? tx('redeem_sub_bonus', { reward, n: bonus }) : tx('redeem_sub', { reward })));
      later(2600, () => { act.innerHTML = who === 'customer' ? '' : `<span class="rx-hint">${esc(tx('tap_close'))}</span>`; act.classList.add('on'); });
      return { close, mode };
    }

    // unlock: the last stamp lands, the card turns into the reward
    paintApple(fc, cfg, total - 1, null); paintRewardCard(bc, cfg, R, first, o.visits || total);
    later(650, () => animStamp(fc, total, total - 1));
    later(900, () => { card.classList.add('hit'); snd('stamp'); vib(40); });
    later(1000, () => { effect(fx1, R.effect || 'stamps'); snd('fanfare'); vib([40, 60, 120]); });
    later(1550, () => { card.classList.add(R.anim === 'spin' ? 'spin' : 'flip'); if (R.anim === 'glow' || who === 'station') q('.rx-rays').classList.add('on'); });
    later(2200, () => text(tx('unlocked'), ownT.title ? fill(ownT.title) : first ? tx('did_it_name', { name: first }) : tx('did_it'), ownT.msg ? fill(ownT.msg) : o.onPlay && typeof window.rcGameText === 'function' ? window.rcGameText(lang, 'unlock_myst') : tx('unlock_sub', { reward, n: o.visits || total })));
    later(3600, () => { effect(fx2, 'sparkle', [innerWidth / 2, innerHeight * 0.4]);
      if (o.onPlay && who !== 'station') {   // a mystery reward: the next step is the game, not the redeem swipe
        const pt = typeof window.rcGameText === 'function' ? window.rcGameText(lang, 'play') : 'Play';
        act.innerHTML = `<button class="rx-play" type="button">${esc(pt)}</button>`; act.classList.add('on');
        const bt = act.querySelector('button'); bt.addEventListener('click', (e) => { e.stopPropagation(); close(); o.onPlay(); }); bt.focus(); return; }
      act.innerHTML = who === 'customer' ? '' : `<span class="rx-hint">${esc(who === 'team' ? tx('team_close') : tx('show_team'))}</span>`;
      if (who === 'customer') swipe(); act.classList.add('on'); });
    return { close, mode };
  };
})();
