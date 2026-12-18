# Čista CSS animacija nalaganja

Komponenta lahkega krožnega indikatorja nalaganja, zasnovana izključno s slogi na podlagi žetonov `Lg`. Privzeto uporablja zadržano nevtralno sivo barvno paleto (ki jo je mogoče preklopiti s `--c-load`), samodejno se prilagaja nastavitvam za zmanjšanje občutljivosti na gibanje in ne izvaja nobenega JS-ja v času izvajanja.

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
- `.LoadBox`: centriran vsebnik za rezervni prostor (privzeta minimalna višina `120px`), ki se pogosto uporablja kot nadomestilo pred prikazom asinhrono naložene vsebine
