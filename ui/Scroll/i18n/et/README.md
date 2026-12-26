# Kerge virtuaalse ülekattuvusega kerimisriba konteiner

Peida algne kerimisriba ning joonista nii horisontaal- kui ka vertikaalteljel hõljuvad lohistatavad liugurid.

## Ühenduse põhipunktid

Varustage peremeeselement esmalt keritava kõrguse või laiusega ning kinnitage seejärel alamsisu tagastatud `inner`-ile. Pärast sisu asünkroonset lisamist või eemaldamist ning varjatud olekust nähtavaks muutumist kutsuge välja `sync()`, et värskendada kerimisriba. Eemaldamisel puhastage esmalt alamsisu ja seejärel kutsuge välja `unmount()`.

## Kasutusnäide

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameetrid ja tagastusväärtused

- `dom`: väline kõrguse või laiusega kindlaksmääratud emasõlm
- `axis`: kerimissuund, `'v'` (vertikaalne) või `'h'` (horisontaalne)
- `cls` on lisatav stiiliklass. Vertikaalsete loendite puhul, mille kõrgus ei ole fikseeritud, näiteks rippmenüüde puhul, saab kasutada `Scroll(container, 'v', 'Fit')` ning seada kerimiskomponendi juursõlmele `.Scroll.V.Fit` parameetri `max-height`. Kui sisu on vähe, koondub kõrgus koos sisuga; üle piiri minnes jäetakse kerimisribale automaatselt ruumi.
- Tagastab `[inner, sync, unmount]`：sisukonteiner, mõõtmete ümberarvutusfunktsioon ja hävitamisfunktsioon
- Kui on vaja jälgida kerimist, positsioneerimist või lähtestamist, kasutage nimetatud väljundit `scrollView(inner)`, et saada tegelikku kerimissõlme.
