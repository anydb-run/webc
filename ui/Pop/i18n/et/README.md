# Kerge klaaslaadne hõljuvate mullide vihjekomponent

Paigutab käivitava elemendi ümber üles, alla, vasakule ja paremale suunatud hõljuvad vihjemullid, mis ilmuvad sujuvalt pealeviimise, fookuse või kontrollitava aktiveerimise korral.

## Kasutusnäide

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parameetrid ja tagastusväärtused

- `dom`: paigutuse emasõlm
- `triggerRender(trig)`: paigutab käivitusala sisu ja võib tagastada puhastusfunktsiooni
- `popRender(tip)`: paigutab mulli sisu ja võib tagastada puhastusfunktsiooni
- `pos`: mulli kuvamise suund; toetab väärtusi `'top'`, `'bottom'`, `'left'` ja `'right'`, vaikimisi `'top'`
- `cls`: juuresõlmele lisatav täiendav klassinimi
- tagastab `[setOpen, unmount]`: `setOpen(open, extra_cls)` võimaldab käsitsi lülitada ja lisada olekuklasse (nt `'Done'`), `unmount()` kasutatakse desinstallimiseks ja puhastamiseks
