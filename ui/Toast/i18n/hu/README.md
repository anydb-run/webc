# A halmozható, könnyű értesítősáv (normál és hibás állapotot egyaránt támogat)

A képernyő jobb felső sarkában egymásra halmozva jelenít meg értesítősávokat, amelyek kézzel bezárhatók vagy automatikusan eltűnnek.

## Integrációs tudnivalók

Egyetlen szöveghez használja a `toast(msg)` vagy a `toastErr(msg)` függvényt. Beágyazott műveletekhez használja a `toastRender(render)` függvényt; a `render(body, close)` visszaadhat egy tisztítófüggvényt. Tartós értesítésnél állítsa az időtúllépést 0-ra, mentse el a visszaadott bezárófüggvényt, és hívja meg a feladat végén.

## A használat példája

```js
toast('A módosítások mentése megtörtént', 3)
toastRender((body, close) => {
  body.textContent = 'Egyéni tartalom'
  close()
})
toastErr('A hálózati kérés sikertelen')
```

## Paraméterek és exportálás

- `toast(msg, timeout_s = 5, dom = null)`: Tiszta szöveges értesítősávot jelenít meg, és a `close()` bezáró függvényt adja vissza; `timeout_s = 0` esetén nem zár be automatikusan.
- `toastRender(render, timeout_s = 5, dom = null)`: A `render(body, close)` egyéni tartalom megjelenítését szolgálja, és takarítási függvényt ad vissza.
- `toastErr(msg, timeout_s = 5, dom = null)`: A közös alapszintű megvalósítást használja, és piros hibastílusú szöveges értesítősávot jelenít meg.
- A default export megegyezik a `toast` értékével
