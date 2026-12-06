# Ühe klõpsuga kopeeritava ikooninupu komponent (mullivihje ja automaatse lähtestamisega)

Kompaktne ikooni kopeerimise juhtelement, mis näitab hõljutamisel või klõpsamisel olekut hõljuva mulli kaudu ja lähtestub kahe sekundi pärast automaatselt.

## Kasutusnäide

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameetrite kirjeldus

- `dom`: kinnituse sihtmärgi sõlm
- `textGet`: kopeeritav string või teksti lugemise funktsioon `() => string`
- Tagastusväärtus: `unmount()` puhastusfunktsioon, mis hävitab sündmused, taimerid ja keele tellimused.
