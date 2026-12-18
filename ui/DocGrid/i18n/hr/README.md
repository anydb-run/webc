# Okvir za responsivnu dokumentaciju i poravnanje rasporeda stranice

Čisto stilizirani responsivni sustav mreže koji ponovno koristi postavke rasporeda `Lg` kako bi pružio okvir za poravnanje maksimalne širine `.PageW`, trokolonski raspored dokumentacije (`.DocGrid`) i dvokolonski prikaz (`.Col2`).

## Primjeri uporabe

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Objašnjenje stilskih klasa

- `.PageW`：ponovno koristi `--w-max` (zadano `1360px`) i `--pad-x`, te ostaje piksel-piksel poravnata s `.Nav` lijevo i desno (bočna traka i drugi sadržaj više ne zahtijevaju kompenzaciju negativnim marginama)
- `.DocGrid`: tri stupca u potpunosti popunjavaju `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`), a na uskim zaslonima desni `.Toc` automatski se sklapa u jedan stupac
- `.DocGrid.NoSide`: dvostupčani raspored bez lijeve navigacije
- `.DocGrid.NoToc`: kada desni sadržaj nije prisutan, oslobađa desni stupac i omogućuje glavnom području teksta da iskoristi preostalu širinu (podržano u kombinaciji s `.WideSide` i `.NoSide`)
- `.DocGrid.WideSide`: proširuje lijevi stupac (`--w-side-wide`, prikladno za kartice vremenske linije), a ispod `860px` sklapa se u jedan stupac
- `.Col2`: kontejner s dva stupca jednake širine (koristi se s podstupcima `.Col`); ispod `900px` raspored se skuplja u jedan stupčak
