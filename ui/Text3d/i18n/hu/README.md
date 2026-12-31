# Többnyelvű térbeli szöveg

A fordítás és a karakterjelölés szinkronban vázlatot készít, először az alapvázlatra ferde vonalakat húzva, a rövidebb alátéteket és a magasabb felső rétegű üres keretet felemelve, majd alulról felfelé a szilárd színt betöltve. Bezárás közben az alapvázlat elhalványul, a ferde vonalak kizárólag az alapvázlat vonalainak belső terén jelennek meg, a glifusok belső területei átlátszók maradnak. A böngésző kezeli a betűtípust, a ligatúrákat és a sorkördöt, többsoros szöveg esetén a tényleges glifusfelső élénél korlátozzák a felemelés magasságát.

A [3D szójel](../../../Word3d/i18n/zh/README.md) mellé helyezzen egy kizárólag szöveget tartalmazó `.Brief` fájlt. Önmagában történő használat esetén a rendszergazda biztosítja az eszközt, a [szójel-paramétereket](../../../wgpu/draft/letter.js) és a képkocka-ciklust.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Kezdőrzés előtt a `pose` mezőbe írd be a betűfelületi színátmenet három színét és az oldalfal színét. Minden képkockán frissítsd a paramétereket, és hívd meg a `draw(progress, force)` függvényt; a haladásérték 0 és 1 között mozog. A méret, a betűtípus és a fordítás változása újracsoportosítást indít a hostban.
- A vászon leadása után átveszi az eredeti szövegelemet, második szövegréteg felrakása nem szükséges. Ha a host elrejt, vagy csökkenteni kell a dinamikus effektusokat, hívja meg a `hide()` funkciót; eltávolításkor a `dispose()`-t. Üres szöveg, több elemet tartalmazó tartalom vagy a vászon nem létrehozható környezet esetén az eredeti elrendezés marad.
- A [kínai írásvonások](../../js/han.js) kizárólag a megjelenítési sorrendet szabályozzák. Minden hexadecimális számjártár a vízszintes és a függőleges koordinátát jelöli, a szóköz a toll emelését jelzi. A konfigurálatlan karakterek olvasási sorrendben, a glifa mentén bontakoznak ki; a ligatúrák és az összetett jelek az egész sortípusozást megőrzik.
