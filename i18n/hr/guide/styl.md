# Pravila stila i bešavnog dizajna

Temeljeno na tokenima dizajna [Lg](../../../ui/Lg/), bešavnom platnu [Bg](../../../ui/Bg/) i sustavu gumba [Btn](../../../ui/Btn/), uz zadržavanje jednostavnih i višekratno upotrebljivih stilova, bez ručnog ponavljanja gradijenata i dimenzija.

## 1. Ponovna upotreba osnovnih stilskih komponenti i varijabli tokena

- Za boje, prijelaze i parametre rasporeda koji se višekratno koriste, prvenstveno primjenjujte temeljne varijable koje `Lg` sažeto definira u `:root` (s podrazumijevanim vrijednostima kao sigurnosnom opcijom za zasebnu preglednost pojedinačne komponente); lokalne vizualne vrijednosti koje koristi samo jedna komponenta izravno upišite u `_.styl` te komponente:
  - Hijerarhija boja: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Naglasci i povratne informacije: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Površine i naslovi: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Ritam rasporeda: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Stilove gumba ujednačeno postavljajte u JS-u s `import '../Btn/_.js'` i ponovno upotrebljavajte nazive klasa; zabranjeno je prepisivati dimenzije i pozadinu gumba u poslovnim komponentama ili u `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: standardni, glavni i upozoravajući gumbi
  - `.BtnC`: kružni plutajući alatni gumbi `44x44px` (zajednički za `Back`, `I18nBtn`, `SearchBtn`)
  - `.BtnIco`: ugrađeni gumbi s ikonama `32x32px` (automatski `flex-shrink: 0` radi sprječavanja stiskanja i prijeloma retka)
- Pozadina za otklanjanje pogrešaka stranice ili pojedinačne komponente ujednačeno se ponovno upotrebljava putem JS-a `import '../Bg/_.js'` kao bešavno svileno mekano platno; nemojte kopirati i lijepiti gradijentne pozadine.

## 2. Opseg i sprječavanje sukoba naziva klasa

- Svi stilovi pišu se pod korijenskim nazivom same komponente (npr. `.Card`, `.Tab`, `.Box`).
- Nazivi klasa podelemenata unutar komponente strogo ne smiju biti isti kao korijenski nazivi drugih komponenti kako bi se spriječilo međusobno ometanje stilova pri kombiniranom montiranju:
  - `Box` ljuska sadržaja skočnog prozora upotrebljava `.BoxCard` i ne dijeli naziv s `.Card` komponente `Card`
  - `Tab` traka kartica upotrebljava `.TabNav` i ne dijeli naziv s `.Nav` komponente `Nav` (izbjegava nasljeđivanje `pointer-events: none`)
  - `Scroll` demonstracijske stavke upotrebljavaju `.Item` i ne dijele naziv s `.Card`
- Zabranjen je međukomponentni `@import` u `_.styl` ili `demo/_.styl`; ovisni stilovi ujednačeno se automatski uključuju putem JS-a `import '../Other/_.js'`.

## 3. Pojedinosti bešavnog dizajna tekućeg stakla

- Uklanjanje ugniježđenih velikih bijelih okvira: sadržaj se izravno slaže na fluidnom platnu `Bg`, izbjegavajući teške velike bijele panele i pune bijele gornje trake.
- Za izbornike s padajućim popisom upotrijebite prilagođeni staklasti plutajući sloj `.SelMenu` iz [Select](../../../ui/Select/), kako biste izbjegli da se izravno otvori izvorni crni izbornik preglednika `<select>` i naruši vizualni dojam.
- Pojedinosti mobilnih uređaja i poravnanja:
  - Kontejner popisa `.CardLi` i gornje polje za unos `.SearchHead` u skočnom prozoru pretraživanja ostaju poravnati bez odstupanja po lijevom i desnom rubu
  - Na mobilnim uređajima skočni prozor pretraživanja poravnava se prema gore kako bi se izbjegla meka tipkovnica; veličina fonta polja za unos nije manja od `16px` kako bi se spriječilo automatsko povećavanje na iOS-u
  - Mreža na uskim zaslonima automatski se skuplja u jedan stupac, osiguravajući da je `scrollWidth <= innerWidth`

## 4. Zahtjevi za pisanje u Stylusu, fontovima i resursima

- U `.styl` datotekama običnih komponenti i `demo/` zabranjeno je postavljati `font-family`; online varijabilni fontovi za cijelo mjesto ujednačeno se ubrizgavaju putem polja `css:` u [site.nt](../../../site/site.nt) (podrazumijevano se učitavaju bezserifni font `t` i monospacijski font `c` iz paketa fontova `18s`), dok [Bg](../../../ui/Bg/) putem `@layer base` ujednačeno postavlja globalni font, nasljeđivanje fonta za kontrole obrazaca te alatnu klasu `.Mono` za monospacijski prikaz (za monospacijski prikaz ili unos ujednačeno dodajte klasu `Mono` ili upotrijebite `<code>`/`<pre>`).
- Napišite standardne CSS osobine bez ručnog dodavanja prefiksa `-webkit-`; za jedinice duljine u stilovima uvijek koristite `px` (zabranjene su jedinice `rem`, `em`, `pt`, `cm` itd., osim postotaka `%` i vizualnih ograničenja `dvh`/`vw`); pixelne dimenzije zaokružite na cijele brojeve. `bun i` automatski instalira git `pre-commit` hook koji prilikom commita provjerava izmijenjene `.styl`/`.css` datoteke i upozorava na nedopuštene jedinice.
- U Stylusu upotrebljavajte samo osnovno uvlačenje i varijable; zabranjene su prilagođene funkcije i složeni mixini.
- Opće strelice polilinija, potvrdni znak i kružna ikona za brisanje osigurani su putem `Lg` – koriste se `var(--ico-chevron)`, `var(--ico-check)` i `var(--ico-clear)`. Smjer, veličinu i boju prilagodite putem CSS-a. Strelica prema zadanim postavkama usmjerena je udesno; gumb za povlačenje i gumb za naprijed moraju podržavati RTL (desno-lijevo) tipografiju.
- Statične ikone nalaze se u `ui/<Comp>/svg/`, a ikone isključivo za demo u `demo/svg/`. Stilizacija reference datoteke putem `url('./svg/name.svg')`; obojane ikone koriste `background-image`, a ikone koje prate boju teksta koriste `mask-image` i `background-color currentColor`. JS prebacuje samo imenike razreda ili dinamičke geometrijske parametre.

## 5. Kompresija i distribucija SVG-a

- Pokretanjem `bun i` u ovom repou automatski se instalira `pre-commit` hook. Prilikom commita SVGO komprimira samo staged SVG datoteke, čuvajući ID-jeve elemenata i samostalne putanje. Ako ista datoteka ima i nestaged izmjene, hook osvježava samo staging area. SVGO se ne pokreće tijekom razvoja, izgradnje niti u pregledniku u vrijeme izvršavanja.
- SVG datoteke reference se izravno – nema potrebe za ručnim Base64 kodiranjem niti escape sekvencama. Alati za izgradnju inline grafiku kodiraju kao tekstualni Data URL, escape-aju znakove poput `#` u bojama i `%` u dimenzijama, a čuvaju `#id` nakon naziva datoteke.
- `webc dl` čuva SVG datoteke i relativne putanje. `webc pub` inlineira grafičke elemente isključive za jednu komponentu direktno u stilove te komponente. Kada više komponenti referencira isti grafički element, generira se zajednička `svg/<hash>.js` datoteka koju uvoze relevantne komponente.
- Online sučelje prema zadanim postavkama inlineira SVG-ove do 4 KiB, a veće grafike ispisuje odvojeno. Ponovljene inline grafike ponovno se koriste putem CSS varijabli. Offline aplikacije spakiraju grafike u `app.js`.
