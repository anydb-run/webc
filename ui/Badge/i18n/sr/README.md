# Stilovi brojačkih bedževa i statusnih pilula

Čisti CSS minimalni bedž u obliku pilule (`.Badge`), podrazumevana tipografija sa tabularnim ciframa, ugrađene semantičke varijante za standardnu, primarnu, uspešnu i upozoravajuću boju.

## Primeri korišćenja

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Objašnjenje stilskih klase

- ``.Badge``: osnovi sivi zaobljeni brojački bedž, uključena `tabular-nums` tipografija sa fiksnom širinom cifara
- ``.Badge.Main``: primarni plavi poluproziran statusni bedž
- ``.Badge.Ok``: zeleni poluproziran bedž za uspeh
- ``.Badge.Err``: crveni poluproziran bedž za upozorenje
