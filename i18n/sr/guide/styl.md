# Stilovi i specifikacija besšavnog dizajna

Na osnovu [Lg](../../../ui/Lg/) dizajnerskih tokena, [Bg](../../../ui/Bg/) besšavnog platna i [Btn](../../../ui/Btn/) sistema dugmadi, održavajte stilove jednostavnim i ponovo upotrebljivim, bez ponovnog ručnog pisanja gradijenata i dimenzija.

## 1. Ponovna upotreba osnovnih stilskih komponenti i varijabli-tokena

- Boje, gradijenti i parametri rasporeda koji se koriste na više mesta: prvo koristite centralno definisane osnovne promenljive u `Lg` unutar `:root` (sa rezervnim podrazumevanim vrednostima radi nezavisnog pregleda pojedinačne komponente); lokalne vizuelne vrednosti koje koristi samo jedna komponenta upišite direktno u `_.styl` te komponente:
  - Nivoi boja: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Isticanje i povratna informacija: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Površine i naslovi: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Ritam rasporeda: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Stilovi dugmadi se ujednačavaju u JS-u kroz `import '../Btn/_.js'` i ponovnu upotrebu imena klasa; zabranjeno je prepisivanje dimenzija i pozadina dugmadi u poslovnim komponentama ili u `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: standardna, glavna i upozoravajuća dugmad
  - `.BtnC`: kružno plutajuće alatno dugme `44x44px` (zajedničko za `Back`, `I18nBtn`, `SearchBtn`)
  - `.BtnIco`: unutrašnje ikonično dugme `32x32px` (automatski `flex-shrink: 0` protiv stiskanja i prelamanja redova)
- Pozadina za stranicu ili pojedinačnu komponentu tokom pravljanja odnosi se ujedno kroz JS `import '../Bg/_.js'` i ponovnu upotrebu besšavnog sivilenog platna sa mekom svetlošću, bez kopiranja-i-lepljenja gradijentne pozadine.

## 2. Opseg i sprečavanje sukoba imena klasa

- Svi stilovi pišu se ispod korenskog imena klase same komponente (npr. `.Card`, `.Tab`, `.Box`).
- Imena klasa za unutrašnje pod-elemente strogo je zabranjeno da se poklapaju sa korenskim imenima klasa drugih komponenti, radi sprečavanja međusobnog prekršavanja stilova pri kombinovanom montiranju:
  - Kutijastokontejner sadržaja u skoku `Box` koristi `.BoxCard` i ne sme da se poklapa sa `.Card` iz komponente `Card`
  - Traka `Tab` koristi `.TabNav` i ne sme da se poklapa sa `.Nav` iz komponente `Nav` (izbegavanje nasleđivanja `pointer-events: none`)
  - Prikazani stav `Scroll` koristi `.Item` i ne sme da se poklapa sa `.Card`
- Zabranjeno je `@import` preko komponenti u `_.styl` ili `demo/_.styl`; zavisni stilovi se ujedno unose automatski kroz JS `import '../Other/_.js'`.

## 3. Detalji besšavnog tekućeg stakla u dizajnu

- Uklanjanje velikih belih okvira: sadržaj se direktno slavi na `Bg` fluidno platno, izbegavanje debelih belih panela i celoslojnih belih traka na vrhu.
- Padajuće menje koriste prilagođeni matirani stakleni plutajući panel `.SelMenu` iz [Select](../../../ui/Select/), čime se izbegava direktan prikaz nativnog crnog menija pregledača `<select>` koji narušava vizuelni kvalitet.
- Detalji mobilnog prikaza i poravnanja:
  - Unutar pretrage u skoku, kontejner liste `.CardLi` i gornje polje za unos `.SearchHead` održavaju nultu devijaciju poravnanja sa levim i desnim ivičnikom
  - Pretraga u skoku na mobilnim uređima poravnava se prema vrhu radi izbegavanja meke tastature; veličina fonta u polju za unos ne sme biti manja od `16px` da se spreči automatsko uvećavanje na iOS-u
  - Mreža užih ekrana automatski se sabija u jednu kolonu, osiguravajući da važi `scrollWidth <= innerWidth`

## 4. Zahtevi za pisanje u Stylus-u, fontovima i resursima

- Postavljanje `font-family` u običnim komponentama i u `.styl` fajlovima u `demo/` je zabranjeno; promenljivi web fontovi za ceo sajt jedinstveno se ubacuju preko polja `css:` u [site.nt](../../../site/site.nt) (podrazumevano se učitavaju bezserifni font `t` i monospaced font `c` iz paketa fontova `18s`), dok [Bg](../../../ui/Bg/) preko `@layer base` jedinstveno podesava globalni font, nasleđivanje fontova za kontrole obrazaca i monospaced alatsku klasu `.Mono` (za monospaced prikaz ili unos ujedno dodajte klasu `Mono` ili koristite `<code>`/`<pre>`).
- Пишите стандардне CSS својства без ручног додавања `-webkit-` префикса; за дужинске јединице стилова обавезно користите `px` (забрана `rem`, `em`, `pt`, `cm` и сличних јединица, изузев процената `%` и вортхрудових ограничења `dvh`/`vw`), а пикселске димензије по могућности заокружите на цео број; `bun i` аутоматски инсталира git `pre-commit` хук који при слању аутоматски проверава измењене `.styl`/`.css` датотеке и указује на непримерене јединице.
- Stylus koristi isključivo osnovno uvlačenje i varijable; zabranjene su prilagođene funkcije i složeni miks-ini.
- Универзалне иконе савијене стрелице, потврде и кружног брисања обезбеђује `Lg`, а користе се преко `var(--ico-chevron)`, `var(--ico-check)` и `var(--ico-clear)`. Правоц, величину и боју подешавајте помоћу CSS-а. Стрелица је подразумевано усмерена удесно; дугмад за враћање и напред морају бити прилагођена распореду с десна на лево.
- Статичке иконе смештајте у `ui/<Comp>/svg/`, а иконе за демонстрације у `demo/svg/`. Стилове повезујте са датотекама преко `url('./svg/name.svg')`; колорне иконе задајте помоћу `background-image`, док иконе које мењају боју у складу са текстом задајте помоћу `mask-image` и `background-color currentColor`. JS само мења класе или динамичке геометријске параметре.

## 5. Компресија и дистрибуција SVG-а

- Покретањем `bun i` у овом репозиторијуму аутоматски се инсталира `pre-commit` хук. При слању, SVGO компримује само припремљене SVG датотеке, задржавајући ID елемената и засебне путање. Ако у истој датотеци постоје и неприпремљене измене, хук ажурира само припремљену област. SVGO се не извршава током развоја, грађења ни у прегледачу.
- SVG датотеке директно реферишите без ручног кодирања у Base64 или екранирања. Алат за грађење инлајноване графике кодира у текстуалне Data URL адресе, екранирајући `#` у бојама, `%` у димензијама и сличне знакове, уз задржавање `#id` након имена датотеке.
- `webc dl` задржава SVG датотеке и релативне путање. `webc pub` инлајнује графике које користи једна компонента у њене стилове. Када више компоненти користи исту графику, генерише се заједнички `svg/<hash>.js` који уводе релевантне компоненте.
- На онлајн сајту подразумевано се инлајнују SVG-ови до 4 KiB, док се веће графике издвајају као засебне датотеке. Дуплиране инлајноване графике поново се користе преко CSS променљивих. Ванмрежна апликација спакује графике у `app.js`.
