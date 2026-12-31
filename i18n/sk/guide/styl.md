# Štýly a pravidlá bezšvíkového dizajnu

Vychádzajte z tokenov dizajnu [Lg](../../../ui/Lg/), bezšvíkového plátna [Bg](../../../ui/Bg/) a systému tlačidiel [Btn](../../../ui/Btn/). Udržujte štýly jednoduché a opakovateľne použiteľné; nepíšeme ručne gradienty ani rozmery.

## 1. Opakované použitie základných štýlových komponentov a premenných tokenov

- Farby, prechody a parametre rozloženia používané na viacerých miestach uprednostňujte ako kľúčové premenné stručne definované pomocou `Lg` v `:root` (s rezervnými predvolenými hodnotami, aby fungoval aj samostatný náhľad jednotlivého komponentu); lokálne vizuálne hodnoty používané iba v jednom komponente píšte priamo do súboru `_.styl` daného komponentu:
  - Farebná hierarchia: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Zdôraznenie a spätná väzba: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Povrchy a nadpisy: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Rytmus rozloženia: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Štýly tlačidiel jednotne importujte v JS pomocou `import '../Btn/_.js'` a opakovane používajte triedy. V aplikačných komponentoch ani v `demo/_.styl` nepredefinujte rozmery ani pozadie tlačidiel:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: bežné, hlavné a varovné tlačidlá
  - `.BtnC`: okrúhle nástrojové tlačidlo typu floating s rozmermi `44x44px` (spoločné pre `Back`, `I18nBtn` a `SearchBtn`)
  - `.BtnIco`: ikonové tlačidlo vo vnútri riadka s rozmermi `32x32px` (automaticky `flex-shrink: 0`, aby sa nezmáčalo a nešlo do ďalšieho riadka)
- Na ladenie stránok alebo jednotlivých komponentov používajte jednotne prostredníctvom JS `import '../Bg/_.js'` bezšvíkové hodvábne plátno s jemným osvetlením; gradientné pozadia nekopírujte a nevkladajte.

## 2. Oblasť pôsobnosti a predchádzanie konfliktom tried

- Všetky štýly píšte pod koreňovú triedu príslušného komponentu (napr. `.Card`, `.Tab`, `.Box`).
- Vnútri komponentu sa triedy podprvkov nesmú zhodovať s koreňovými triedami iných komponentov, aby sa pri ich kombinovanom načítavaní navzájom neovplyvňovali štýly:
  - Obsahový obal vyskakovacieho okna `Box` používa `.BoxCard`, aby sa nezhodoval s `.Card` komponentu `Card`
  - Panel záložiek `Tab` používa `.TabNav`, aby sa nezhodoval s `.Nav` komponentu `Nav` (predišlo sa tak preberaniu `pointer-events: none`)
  - Demonštračné položky `Scroll` používajú `.Item`, aby sa nezhodovali s `.Card`
- V `_.styl` ani v `demo/_.styl` sa zakazuje `@import` medzi komponentmi; závislé štýly sa jednotne automaticky načítavajú cez JS `import '../Other/_.js'`.

## 3. Detaily bezšvíkového tekutého skla

- Odstráňte vnorené veľké biele bloky: obsah sa usporadúva priamo na tekutom plátne `Bg`, bez ťažkých bielych panelov a celoširokých bielych horných lišt.
- Rozbaľovacie ponuky používajú prispôsobenú vrstvu s efektom matného skla `.SelMenu` z [Select](../../../ui/Select/), čím sa zabráni priamemu zobrazeniu natívnej čiernej ponuky `<select>` prehliadača, ktorá kazí celkový vzhľad.
- Mobilné zariadenia a detaily zarovnania:
  - Obsahový kontajner zoznamu `.CardLi` vo vyskakovacom okne vyhľadávania a horné vstupné pole `.SearchHead` musia mať ľavé a pravé okraje dokonale zarovnané
  - Vyskakovacie okno vyhľadávania na mobilných zariadeniach sa zarovnáva nahor, aby sa vyhlo softvérovej klávesnici; veľkosť písma vo vstupnom poli nesmie byť menšia než `16px`, aby iOS nevykonalo automatické zväčšenie
  - Na úzkych obrazovkách sa mriežka automaticky zbalí do jedného stĺpca, aby platilo `scrollWidth <= innerWidth`

## 4. Požiadavky na písanie v Styluse, písma a zdroje

- V súboroch `.styl` bežných komponentov a priečinka `demo/` je zakázané nastavovať `font-family`; variabilné písmo pre celý web sa jednotne vkladá cez pole `css:` v [site.nt](../../../site/site.nt) (predvolene sa načítava bezpätkové písmo `t` a monospacované písmo `c` z balíka písma `18s`), [Bg](../../../ui/Bg/) cez `@layer base` jednotne nastavuje globálne písmo, dedenie písma formulárových prvkov a nástrojovú triedu monospacovaného písma `.Mono` (pri monospacovanom zobrazení alebo vstupe jednotne pridajte triedu `Mono` alebo použite `<code>`/`<pre>`).
- Napíšte štandardné CSS vlastnosti bez ručného pridávania predpony `-webkit-`; pri dĺžkových jednotkách v štýloch používajte výlučne `px` (zakázané sú jednotky `rem`, `em`, `pt`, `cm` atď., s výnimkou percenta `%` a viewportových jednotiek `dvh`/`vw`); pixelové rozmery zaokrúhľujte na celé čísla. `bun i` automaticky nainštaluje git hák `pre-commit`, ktorý pri commitovaní automaticky skontroluje zmenené súbory `.styl`/`.css` a upozorní na nevyhovujúce jednotky.
- V Styluse používajte iba základné odsadenie a premenné; zakazujú sa vlastné funkcie aj zložité mixíny.
- Univerzálne šípky typu chevron, zaškrtnutia a kruhové ikony odstránenia poskytuje komponent `Lg`; používajú sa pomocou `var(--ico-chevron)`, `var(--ico-check)` a `var(--ico-clear)`. Smer, veľkosť a farbu upravíte prostredníctvom CSS. Šípka smeruje výchoďavo doprava; tlačidlá späť a ďalej musia byť prispôsobené pre typografiu zprava doľava.
- Statické ikony umiestnite do `ui/<Comp>/svg/`, ikony špecifické pre demo do `demo/svg/`. V štýloch sa súbory odkazujú cez `url('./svg/name.svg')`; farebné ikony sa používajú pomocou `background-image`, ikony, ktoré menia farbu podľa textu, pomocou `mask-image` a `background-color currentColor`. V JS sa len prepínajú triedy alebo dynamické geometrické parametre.

## 5. Kompresia a distribúcia SVG

- Vykonaním `bun i` v tomto repozitári sa automaticky nainštaluje hák `pre-commit`. Pri commiti SVGO komprimuje iba dočasne uložené (staged) SVG súbory, pritom zachová ID prvkov a nezávislé cesty. Ak v rovnakom súbore existujú aj nedomlenené (unstaged) zmeny, hák aktualizuje iba dočasné úložisko. SVGO sa nespúšťa počas vývoja, buildu ani v runtime prehliadača.
- SVG súbory odkazujte priamo, ručné Base64 kódovanie ani escapovanie nie je potrebné. Build nástroj inline grafiku zakóduje do textového Data URL, escapuje znaky ako `#` v farbe, `%` v rozmeroch atď., pričom zachová `#id` za názvom súboru.
- `webc dl` zachováva SVG súbory a relatívne cesty. `webc pub` inline grafiku špecifickú pre jednotlivé komponenty priamo do ich štýlov. Keď viac komponentov odkazuje na rovnakú grafiku, vytvorí sa zdieľaný súbor `svg/<hash>.js`, ktorý príslušné komponenty importujú.
- Online lokalita defaultne inline SVG s veľkosťou do 4 KiB; väčšiu grafiku exportuje samostatne. Opakujúce sa inline grafiky sa opätovne využívajú prostredníctvom CSS premenných. Offline aplikácia grafiky zabalí do `app.js`.
