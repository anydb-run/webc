# Konvence stylů a bezšvového designu

Vycházejte z designových tokenů [Lg](../../ui/Lg/), bezšvového plátna [Bg](../../ui/Bg/) a systému tlačítek [Btn](../../ui/Btn/); styly udržujte jednoduché a znovu použitelné, nepište ručně přechody ani rozměry opakovaně.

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
- Pro rozevírací nabídky používejte vlastní vrstvu s efektem matného skla `.SelMenu` z [Select](../../ui/Select/), abyste předešli zobrazení původního černého rámečku `<select>` prohlížeče, které narušuje celkovou kvalitu vzhledu.
- Mobilní zařízení a detaily zarovnání:
  - V kontejneru seznamu `.CardLi` ve vyhledávacím vyskakovacím okně musí být levé a pravé okraje zarovnány bez odchylky s horním vstupním polem `.SearchHead`
  - Vyskakovací okno vyhledávání na mobilních zařízeních je zarovnáno nahoru, aby se vyhnulo softwarové klávesnici; velikost písma vstupního pole nesmí být menší než `16px`, aby iOS pole automaticky nezvětšovalo
  - Na úzkých obrazovkách se mřížka automaticky sbalí do jednoho sloupce, aby platilo `scrollWidth <= innerWidth`

## 4. Požadavky na psaní ve Stylusu, písma a zdroje

- V souborech `.styl` běžných komponent a složky `demo/` je zakázáno nastavovat `font-family`; variabilní písma pro celý web se jednotně vkládají prostřednictvím pole `css:` v [site.nt](../../site/site.nt) (ve výchozím nastavení se načítají bezpatkové písmo `t` a monospace písmo `c` z balíčku `18s`). [Bg](../../ui/Bg/) prostřednictvím `@layer base` jednotně nastavuje globální písmo, přejímání písma u formulářových prvků a nástrojovou třídu `.Mono` pro monospace (pro monospace zobrazení nebo vstup jednotně přidejte třídu `Mono` nebo použijte `<code>`/`<pre>`).
- Používejte standardní CSS vlastnosti a nepište ručně předpony `-webkit-`; rozměry v pixelech uvádějte pokud možno jako celá čísla s jednotkou `px`.
- Ve Stylusu používejte pouze základní odsazení a proměnné; zakázané jsou vlastní funkce i složité mixiny.
- Ikony komponent ukládejte do `ui/<Comp>/svg/` a ve `_.styl` na ně odkazujte relativní cestou `./svg/xxx.svg`; nástroje `webc dl` a `webc pub` je automaticky naskenují, vloží inline nebo extrahují a odstraňují duplikáty.
