# Malpeza glasa-stila ŝvelanta bulo-nota komponanto

La pop-up-bulo povas esti lokita supre, sube, maldekstre aŭ dekstre de la aktiviga elemento. Ĝi montriĝas ĉe musa superflugo aŭ klavara fokuso; post musa klako, sufiĉas forloĝi la muson por kaŝi ĝin. Se necesas teni la bulon videbla aŭ interagi kun ĝia enhavo, alvoku `setOpen(true)`; post uzo, alvoku `setOpen(false)` por nuligi la fiksadon.

## Punktoj por integro

Necesas du renderrilatoj, kiuj respektive kreas la aktivigan zonon kaj la enhavon de la pop-up-bulo. Ambaŭ povas redoni purigilan funkcion. Por mana regado, alvoku `setOpen(true, cls)` por malfermi kaj aldoni statan stilon, `setOpen(false)` por fermi, kaj `unmount()` por liberigi ambaŭ zonojn.

## Ekzemplo de uzo

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametroj kaj revenvaloroj

- `dom`: la gastiganta nodo por montado
- `triggerRender(trig)`: montas la enhavon de la ekiga zono kaj povas revenigi purigan funkcion
- `popRender(tip)`: montas la enhavon de la notbulo kaj povas revenigi purigan funkcion
- `pos`：la elpopa direkto; subtenataj valoroj estas `'top'`, `'bottom'`, `'left'`, `'right'`, kun `'top'` kiel defaŭlto. Kiam oni uzas `'start'` aŭ `'end'`, la bulo aŭtomate ŝanĝas flankon laŭ la skribdirekto de la paĝo.
- `cls`: kroma klasnomo aldonata al la radika nodo
- Revenas `[setOpen, unmount]`: `setOpen(open, extra_cls)` por regata ŝalto kaj aldono de statklasoj (ekz. `'Done'`), dum `unmount()` por malmontado kaj purigo
