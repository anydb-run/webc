# Standarde de stil și design fără cusur

Pe baza jetonelor de design [Lg](../../../ui/Lg/), a pânzei fără cusur [Bg](../../../ui/Bg/) și a sistemului de butoane [Btn](../../../ui/Btn/), mențineți stilurile simple și reutilizabile, fără a rescrie manual degradele și dimensiunile.

## 1. Reutilizarea componentelor de stil de bază și a jetonelor de variabile

- Pentru culorile, degradările și parametrii de layout reutilizați în mai multe locuri, acordați prioritate variabilelor de bază definite concis în `:root` prin `Lg` (cu valori implicite de rezervă pentru a permite previzualizarea independentă a fiecărui component); valorile vizuale locale utilizate de un singur component se scriu direct în fișierul `_.styl` al componentului:
  - Ierarhia culorilor: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Evidențiere și feedback: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Suprafețe și titluri: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Ritm de layout: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Stilurile pentru butoane se unifică prin `import '../Btn/_.js'` în JS, cu reutilizarea numelor de clase; este interzisă rescrierea dimensiunilor și a fundalului butoanelor în componentele de business sau în `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: butoane standard, de culoare principală și de avertizare
  - `.BtnC`: butoane circulare flotante de instrumente de `44x44px` (comune pentru `Back`, `I18nBtn` și `SearchBtn`)
  - `.BtnIco`: butoane inline cu pictogramă de `32x32px` (cu `flex-shrink: 0` automat pentru a preveni comprimarea și trecerea la rând nou)
- Fundalul de depanare pentru pagini sau componente individuale se reutilizează uniform prin `import '../Bg/_.js'` în JS, pentru pânza mătăsasă, cu lumină difuză, fără cusur; nu copiați și lipiți fundaluri cu degrade.

## 2. Izolarea domeniului de aplicare și prevenirea conflictelor de nume de clase

- Toate stilurile se scriu sub numele de clasă rădăcină al componentei respective (de ex. `.Card`, `.Tab`, `.Box`).
- Numele de clase ale elementelor interne nu trebuie să coincidă cu numele de clase rădăcină ale altor componente, pentru a preveni interferența stilurilor la montarea combinată:
  - Containerul de conținut al ferestrei pop-up `Box` folosește `.BoxCard`, pentru a nu coincide cu `.Card` al componentei `Card`
  - Bara de tab-uri `Tab` folosește `.TabNav`, pentru a nu coincide cu `.Nav` al componentei `Nav` (evitând moștenirea `pointer-events: none`)
  - Intrările de demonstrație `Scroll` folosesc `.Item`, pentru a nu coincide cu `.Card`
- Este interzis `@import` între componente în `_.styl` sau `demo/_.styl`; stilurile dependente se aduc automat prin `import '../Other/_.js'` în JS.

## 3. Detalii de design cu sticlă lichidă, fără cusur

- Eliminarea imbricării cu „cutii albe mari": conținutul se aranjează direct pe pânza fluidă `Bg`, evitând panourile grele cu fundal alb și barele superioare albe pe toată lățimea.
- Pentru meniurile derulante, utilizați stratul personalizată cu efect de sticlă mată `.SelMenu` din [Select](../../../ui/Select/), pentru a evita afișarea directă a meniului nativ negru al browserului `<select>`, care ar strica textura vizuală.
- Detalii pentru mobil și aliniere:
  - Containerul de listă `.CardLi` din fereastra pop-up de căutare și câmpul de intrare superior `.SearchHead` trebuie să fie aliniate fără abatere pe marginile stângă și dreaptă
  - Fereastra pop-up de căutare pe mobil se aliniază în partea de sus pentru a evita tastatura soft; dimensiunea fontului din câmpul de intrare trebuie să fie de cel puțin `16px`, pentru a preveni mărirea automată pe iOS
  - Grila se restrânge automat la o singură coloană pe ecrane înguste, asigurând `scrollWidth <= innerWidth` pentru pagină

## 4. Cerințe privind scrierea în Stylus, fonturi și resurse

- Este interzisă setarea `font-family` în fișierele `.styl` ale componentelor obișnuite și din `demo/`; fonturile online variabile pentru întregul site sunt injectate central prin câmpul `css:` din [site.nt](../../../site/site.nt) (se încarcă implicit fontul sans-serif `t` și fontul monospațiat `c` din pachetul de fonturi `18s`), iar [Bg](../../../ui/Bg/) setează uniform, prin `@layer base`, fontul global, moștenirea fontului pentru controalele de formular și clasa utilitară monospațiată `.Mono` (pentru afișarea sau introducerea textului monospațiat, adăugați uniform clasa `Mono` sau utilizați `<code>`/`<pre>`).
- Scrieți proprietăți CSS standard, fără a adăuga manual prefixul `-webkit-`; unitatea de lungime din stiluri se folosește exclusiv `px` (unitățile `rem`, `em`, `pt`, `cm` sunt interzise, cu excepția procentului `%` și a constraintelor de viewport `dvh`/`vw`); dimensiunile în pixeli se aleg preferabil numere întregi; `bun i` instalează automat cârligul git `pre-commit`, care la commit verifică automat fișierele `.styl`/`.css` modificate și semnalează unitățile neconforme.
- Stylus utilizează doar indentare de bază și variabile; funcțiile personalizate și mixin-urile complexe sunt interzise.
- Săgețile de tip zigzag, bifă și iconița circulară de ștergere sunt furnizate de `Lg`, utilizând respectiv `var(--ico-chevron)`, `var(--ico-check)` și `var(--ico-clear)`. Ajustați direcția, dimensiunea și culoarea prin CSS. Săgeata are ca implicită direcția spre dreapta; butoanele de înapoi și înainte trebuie adaptate pentru dirijarea RTL (din dreapta în stânga).
- Iconițele statice se plasează în `ui/<Comp>/svg/`, cele exclusive pentru demo în `demo/svg/`. Stilurile referă fișierele prin `url('./svg/name.svg')`; iconițele colorate folosesc `background-image`, iar cele care își schimbă culoarea odată cu textul folosesc `mask-image` și `background-color currentColor`. JS comută doar numele de clase sau parametrii geometrici dinamici.

## 5. Compresia și distribuirea SVG

- Rularea `bun i` în acest repository instalează automat cârligul `pre-commit`. La commit, SVGO compresia exclusiv SVG-urile din index, păstrând ID-urile elementelor și căile independente. Dacă același fișier conține și modificări nedefinite în index, cârligul actualizează doar zona de index. SVGO nu rulează în fazele de dezvoltare, construcție sau runtime de browser.
- Referați direct fișierele SVG, fără a scrie manual cod Base64 sau escapări. Unelata de build codifică graficele inline într-un Data URL de tip text, escapând caractere precum `#` din culori și `%` din dimensiuni, păstrând sufixul `#id` din numele fișierului.
- `webc dl` păstrează fișierele SVG și căile relative. `webc pub` inline-ază graficul exclusiv al unei singure componente în stilurile respective. Când mai multe componente referă același grafic, se generează un fișier comun `svg/<hash>.js`, importat de componentele implicate.
- Sitele online inline-ază implicit SVG-uri de maximum 4 KiB; graficele mai mari se exportă separat. Graficele inline repetate sunt reutilizate prin variabile CSS. Aplicația offline împachetează graficele în `app.js`.
