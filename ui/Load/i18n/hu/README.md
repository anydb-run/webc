# Tiszta CSS-alapú betöltési animáció

A `Load` komponens külön importálásával kör alakú betöltési animáció jeleníthető meg. Ha az oldal már használja az `Lg` komponenst, annak színskáláját és üveghatású háttérét veszi át; a kör színét a `--c-load` CSS-változóval is beállítható. A komponens automatikusan alkalmazkodik a rendszer olyan beállításaihoz, amelyek csökkentik a mozgás- és animációs hatásokat; futásidejű JS-kód nem szükséges.

## Beépítési tudnivalók

A `Load` csomópontot a várakozási területbe kell helyezni. A kérés indításakor állítsuk be a tartály `aria-busy` tulajdonságát, befejezése után pedig távolítsuk el a jelzőt, és állítsuk vissza az eredeti állapotot. Gombokban használjuk a `Load Sm` formát, és állítsuk be a natív `disabled` attribútumot is; azt, hogy mikor álljon vissza az elem, a hívó fél határozza meg.

## Használati példa

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Stílusosztályok leírása

- `.Load`：alapértelmezés szerint `24x24px` méretű gyűrű alakú betöltésjelző
- `.Load.Sm`：kompakt, `16x16px` méretű, soron belüli vagy gombméretű betöltésjelző
- `.Load.Big`：`36x36px` méretű, jól látható betöltésjelző
- A `.LoadBox` a betöltési animációt a tartalomterület közepén jeleníti meg; az alapértelmezett minimális magasság `120px`.
- A `.LoadBox.LoadFloat` a betöltési animációt a nézetablak közepén jeleníti meg; akkor alkalmas, amikor a felugró ablak kódja még letöltés alatt áll, és az oldalon még nincs kialakítva a felugró ablak tartálya. Nem akadályozza meg a kattintásokat.
