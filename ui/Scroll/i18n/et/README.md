# Kerge virtuaalse ülekattuvusega kerimisriba konteiner

Peida algne kerimisriba ning joonista nii horisontaal- kui ka vertikaalteljel hõljuvad lohistatavad liugurid.

## Kasutusnäide

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameetrid ja tagastusväärtused

- `dom`: väline kõrguse või laiusega kindlaksmääratud emasõlm
- `axis`: kerimissuund, `'v'` (vertikaalne) või `'h'` (horisontaalne)
- `cls`: lisatav stiiliklassi nimi
- Tagastab `[inner, sync, unmount]`：sisukonteiner, mõõtmete ümberarvutusfunktsioon ja hävitamisfunktsioon
