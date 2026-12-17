<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title data-en="Live demo: the digital stamp card dashboard · regularcards" data-de="Live-Demo: Dashboard der digitalen Stempelkarte · regularcards">Live demo: the digital stamp card dashboard · regularcards</title>
<meta name="description" content="Try the regularcards dashboard right in your browser: design the card, see your customers, launch campaigns. No signup.">
<link rel="stylesheet" href="/fonts/fonts.css">
<link rel="stylesheet" href="/site.css">
<link rel="stylesheet" href="/app.css">
<script>try{var s=localStorage.getItem('stamm-theme');if(s)document.documentElement.dataset.theme=s;}catch(e){}</script>
<meta property="og:type" content="website"><meta property="og:site_name" content="regularcards"><meta property="og:title" content="Live demo: the digital stamp card dashboard · regularcards"><meta property="og:description" content="Try the regularcards dashboard right in your browser: design the card, see your customers, launch campaigns. No signup."><meta property="og:url" content="https://aewincards.com/app"><meta property="og:locale" content="en_GB"><meta property="og:image" content="https://aewincards.com/og/en.png?v=138"><link rel="canonical" href="https://aewincards.com/app"><meta name="twitter:title" content="Live demo: the digital stamp card dashboard · regularcards"><meta name="twitter:description" content="Try the regularcards dashboard right in your browser: design the card, see your customers, launch campaigns. No signup."><meta name="rc-multi" content="1"><meta name="rc-base" content="/"><link rel="alternate" hreflang="de" href="https://aewincards.com/de/app"><link rel="alternate" hreflang="en" href="https://aewincards.com/app"><link rel="alternate" hreflang="fr" href="https://aewincards.com/fr/app"><link rel="alternate" hreflang="it" href="https://aewincards.com/it/app"><link rel="alternate" hreflang="es" href="https://aewincards.com/es/app"><link rel="alternate" hreflang="pt" href="https://aewincards.com/pt/app"><link rel="alternate" hreflang="nl" href="https://aewincards.com/nl/app"><link rel="alternate" hreflang="pl" href="https://aewincards.com/pl/app"><link rel="alternate" hreflang="cs" href="https://aewincards.com/cs/app"><link rel="alternate" hreflang="sk" href="https://aewincards.com/sk/app"><link rel="alternate" hreflang="hu" href="https://aewincards.com/hu/app"><link rel="alternate" hreflang="hr" href="https://aewincards.com/hr/app"><link rel="alternate" hreflang="sl" href="https://aewincards.com/sl/app"><link rel="alternate" hreflang="ro" href="https://aewincards.com/ro/app"><link rel="alternate" hreflang="tr" href="https://aewincards.com/tr/app"><link rel="alternate" hreflang="ru" href="https://aewincards.com/ru/app"><link rel="alternate" hreflang="x-default" href="https://aewincards.com/app"><script>window.RC_LANG="en";window.RC_ROOT="en";window.RC_SLUGS={"funktionen": "features", "preise": "pricing", "branchen": "industries", "kontakt": "contact", "ueber-uns": "about", "halbzeit-bonus": "halfway-bonus", "ohne-werbung": "without-ads", "sicherheit": "security", "branche-baeckerei": "bakeries", "branche-bar": "bars", "branche-blumen": "florists", "branche-buchhandlung": "bookshops", "branche-cafe": "cafes", "branche-eissalon": "ice-cream-parlours", "branche-fitness": "gyms-yoga", "branche-friseur": "hair-salons", "branche-hundesalon": "dog-groomers", "branche-imbiss": "kebab-takeaway", "branche-kosmetik": "beauty-salons", "branche-nagelstudio": "nail-studios", "branche-physio": "massage-physio", "branche-reinigung": "dry-cleaners", "branche-restaurant": "restaurants", "branche-solarium": "tanning-studios", "branche-tanzschule": "dance-music-schools", "branche-tattoo": "tattoo-piercing", "branche-waschstrasse": "car-washes", "branche-werkstatt": "car-repair", "branche-hotel": "hotels", "branche-freizeit": "entertainment-leisure", "branche-boutique": "boutiques-retail", "branche-feinkost": "delis-grocers", "branche-tierbedarf": "pet-shops", "branche-kurse": "classes-workshops", "branche-autohaus": "car-dealerships", "branche-tankstelle": "petrol-stations", "branche-fahrrad": "bike-shops", "branche-handy": "phone-repair", "branche-schuster": "cobblers-tailors", "branche-waschsalon": "laundromats", "branche-drogerie": "drugstores-perfumeries", "branche-optiker": "opticians-hearing", "branche-wimpern": "lashes-brows", "branche-spa": "spas-saunas", "branche-kampfsport": "martial-arts-boxing", "branche-klettern": "climbing-gyms", "branche-schlaeger": "tennis-padel-golf", "branche-kinder": "kids-play", "branche-hundeschule": "dog-training", "branche-fleischerei": "butchers", "branche-konditorei": "patisseries", "branche-burger": "burgers-fast-food", "branche-asia": "sushi-asian", "branche-bubbletea": "bubble-tea", "branche-foodtruck": "food-trucks", "branche-heuriger": "wine-taverns", "branche-getraenke": "wine-drinks-shops", "branche-hofladen": "farm-shops", "branche-gartencenter": "garden-centres", "branche-eisenwaren": "hardware-stores", "branche-kiosk": "kiosks-newsagents", "branche-copyshop": "print-copy-shops", "branche-spiele": "games-comics", "branche-coworking": "coworking-spaces"};</script>
</head>
<body class="dash">
<div class="a-shell">
  <aside class="a-side" aria-label="Navigation">
    <div class="a-brand"><a class="brand" href="/"><span class="mk"></span>regularcards</a><span class="a-tag glow" data-en="Demo" data-de="Demo">Demo</span></div>
    <div class="a-shopwrap"><button class="a-shop" type="button" tabindex="-1"><canvas id="shopIco" width="68" height="68"></canvas><div><b id="shopName"></b><span id="shopLoc"></span></div></button><select id="locSel" aria-label="Standort"></select></div>
    <nav id="navList"></nav>
    <div class="a-plan" id="planBox"></div>
    <div class="a-sidefoot">
      <button class="ib" id="langBtn" type="button">EN</button>
      <button class="ib" id="themeBtn" type="button" aria-label="Hell oder dunkel">
        <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
      <a class="a-btn" href="/" style="margin-left:auto" data-en="← Website" data-de="← Website">← Website</a>
    </div>
  </aside>
  <div class="a-wrap">
    <header class="a-top">
      <div style="min-width:0"><h1 id="vTitle"></h1><div class="sub" id="vSub"></div></div>
      <label class="a-search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.3-4.3"/></svg><input id="q" type="search" placeholder="Search customers" data-en-ph="Search customers" data-de-ph="Kunden suchen"></label>
      <button class="a-btn g" id="stampBtn" type="button" data-en="+ Stamp" data-de="+ Stempel">+ Stamp</button>
    </header>
    <main class="a-main" id="main"></main>
  </div>
</div>
<nav class="a-tabbar" id="tabbar" aria-label="Navigation"></nav>
<div class="a-drawer" id="drawer" role="dialog" aria-modal="true"></div>
<div class="a-sheet" id="sheet" role="dialog" aria-modal="true"><div class="box" id="sheetBox"></div></div>
<div class="a-toasts" id="toasts" aria-live="polite"></div>
<script src="/site.js"></script>
<script src="/renderer.js"></script>
<script src="/scene.js"></script>
<script src="/poster.js"></script>
<script src="/reward.js"></script>
<script src="/app.js"></script>
<script src="/app2.js"></script>
<script>appStart(); boot();</script>
</body>
</html>
