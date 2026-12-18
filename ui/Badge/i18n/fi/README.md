# Laskentatunnisteiden ja tilapillereiden tyylit

Pelkkää tyyliä edustava lasinen mikropillerimerkki (`.Badge`), joka jakaa lasipinnan (`--bg-ctl`), ohuen reunuksen ja pehmeän varjon komponenttien `.BtnC`/`.BtnP` kanssa. Oletuksena tasalevyinen numeroasettelu; sisältää sisäänrakennetut tavanomaisen, päävärin, onnistumisen ja varoituksen semanttiset variantit.

## Käyttöesimerkki

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Tyylikoodien selitykset

- `.Badge`: Peruslasinen laskuripilleri (korkeus `20px`), jossa tasalevyinen numeroasettelu (`tabular-nums`) on käytössä.
- `.Badge.Main`: Päävärinen, ääriviivallinen tekstimerkki.
- `.Badge.Ok`: Vihreä, ääriviivallinen tekstimerkki.
- `.Badge.Err`: Punainen, ääriviivallinen tekstimerkki.
