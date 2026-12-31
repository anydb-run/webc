# Konvence stylů a bezšvového designu

Vycházejte z designových tokenů [Lg](../../../ui/Lg/), bezšvového plátna [Bg](../../../ui/Bg/) a systému tlačítek [Btn](../../../ui/Btn/); styly udržujte jednoduché a znovu použitelné, nepište ručně přechody ani rozměry opakovaně.

## 1. Znovu používejte základní stylové komponenty a tokeny proměnných

- Pro barvy, přechody a layoutové parametry používané na více místech upřednostněte jádrové proměnné stručně definované pomocí `Lg` v `:root` (s výchozími hodnotami pro zajištění samostatného náhledu jednotlivých komponent); lokální vizuální hodnoty používané pouze jednou komponentou zapisujte přímo do jejího souboru `_.styl`:
  - Úrovně barev: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Zdůraznění a zpětná vazba: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Povrchy a titulky: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Layoutový rytmus: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Styly tlačítek sjednoťte v JS pomocí `import '../Btn/_.js'` a znovu používejte třídy; v obchodních komponentách ani v `demo/_.styl` nepřepisujte rozměry ani pozadí tlačítek:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: běžná, tlačítka hlavní barvy a varovná tlačítka
  - `.BtnC`: kulaté nástrojové tlačítko s plovoucí pozicí o velikosti `44x44px` (společné pro `Back`, `I18nBtn` a `SearchBtn`)
  - `.BtnIco`: řádková ikonová tlačítka o velikosti `32x32px` (automaticky `flex-shrink: 0`, aby se nezmáčela a nepřecházela na nový řádek)
- Pozadí pro ladění stránek nebo jednotlivých komponent sjednoťte přes `import '../Bg/_.js'` v JS – znovu používejte bezšvové hedvábné plátno s jemným světlem, nekopírujte a nevložíte přechodové pozadí.

## 2. Omezení působnosti a prevence konfliktů názvů tříd

- Všechny styly zapisujte pod kořenovou třídu dané komponenty (např. `.Card`, `.Tab`, `.Box`).
- Třídy vnitřních prvků komponenty nesmí mít stejný název jako kořenové třídy jiných komponent, aby se při kombinovaném namontování styly ne
  - Obsahové pouzdro okna `Box` používá třídu `.BoxCard`, aby se nekrýsala s `.Card` komponenty `Card`
  - Záložkový panel `Tab` používá třídu `.TabNav`, aby se nekrýsala s `.Nav` komponenty `Nav` (aby se předešlo zdělení `pointer-events: none`)
  - Ukázkové položky `Scroll` používají třídu `.Item`, aby se nekrýsaly s `.Card`
- V souborech `_.styl` nebo `demo/_.styl` je zakázáno používat `@import` mezi komponentami; závislé styly se automaticky načítají prostřednictvím JS `import '../Other/_.js'`.

## 3. Detaily designu plynulého „tekutého skla“

- Odstraňte vnořené velké bílé bloky: obsah se přímo umisťuje na plynulé plátno `Bg`, čímž se předejde objemným bílým panelům a celoširokým bílým horním lištám.
- Pro rozevírací nabídky používejte vlastní vrstvu s efektem matného skla `.SelMenu` z [Select](../../../ui/Select/), abyste předešli zobrazení původního černého rámečku `<select>` prohlížeče, které narušuje celkovou kvalitu vzhledu.
- Mobilní zařízení a detaily zarovnání:
  - V kontejneru seznamu `.CardLi` ve vyhledávacím vyskakovacím okně musí být levé a pravé okraje zarovnány bez odchylky s horním vstupním polem `.SearchHead`
  - Vyskakovací okno vyhledávání na mobilních zařízeních je zarovnáno nahoru, aby se vyhnulo softwarové klávesnici; velikost písma vstupního pole nesmí být menší než `16px`, aby iOS pole automaticky nezvětšovalo
  - Na úzkých obrazovkách se mřížka automaticky sbalí do jednoho sloupce, aby platilo `scrollWidth <= innerWidth`

## 4. Požadavky na psaní ve Stylusu, písma a zdroje

- V souborech `.styl` běžných komponent a složky `demo/` je zakázáno nastavovat `font-family`; variabilní písma pro celý web se jednotně vkládají prostřednictvím pole `css:` v [site.nt](../../../site/site.nt) (ve výchozím nastavení se načítají bezpatkové písmo `t` a monospace písmo `c` z balíčku `18s`). [Bg](../../../ui/Bg/) prostřednictvím `@layer base` jednotně nastavuje globální písmo, přejímání písma u formulářových prvků a nástrojovou třídu `.Mono` pro monospace (pro monospace zobrazení nebo vstup jednotně přidejte třídu `Mono` nebo použijte `<code>`/`<pre>`).
- Používejte standardní CSS vlastnosti, předponu `-webkit-` nepište ručně; pro jednotky délky ve stylech používejte výhradně `px` (zakázány jsou jednotky `rem`, `em`, `pt`, `cm` atd., s výjimkou procent `%` a viewportových omezení `dvh`/`vw`); rozměry v pixelech berte vždy jako celočíselné hodnoty; `bun i` automaticky nainstaluje git `pre-commit` hák, který při commitu automaticky kontrolová změněné soubory `.styl`/`.css` a upozorní na zakázané jednotky.
- Ve Stylusu používejte pouze základní odsazení a proměnné; zakázané jsou vlastní funkce i složité mixiny.
- Obecné šipky (čárky), zaškrtnutí a kruhové ikony odstranění poskytuje `Lg`, konkrétně pomocí `var(--ico-chevron)`, `var(--ico-check)` a `var(--ico-clear)`. Směr, velikost a barvu upravujte pomocí CSS. Šipka směřuje výchozí doprava; tlačítka zpět a dál je třeba přizpůsobit proprava-levému (RTL) rozvržení.
- Statické ikony se umísťují do `ui/<Comp>/svg/`, ikony určené výhradně pro dema do `demo/svg/`. Stýly odkazují na soubory pomocí `url('./svg/name.svg')`; barevné ikony se používají přes `background-image`, ikony, které se barevně mění podle textu, přes `mask-image` a `background-color currentColor`. JS přepíná pouze třídy nebo dynamické geometrické parametry.

## 5. Komprese a distribuce SVG

- Spuštění `bun i` v tomto repozitáři automaticky nainstaluje `pre-commit` hák. Při commitu SVGO komprimuje pouze soubory SVG v dočasné oblasti (staged), přičemž zachovává ID prvků a samostatné cesty. Pokud má stejný soubor i nezastavené (unstaged) změny, hák aktualizuje pouze dočasné pole. Během vývoje, stavby a běhu v prohlížeči se SVGO nespouští.
- Odkazujte přímo na soubory SVG, není třeba ručně kódovat Base64 ani escapovat znaky. Sběrový nástroj zakóduje vkladové (inline) grafy do textového Data URL, escapuje znaky jako `#` v barvách či `%` v rozměrech a zachová `#id` za názvem souboru.
- `webc dl` zachovává soubory SVG i relativní cesty. `webc pub` vloží grafy, které používá pouze jeden komponent, přímo do stylu komponentu. Pokud více komponentů odkazuje na stejný graf, vygeneruje se sdílený soubor `svg/<hash>.js`, který importují příslušné komponenty.
- Webová stránka výchozí inlinuje SVG o velikosti do 4 KiB; větší grafy se výstupují samostatně. Duplicitní vkladové grafy se opakovaně využívají prostřednictvím proměnných CSS. Offline aplikace balí grafy do `app.js`.
