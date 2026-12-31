# Stílus- és zökkenőmentes tervezési szabályzat

A [Lg](../../../ui/Lg/) tervezési tokenek, a [Bg](../../../ui/Bg/) zökkenőmentes vászon és a [Btn](../../../ui/Btn/) gombrendszer alapján dolgozzunk; tartsuk egyszerűen és újrahasznosíthatónak a stílusokat, és ne írjuk meg újra manuálisan a gradienseket vagy a méreteket.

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
- A legördülő menüknél a [Select](../../../ui/Select/) testreszabott, matt üveghatású úszó rétegét, a `.SelMenu` osztályt kell használni, hogy a böngésző natív fekete keretű `<select>` menüje ne rontsa a megjelenés minőségét.
- Mobilos és igazítási részletek:
  - A keresési pop-up belső listatartálya, a `.CardLi`, valamint a felső beviteli mező, a `.SearchHead` bal és jobb oldali élei pontosan igazodjanak egymáshoz
  - A mobilos keresési pop-upot felfelé igazítsuk, hogy elkerülje a szoftveres billentyűzetet; a beviteli mező betűmérete ne legyen kisebb `16px`-nél, hogy az iOS ne nagyítsa automatikusan
  - Szűk képernyőn a rács automatikusan egyetlen oszlopra álljon át, így az oldal `scrollWidth <= innerWidth` marad

## 4. A Stylus, a betűtípusok és az erőforrások szerkesztési követelményei

- A szabványos komponensekben és a `demo/` mappában található `.styl` fájlokban tilos a `font-family` beállítása; az egész oldalt érintő online, cserélhető betűtípusokat a [site.nt](../../../site/site.nt) `css:` mezőjén keresztül kell egységesen beilleszteni (alapértelmezés szerint a `18s` betűtípuscsomag `t` sans-serif és `c` monospaced betűtípusa töltődik be). A [Bg](../../../ui/Bg/) az `@layer base` segítségével egységesen állítja be az általános betűtípust, a űrlapkezelők betűtípus-öröklését, valamint a `.Mono` monospaced segédosztályt (a monospaced megjelenítéshez vagy bevitelhez egységesen adható hozzá a `Mono` osztály, illetve használható a `<code>`/`<pre>` elem).
- Írj szabványos CSS-tulajdonságokat, és ne használj kézzel `-webkit-` előtagokat; a stílushoz tartozó hosszúságegységekhez kizárólag `px` használható (`rem`, `em`, `pt`, `cm` és más hasonló egységek tiltottak, a `%` százalékjel, valamint a `dvh`/`vw` nézetablak-alapú korlátok kivételével), a pixeles méreteket pedig lehetőleg egész számokkal add meg; a `bun i` parancs automatikusan telepíti a git `pre-commit` horogprogramját, amely beküldéskor ellenőrzi az érintett `.styl`/`.css` fájlokat, és figyelmeztet a tiltott egységekre.
- A Stylusban kizárólag alap behúzásokat és változókat használjunk; tilosak a saját függvények és a bonyolult keverékek.
- Az általános nyílvonalas nyilakat, pipa- és kör alakú törlésikonokat az `Lg` szolgáltatja; rendre a `var(--ico-chevron)`, a `var(--ico-check)` és a `var(--ico-clear)` változókat használd. Irányukat, méretüket és színüket CSS-sel állítsd be. A nyíl alapértelmezés szerint jobbra mutat; a vissza- és továbblépés gombokat a jobbról balra haladó elrendezéshez kell igazítani.
- A statikus ikonokat a `ui/<Comp>/svg/` mappába, a kizárólag bemutatóra szolgáló ikonokat pedig a `demo/svg/` mappába helyezd. A stílusokban a fájlokat `url('./svg/name.svg')` hivatkozással használd; a színes ikonokhoz `background-image`, a szöveg színéhez adaptálódó ikonokhoz pedig `mask-image` és `background-color currentColor` használata javasolt. A JS kizárólag osztályneveket vagy dinamikus geometriai paramétereket módosít.

## 5. SVG-tömörítés és -terjesztés

- Ebben a tárolóban a `bun i` parancs automatikusan telepíti a `pre-commit` horogprogramját. Beküldéskor az SVGO csak az előkészített SVG-fájlokat tömöríti, az elemek ID-jét és az önálló útvonalakat azonban érintetlenül hagyja. Ha ugyanabban a fájlban előkészítetlen módosítások is vannak, a horogprogram kizárólag az előkészítési területet frissíti. Az SVGO sem fejlesztés, sem összeállítás, sem böngészőben történő futtatás során nem hajtódik végre.
- Hivatkozz közvetlenül az SVG-fájlokra; nem kell kézzel Base64-kódolni vagy karaktereket escapelni. Az összeállító eszköz a beágyazott grafikai elemeket szöveges Data URL-lé kódolja, miközben escapeli a színekben szereplő `#` jelet, a méretekben szereplő `%` jelet és más hasonló karaktereket, de a fájlnév után következő `#id` részt érintetlenül hagyja.
- A `webc dl` megőrzi az SVG-fájlokat és a relatív elérési utakat. A `webc pub` az egyes komponensekhez kizárólag tartozó grafikai elemeket beágyazza a komponens stílusába. Ha több komponens ugyanazt a grafikai elemet használja, létrejön egy megosztott `svg/<hash>.js` fájl, amelyet az érintett komponensek importálnak.
- Az online webhely alapértelmezésben legfeljebb 4 KiB méretű SVG-fájlokat ágyaz be; a nagyobb grafikai elemeket külön fájlban menti. Az ismétlődő, beágyazott grafikai elemeket CSS-változókon keresztül használja újra. Az offline alkalmazás a grafikai elemeket az `app.js` fájlba csomagolja.
