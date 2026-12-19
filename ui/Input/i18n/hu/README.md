# Lebegő címkés folyadéküveg-bemeneti mező

Tisztán CSS-alapú lebegő címkés bemeneti mező: beírás hiányában a címke középen, helyettesítő szövegként jelenik meg, fókuszáláskor vagy meglévő tartalom esetén pedig sima skálázással felfelé mozog, és a felső címke pozíciójába kerül. Emellett egy könnyűsúlyú csatolási függvényt is exportál, amely nyelvváltáskor az eredeti helyen frissíti a címkét és a helyettesítő szöveget anélkül, hogy elveszne a beírt tartalom vagy a fókusz.

## Beépítési tudnivalók

A csatoláshoz csak a konténer szükséges. Alapértelmezés szerint üres szövegmező jön létre. Az `init(label, hint?)` egyszerre állítja be a lebegő címkét és a fókusztippeket; a beviteli értéket, a kötelező kitöltést és a letiltott állapotot közvetlenül a natív beviteli mezőn keresztül kezelheti. Az űrlap eltávolítása előtt hívja meg az `unmount()` függvényt.

Jelszóhoz használható az [InputPassword](https://webc.site/zh/ui/InputPassword), ellenőrzőkódhoz pedig az [InputCode](https://webc.site/zh/ui/InputCode). Mind a jelszómező, mind a meglévő fiókhoz kötött ellenőrzőkódot tartalmazó mező `[input, init, unmount]` értéket ad vissza.

## Használati példa

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Statikus HTML-oldalakon is közvetlenül megírható az alábbi struktúra a tisztán CSS-stílusok újrafelhasználásához:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Interfész és paraméterek

- `Input(dom, val = '', type = 'text', cls = '')`: `<label class="Input">` elemet csatol a `dom` elemhez, és `[ipt, init, unmount]` értéket ad vissza.
- `ipt`: natív `<input>` elem, amelynek a `.value` tulajdonsága közvetlenül olvasható és írható, illetve beállítható rajta a `.disabled = true`.
- `init(label, hint?)` helyben frissíti a szöveget, miközben megőrzi a beviteli tartalmat és a fókuszt. Ha a tipp elmarad, törli a korábbi tippet, de megtartja a CSS-es állapotváltáshoz szükséges üres helyet.
- `unmount()`: eltávolítja a csomópontot, majd megtisztítja az erőforrásokat.

## Stílusosztályok és állapotmeghatározások

- `.Input`: alapértelmezett `52px` magasságú, folyadéküveg-effektű lebegő bemeneti mező; támogatja a RTL-logikai pozicionálást és a fókuszáláskor megjelenő halóhatást.
- `.Input.Sm`: kompakt, `42px` magasságú és `10px` kerekítésű változat, alkalmas eszköztárakhoz és űrlapok egymás melletti soraiba.
- `.Input.Mono`: a beírt tartalom `--font-mono` monospaces betűtípusra vált, míg a címke a szokásos, sans-serif betűtípust használja továbbra is.
- `.Input.Err`: hitelesítési hibajelzési állapot; a keret, a fókuszhaló, a kurzor és a lebegő címke együttesen figyelmeztető vörös színre vált.
- `input:disabled`: automatikusan letiltott állapotot jelenít meg – áttetsző szürke háttérrel és letiltott kurzorral.

## Kombinált beviteli mezők

- `.InputStack` függőlegesen rendezi el az űrlapelemeket, így a hibaüzenet közvetlenül az adott beviteli mező alatt jelenik meg. A távolság `--input-gap` segítségével módosítható.
- `.InputRow` egymás mellett jeleníti meg a beviteli mezőt az országkód-választóval, az ellenőrzőkód gombbal és más elemekkel; a beviteli mező a fennmaradó szélességet foglalja el.
- Az `Input/action.js` fájlból alapértelmezésesen importálható az `inputAction`, amely a [Btn](https://webc.site/zh/ui/Btn) elemmel együtt használható. Az `inputAction(dom, icon, value?, type?, cls?)` függvény `{ input, init, row, button, unmount }` értéket ad vissza. Adja meg a gomb ikonjának osztálynevét, majd állítsa be a gomb akadálymentes nevét és kattintási műveletét. A jelszó megjelenítésének kapcsolója és a dátumválasztó is ezt a struktúrát használja.
- Ha a kombinált sorhoz `.InputGroup` is társul, a hibaüzenet az egész sor alatt jelenik meg. Az országkód, az ellenőrzőkód gombja és a jelszó megjelenítésének kapcsolója a helyén marad.

## Hibaüzenetek

A beírás közben eltávolítjuk a korábbi hibaüzenetet. A már megadott tartalmat az elem elvesztett fókusza esetén formátum szerint ellenőrizzük; az üres, kötelező mezőkről pedig beküldéskor vagy a `reportValidity()` függvény meghívásakor adunk tájékoztatást. Ha több mezőben is hiba van, a fókusz visszatér az első hibás mezőhöz. A hibaüzenet az `aria-errormessage` segítségével kapcsolódik a beviteli mezőhöz, miközben a meglévő `aria-describedby` értéke érintetlen marad.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'A felhasználónév nem tartalmazhat @ karaktert' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Felhasználónév')
inputRequired(name)
```

- `inputRequired(input)` kötelezővé teszi a mezőt. Egyedi formázás nélküli szövegmezőknél az üres bevitelt is elutasítja. A jelszavak esetében megőrzi a felhasználó által beírt szóközöket.
- `inputValidity(input, message, show?)` azonnal frissíti a natív érvényességi ellenőrzést, és visszaadja a jelenleg megjelenített hibaüzenetet. Beírás közben `false` értékkel halasztható a megjelenítés; `true` értékkel pedig azonnal megjeleníthető, például hibás fájl kiválasztásakor. Nyelv váltásakor hagyja el a harmadik paramétert, hogy a megjelenítési állapot megmaradjon. Az üres karakterlánc törli az egyéni hibát, miközben a natív kötelező kitöltési és formátumellenőrzés továbbra is érvényes marad.
- `Input` automatikusan hozzárendeli a hibaüzenetet. Önálló natív elemek esetén a csatolás után meghívható a `const unbind = inputFeedback(input)` függvény, például profilkép-fájl kiválasztásakor. Az eltávolítás előtt hívja meg az `unbind()` függvényt.
- Több mező együttes eredménye esetén az `errorBox('EditError')` függvénnyel létrehozható egy űrlapszintű hibaüzenet-elem. Az űrlap hibás esetekben írja bele a szöveget, amelyet újabb bevitel vagy újabb kísérlet esetén töröl. A hálózati hiba és a mentési hiba nem módosítja a mezők natív érvényességi állapotát.
