# Laskentatunnisteiden ja tilapillereiden tyylit

Puhtaasti tyylitelty, puoliläpinä lasinen mikrokapselimuotoinen merkki (`.Badge`), jossa yhdistyvät sävyinen vaalea pohja, ohut kanta ja yläreunan hienova korostus. Oletuksena on `11px`:n tasavälinen numerotyypitys. Sisäänrakennettuna on viisi semanttista muunnelmaa: neutraali, pääväri, onnistumis-, varoitus- ja virhe.

## Integraation keskeiset kohdat

Kun tyylit on tuottu, riittää lisätä `Badge` lukumääräsolmuun. Päivittäessäsi lukumäärää muuta tekstiä suoraan ja vaihtaessasi tilaa korvaa `Ok`-, `Err`-luokat – alustusta tai tilausta ei tarvita. Kun tilaa ilmaistaan värillä, säilytä myös tekstiselostus.

## Käyttöesimerkki

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Tyylikoodien selitykset

- `.Badge`: peruslasinen laskurikapselimerkki (`20px` korkea, `11px` kirjainkoko), jossa `tabular-nums`-tasaväliset numerot aktivoitu
- `.Badge.Main`: päävärisävyinen vaalea pohja ja ohut kanta
- `.Badge.Ok`: vihreäsävyinen vaalea pohja ja ohut kanta
- `.Badge.Warn`: amberinsävyinen vaalea pohja ja ohut kanta
- `.Badge.Err`: punaisävyinen vaalea pohja ja ohut kanta
