# Estils de les insígnies de recompte i les pastilles d'estat

Insígnia en forma de pastilla minimalista i d'estil pur (`.Badge`), amb composició numèrica monoespaçada per defecte i variants semàntiques integrades: normal, principal, d'èxit i d'advertència.

## Exemples d'ús

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descripció de les classes d'estil

- `.Badge`: pastilla de recompte bàsica, grisa i de cantons arrodonits, amb números monoespaçats mitjançant `tabular-nums`
- `.Badge.Main`: etiqueta d'estat lleugerament transparent de color blau principal
- `.Badge.Ok`: etiqueta positiva lleugerament transparent de color verd
- `.Badge.Err`: etiqueta d'advertència lleugerament transparent de color vermell
