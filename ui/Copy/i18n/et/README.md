# Ühe klõpsuga kopeeritava ikooninupu komponent (mullivihje ja automaatse lähtestamisega)

Hiirega üle viimisel kuvatakse „Kopeeri". Lõikelaudale kirjutamise järel kuvatakse „Kopeeritud", brauseri keeldumisel „Kopeerimine ebaõnnestus". Teade lähtestub automaatselt kahe sekundi pärast.

## Liitmise põhipunktid

Edasta `Copy(dom, textGet)`-ile teksti hankiva funktsiooni. Näiteks sisestusvälja sisu kopeerimiseks kasuta `Copy(dom, () => input.value)`, et väärtus loetakse alles klõpsamisel. Teksti muutumisel pole uuesti kinnitamist vaja. Lehelt lahkumisel kutsu tagastatud lahkumise funktsiooni.

## Kasutusnäide

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameetrite kirjeldus

- `dom`: kinnituse sihtmärgi sõlm
- `textGet()`: funktsioon, mis iga klõpsu korral loeb kopeeritava teksti, peab tagastama stringi
- Tagastusväärtus: `unmount()` puhastusfunktsioon, mis hävitab sündmused, taimerid ja keele tellimused.
