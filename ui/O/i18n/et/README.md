# Sinise ringi jaotuse alapealkiri

Kerge jaotise pealkiri sinise tühja ringi märgisega `#0071e3`, mis toetab lisakomponentide pesade kinnitamist paremale poolele.

## Kasutusnäide

```js
const [setTitle, unmount] = O(section_el, 'Komponendi dokumentatsioon')
```

## Parameetrid ja tagastusväärtused

- `dom`: kinnitamiseks kasutatav perenoodus
- `title`: pealkirja tekst
- `rightRender(extra)`: valikuline parempoolse pesa renderdusfunktsioon, mis võib tagastada puhastusfunktsiooni
- Tagastab `[setTitle, unmount]`: pealkirja uuendamise funktsioon ja desinstallimise puhastusfunktsioon
