# Üheklõpsuline kopeerimisnupu komponent (edustaatuse näitamisega ja automaatse lähtestamisega)

Ristplatvormiline kopeerimiskontroll, mis töötab nii veebis kui ka Lynx'is samade funktsionaalsete primitiivide abil.

## Kasutusnäide

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parameetrite kirjeldus

- `dom`: kinnituse sihtmärgi sõlm
- `textGet`: funktsioon `() => string`, mis klõpsamisel kopeerimiseks mõeldud teksti loeb
- Tagastusväärtus: `unmount()` puhastusfunktsioon, mis hävitab sündmused ja keele tellimused
