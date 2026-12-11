# Lebegő címkés folyadéküveg-bemeneti mező

Tisztán CSS-alapú lebegő címkés bemeneti mező: beírás hiányában a címke középen, helyettesítő szövegként jelenik meg, fókuszáláskor vagy meglévő tartalom esetén pedig sima skálázással felfelé mozog, és a felső címke pozíciójába kerül. Emellett egy könnyűsúlyú csatolási függvényt is exportál, amely nyelvváltáskor az eredeti helyen frissíti a címkét és a helyettesítő szöveget anélkül, hogy elveszne a beírt tartalom vagy a fókusz.

## Használati példa

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

Statikus HTML-oldalakon is közvetlenül megírható az alábbi struktúra a tisztán CSS-stílusok újrafelhasználásához:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Interfész és paraméterek

- `Input(dom, val = '', type = 'text', cls = '')`: `<label class="Input">` elemet csatol a `dom`-ra, és `[ipt, set, unmount]`-et ad vissza.
- `ipt`: natív `<input>` elem, amelynek a `.value` tulajdonsága közvetlenül olvasható és írható, illetve beállítható rajta a `.disabled = true`.
- `set(label, hint?)`: az eredeti helyen frissíti a lebegő címke szövegét; `hint` átadása esetén egyidejűleg a fókuszáláskor megjelenő másodlagos segédletet is frissíti (ha nincs megadva vagy üres értékű, automatikusan `' '` értéket tart, hogy működjön a CSS-alapú állapotváltás).
- `unmount()`: eltávolítja a csomópontot, majd megtisztítja az erőforrásokat.

## Stílusosztályok és állapotmeghatározások

- `.Input`: alapértelmezett `52px` magasságú, folyadéküveg-effektű lebegő bemeneti mező; támogatja a RTL-logikai pozicionálást és a fókuszáláskor megjelenő halóhatást.
- `.Input.Sm`: kompakt, `42px` magasságú és `10px` kerekítésű változat, alkalmas eszköztárakhoz és űrlapok egymás melletti soraiba.
- `.Input.Mono`: a beírt tartalom `--font-mono` monospaces betűtípusra vált, míg a címke a szokásos, sans-serif betűtípust használja továbbra is.
- `.Input.Err`: hitelesítési hibajelzési állapot; a keret, a fókuszhaló, a kurzor és a lebegő címke együttesen figyelmeztető vörös színre vált.
- `input:disabled`: automatikusan letiltott állapotot jelenít meg – áttetsző szürke háttérrel és letiltott kurzorral.
