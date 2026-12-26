# Sinise ringi jaotuse alapealkiri

Kerge jaotise pealkiri sinise tühja ringi märgisega `#0071e3`, mis toetab lisakomponentide pesade kinnitamist paremale poolele.

## Ühenduse põhipunktid

Piisab funktsiooni `O(dom, title)` edastamisest, et luua alajaotise pealkiri. Kui paremal poolel on vaja kuvada toimingunuppe, edasta `rightRender(extra)` ja tagasta sündmuse lahtiühendamise funktsioon, et pealkirja komponent saaks selle koristada. `setTitle(text)` säilitab pealkirja uuendamisel parempoolse sisu.

## Kasutusnäide

```js
const [setTitle, unmount] = O(section_el, 'Komponendi dokumentatsioon')
```

## Parameetrid ja tagastusväärtused

- `dom`: kinnitamiseks kasutatav perenoodus
- `title`: pealkirja tekst
- `rightRender(extra)`: valikuline parempoolse pesa renderdusfunktsioon, mis võib tagastada puhastusfunktsiooni
- Tagastab `[setTitle, unmount]`: pealkirja uuendamise funktsioon ja desinstallimise puhastusfunktsioon
