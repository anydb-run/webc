# Stila un bezšuvju dizaina specifikācija

Pamatojoties uz [Lg](../../ui/Lg/) dizaina marķieriem, [Bg](../../ui/Bg/) bezšuvju audeklu un [Btn](../../ui/Btn/) pogu sistēmu, saglabājiet vienkāršu un atkārtoti izmantojamu stilu, izvairoties no atkārtotas gradientu un izmēru manuālas rakstīšanas.

## 1. Pamata stila komponentu un mainīgo marķieru atkārtota izmantošana

- Krāsu, pāreju un izkārtojuma parametriem, kas tiek izmantoti vairākās vietās, vispirms izmantojiet `Lg` `:root` vienkāršoti definētos galvenos mainīgos (ar rezerves noklusējuma vērtībām, lai nodrošinātu atsevišķu komponentu neatkarīgu priekšskatījumu); lokālās vizuālās vērtības, kas paredzētas tikai vienam komponentam, rakstiet tieši komponenta `_.styl` failā:
  - Krāsu hierarhija: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Akcentējums un atgriezeniskā saite: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Virsmas un virsraksti: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Izkārtojuma ritms: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Pogu stils tiek vienots JS failā `import '../Btn/_.js'` un klases nosaukumi tiek izmantoti atkārtoti; biznesa komponentos vai failā `demo/_.styl` aizliegts pārrakstīt pogu izmēru un fonu:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: parastā, pamatkrāsas un brīdinājuma poga
  - `.BtnC`: `44x44px` apaļa peldošā rīku poga (koplietota `Back`, `I18nBtn`, `SearchBtn`)
  - `.BtnIco`: `32x32px` iekļautā ikonas poga (automātiski `flex-shrink: 0`, lai novērstu saspiešanu un pāreju uz nākamo rindu)
- Lapas vai atsevišķa komponenta atkļūdošanas fons tiek vienots, JS failā `import '../Bg/_.js'` atkārtoti izmantojot bezšuvju zīda maigās gaismas audeklu, nevis kopējot un ielīmējot gradienta fonu.

## 2. Darbības joma un klases nosaukumu konfliktu novēršana

- Visi stili tiek rakstīti zem paša komponenta saknes klases nosaukuma (piem., `.Card`, `.Tab`, `.Box`).
- Komponenta iekšējo apakšelementu klases nosaukumiem stingri aizliegts būt vienādiem ar citu komponentu saknes klases nosaukumiem, lai kombinētas montēšanas laikā novērstu stilu savstarpēju ietekmi:
  - `Box` uznirstošā loga satura apvalks izmanto `.BoxCard`, nenesot tādu pašu nosaukumu kā `Card` komponenta `.Card`
  - `Tab` cilņu josla izmanto `.TabNav`, nenesot tādu pašu nosaukumu kā `Nav` komponenta `.Nav` (lai izvairītos no `pointer-events: none` mantošanas)
  - `Scroll` demonstrācijas vienumi izmanto `.Item`, nenesot tādu pašu nosaukumu kā `.Card`
- Failos `_.styl` vai `demo/_.styl` aizliegts izmantot `@import` starp komponentiem; atkarīgie stili vienoti tiek automātiski iekļauti ar JS `import '../Other/_.js'`.

## 3. Bezšuvju šķidrā stikla dizaina detaļas

- Atteikties no lielo balto kastu ligzdošanas: saturs tiek izkārtots tieši uz `Bg` plūstošā audekla, izvairoties no masīviem lieliem paneļiem ar baltu fonu un pilna platuma baltām augšējām joslām.
- Izvēlnes izmanto [Select](../../ui/Select/) pielāgoto miglotā stikla parādīšanās slāni `.SelMenu`, lai izvairītos no pārlūkprogrammas dzimtā melnā ietvara `<select>` izvēlnes, kas bojātu vizuālo izjūtu.
- Mobilās versijas un izlīdzināšanas detaļas:
  - Meklēšanas uznirstošā loga saraksta konteinerim `.CardLi` un augšējam ievades laukam `.SearchHead` kreisās un labās malas jābūt precīzi izlīdzinātām bez novirzēm
  - Mobilajā versijā meklēšanas uznirstošais logs ir izlīdzināts pie augšas, lai izvairītos no ekrāna tastatūras; ievades lauka fonta izmērs nav mazāks par `16px`, lai novērstu iOS automātisko palielināšanu
  - Šaurā ekrānā režģis automātiski sakļaujas vienā kolonnā, nodrošinot, ka lapai `scrollWidth <= innerWidth`

## 4. Prasības attiecībā uz Stylus, fontiem un resursu rakstīšanu

- Parastajos komponentos un `demo/` direktorijas `.styl` failos aizliegts norādīt `font-family`; visā vietnē izmantojamo tiešsaistes mainīgo fontu vienoti injicē, izmantojot [site.nt](../../site/site.nt) lauku `css:` (noklusējuma režīmā tiek ielādēts fontu pakas `18s` bezserifs fonts `t` un monoplats fonts `c`), savukārt [Bg](../../ui/Bg/) ar `@layer base` vienoti nosaka globālo fontu, veidlapas elementu fontu mantojumu un monoplata rīku klasi `.Mono` (monoplata attēlojumam vai ievadei vienoti pievienojiet klasi `Mono` vai izmantojiet `<code>`/`<pre>`).
- Rakstiet standarta CSS īpašības, nerakstiet `-webkit-` priedēkļus manuāli; pikseļu izmēriem pēc iespējas izmantojiet veselus skaitļus `px`.
- Stylus izmantojiet tikai pamata atkāpes un mainīgos; pielāgotas funkcijas un sarežģīti maisījumi (mixin) ir aizliegti.
- Komponentu ikonas ievietojiet `ui/<Comp>/svg/` un failā `_.styl` atsaucieties uz tām ar relatīvo ceļu `./svg/xxx.svg`; `webc dl` un `webc pub` tās automātiski skenēs, iekļaus iekšēji vai izvilks un deduplicēs.
