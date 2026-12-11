# Laskentatunnisteiden ja tilapillereiden tyylit

Puhtaasti tyylikelpoinen, minimalistinen pilleritunniste (`.Badge`), jossa oletuksena tasalevyinen numerotyypografia ja sisäänrakennetut tavanomaiset, pääväriset, onnistumis- sekä varoitusvariantit.

## Käyttöesimerkki

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Tyylikoodien selitykset

- `.Badge`: Perusharmaa, pyöristettyreunainen laskentapilleri, jossa käytössä `tabular-nums`-tasalevyiset numerot
- `.Badge.Main`: Päävärisin sininen, kevyesti läpikuultava tilatunniste
- `.Badge.Ok`: Vihreä, kevyesti läpikuultava myönteinen tunniste
- `.Badge.Err`: Punainen, kevyesti läpikuultava varoitustunniste
