# A kiváltó gomb közelében megjelenő úszópanel és a bezárás időzítésének kezelése

A Select, a SelectSearch, a DropMenu és az InputDate komponensek számára újrahasznosítható. Az Lg LgPanel stílusával egységesíti a szegélyt, a lekerekített sarkokat, a háttér és az árnyék megjelenését. Az úszópanel a böngésző legfelső rétegében jelenik meg, hogy a görgethető tartály ne vágja le. A hívó fél felelős a tartalomért, a szerepkörért, a kiváltó eseményért és a megnyitás utáni fókuszért.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- A `root` tartalmazza a kiváltó gombot, vagyis a `trigger` elemet, valamint a `menu` úszópanelt. A negyedik paraméterrel megadható a pozicionáláshoz használt elem; alapértelmezés szerint a gombot használja.
- A `fit(menu, width, height)` ötödik paraméter a külső sor szélessége és a rendelkezésre álló magassága alapján állítja a rács méretét, és lehetőleg felülről jeleníti meg.
- A `isOpen()` lekérdezi az állapotot. A kiváltó elem `aria-expanded` attribútuma jelzi a kinyitott állapotot, az úszópanel stílusa a `:popover-open` szelvéccsel választható ki. A `position()` a tartalom módosulása után újrapozicionálja az elemet.
- A `close()` bezárja az elemet, a `dismiss()` pedig egyben visszaadja a fókuszt a gombnak. Az Esc lenyomása a `dismiss()`-sal egyenértékű. Bezárás történik külső területre kattintáskor, a fókusz eltávolodásakor, a külső tartalom görgetésekor vagy az ablakméret módosításakor.
- A `unmount()` bezárja az elemet és eltávolítja az eseményfigyelőket; a csomópontot a hívó fél szünteti meg.
