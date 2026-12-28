# Čista CSS animacija nalaganja

Za prikaz krožne animacije nalaganja je zadostno samostojno uvoziti `Load`. Če je stran že uvozila `Lg`, bo prevzela njegovo barvno shemo in stekleno ozadje; barvo kroga je mogoče nastaviti tudi s `--c-load`. Komponenta se samodejno prilagodi sistemskim nastavitvam za zmanjšanje dinamičnih učinkov in ne potrebuje JS-ja za izvoz.

## Ključne točke vključitve

Vstavite vozlišče `Load` v območje, kjer se čaka, ob začetku zahtevka nastavite `aria-busy` na vsebniku in po koncu odstranite kazalnik ter obnovite to stanje. Znotraj gumba uporabite `Load Sm` in hkrati nastavite izvorni `disabled`; klicatelj nadzoruje, kdaj ga obnovi.

## Primer uporabe

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Opis slogovnih razredov

- `.Load`: privzeti krožni indikator nalaganja velikosti `24x24px`
- `.Load.Sm`: kompakten indikator velikosti `16x16px` za notranjo postavitev ali gumbe
- `.Load.Big`: opazen indikator nalaganja velikosti `36x36px`
- `.LoadBox` prikazuje animacijo nalaganja v sredini vsebinskega območja, privzeta minimalna višina je `120px`.
- `.LoadBox.LoadFloat` prikazuje animacijo nalaganja v sredini vidnega območja in je primerna za obdobje, ko koda pojavnice še ni prenesena in na strani še ni vsebnika za pojavnico. Ne blokira klikov.
