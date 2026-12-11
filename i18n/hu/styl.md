# Stílus- és zökkenőmentes tervezési szabályzat

A [Lg](../../ui/Lg/) tervezési tokenek, a [Bg](../../ui/Bg/) zökkenőmentes vászon és a [Btn](../../ui/Btn/) gombrendszer alapján dolgozzunk; tartsuk egyszerűen és újrahasznosíthatónak a stílusokat, és ne írjuk meg újra manuálisan a gradienseket vagy a méreteket.

## 1. Alapstílus-összetevők és változótokenek újrahasznosítása

- Színek, gradiensek és elrendezési paraméterek több helyen történő használatakor elsődlegesen a `:root` szinten, `Lg` segítségével egyszerűsített módon definiált magváltozókat kell alkalmazni (biztonsági alapértékekkel, hogy az egyes komponensek önálló előnézete is működőképes maradjon); az csak egyetlen komponensben használt lokális vizuális értékeket közvetlenül a komponens `_.styl` fájljában kell megadni:
  - Színszintek: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Kiemelés és visszajelzés: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Felületek és fejlécek: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Elrendezési ritmus: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- A gombstílusokat egységesen a JS-ben, `import '../Btn/_.js'` használatával importáljuk, és újrahasznosítjuk az osztályneveket; az üzleti összetevőkben vagy a `demo/_.styl` fájlban tilos felülírni a gombok méretét és hátterét:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: normál, főszínű és figyelmeztető gombok
  - `.BtnC`: `44x44px` méretű, kör alakú, lebegő eszközgomb (a `Back`, `I18nBtn` és `SearchBtn` összetevők egyaránt használják)
  - `.BtnIco`: `32x32px` méretű, soron belüli ikon gomb (automatikusan `flex-shrink: 0`, hogy ne szorítsák össze vagy ne törjön át a következő sorba)
- Az oldalak vagy egyedi összetevők hibakeresési hátteréhez egységesen a JS-ben, `import '../Bg/_.js'` használatával újrahasznosítsuk a zökkenőmentes, selymes, lágyfényű vásznat; ne másoljuk be és ne illesszük ismét a gradiens háttereket.

## 2. Hatókör és osztálynév-ütközések megelőzése

- Minden stílust az összetevő saját gyökér-osztályneve alá írjunk (például `.Card`, `.Tab`, `.Box`).
- Az összetevőn belüli al-elemek osztálynevei semmiképpen sem lehetnek azonosak más összetevők gyökér-osztályneveivel, hogy az együttes beépítés során ne zavarják egymás stílusait:
  - A `Box` pop-up tartalmi burkolata `.BoxCard` nevet használ, így nem ütközik a `Card` összetevő `.Card` osztálynevével
  - A `Tab` fülpanel `.TabNav` nevet használ, így nem ütközik a `Nav` összetevő `.Nav` osztálynevével (hogy ne örököljön `pointer-events: none` tulajdonságot)
  - A `Scroll` bemutatóelemei `.Item` nevet használnak, így nem ütköznek a `.Card` osztálynevével
- Tilos a `_.styl` vagy a `demo/_.styl` fájlban összetevők közötti `@import` használatát; a függőségek stílusait egységesen a JS-ben, `import '../Other/_.js'` használatával állítjuk elő automatikusan.

## 3. A zökkenőmentes, folyékony üveg tervezésének részletei

- Távolítsuk el a nagy fehér dobozok ágyazását: a tartalmat közvetlenül a `Bg` folyékony vásznán rendezzük el, kerülve a nehéz, fehér alapon lévő nagy paneleket és a teljes szélességű fehér felső sávokat.
- A legördülő menüknél a [Select](../../ui/Select/) testreszabott, matt üveghatású úszó rétegét, a `.SelMenu` osztályt kell használni, hogy a böngésző natív fekete keretű `<select>` menüje ne rontsa a megjelenés minőségét.
- Mobilos és igazítási részletek:
  - A keresési pop-up belső listatartálya, a `.CardLi`, valamint a felső beviteli mező, a `.SearchHead` bal és jobb oldali élei pontosan igazodjanak egymáshoz
  - A mobilos keresési pop-upot felfelé igazítsuk, hogy elkerülje a szoftveres billentyűzetet; a beviteli mező betűmérete ne legyen kisebb `16px`-nél, hogy az iOS ne nagyítsa automatikusan
  - Szűk képernyőn a rács automatikusan egyetlen oszlopra álljon át, így az oldal `scrollWidth <= innerWidth` marad

## 4. A Stylus, a betűtípusok és az erőforrások szerkesztési követelményei

- A szabványos komponensekben és a `demo/` mappában található `.styl` fájlokban tilos a `font-family` beállítása; az egész oldalt érintő online, cserélhető betűtípusokat a [site.nt](../../site/site.nt) `css:` mezőjén keresztül kell egységesen beilleszteni (alapértelmezés szerint a `18s` betűtípuscsomag `t` sans-serif és `c` monospaced betűtípusa töltődik be). A [Bg](../../ui/Bg/) az `@layer base` segítségével egységesen állítja be az általános betűtípust, a űrlapkezelők betűtípus-öröklését, valamint a `.Mono` monospaced segédosztályt (a monospaced megjelenítéshez vagy bevitelhez egységesen adható hozzá a `Mono` osztály, illetve használható a `<code>`/`<pre>` elem).
- Írjunk szabványos CSS-tulajdonságokat, ne írjunk meg manuálisan `-webkit-` előtagokat; a pixeles méreteket lehetőség szerint egész számú `px` értékként adjuk meg.
- A Stylusban kizárólag alap behúzásokat és változókat használjunk; tilosak a saját függvények és a bonyolult keverékek.
- Az összetevő ikonjait az `ui/<Comp>/svg/` könyvtárba helyezzük, és a `_.styl` fájlban relatív útvonallal, `./svg/xxx.svg` formában hivatkozzunk rájuk; a `webc dl` és a `webc pub` automatikusan beolvassa, inline-ban beilleszti vagy kinyeri és deduplikálja őket.
