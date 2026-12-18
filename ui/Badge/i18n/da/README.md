# Stilar til tællebadges og statuspiller

Ren stiliseret glasbaseret mikropiller-badge (`.Badge`), som deler glasoverflade (`--bg-ctl`), hårtynd kant og blød skygge med `.BtnC`/`.BtnP`. Standardindstillingen er ligebredt tal, og den har indbyggede semantiske varianter for standard, primærfarve, succes og advarsel.

## Brugseksempler

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Beskrivelse af stilklasser

- `.Badge`: Grundlæggende glasbaseret tællepill (`20px` høj), aktiverer `tabular-nums` ligebredt tal
- `.Badge.Main`: Tekstetikette med primærfarvet kontur
- `.Badge.Ok`: Tekstetikette med grøn kontur
- `.Badge.Err`: Tekstetikette med rød kontur
