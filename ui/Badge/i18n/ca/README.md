# Estils de les insígnies de recompte i les pastilles d'estat

Insigne de píl·lora micro de vidre semitransparent, d'estil pur (`.Badge`), amb fons pastel, contorn fi i microresplendor a la part superior; per defecte, tipografia de xifres tabulars a `11px`, amb cinc variants semàntiques integrades: normal, primari, èxit, avís i error.

## Punts clau d'integració

Un cop importats els estils, afegiu `Badge` al node de recompte. Per actualitzar el nombre, modifiqueu directament el text; per canviar l'estat, substituïu classes com `Ok`, `Err`, etc., sense necessitat d'inicialització ni subscripció. Quan feu servir el color per expressar l'estat, conserveu també la descripció textual.

## Exemples d'ús

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descripció de les classes d'estil

- `.Badge`: píl·lora bàsica de comptador en vidre (alçada de `20px`, mida de lletra de `11px`), amb `tabular-nums` habilitat per a xifres tabulars
- `.Badge.Main`: etiqueta amb fons pastel i contorn en color primari
- `.Badge.Ok`: etiqueta amb fons pastel i contorn en verd
- `.Badge.Warn`: etiqueta amb fons pastel i contorn en ambre
- `.Badge.Err`: etiqueta amb fons pastel i contorn en vermell
