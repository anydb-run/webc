# Läbipaistev hõljuv ülaserva kinnituv navigeerimisriba

Läbipaistev raamita kahepoolsete pesadega navigeerimisriba, mis toetab keritava konteineri allakerimisel automaatset peitumist ja üleskerimisel esiletulekut.

## Kasutusnäide

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parameetrid ja tagastusväärtused

- `dom`: host-sõlm, millele kinnitada
- `scroll_view`: valikuline kerimise jälgimise konteiner; selle edastamisel lubatakse allakerimisel peitumine ja üleskerimisel kuvamine
- Tagastab `[left, right, unmount]`: vasaku ja parema pesa konteinerid ning eemaldamise puhastusfunktsioon
