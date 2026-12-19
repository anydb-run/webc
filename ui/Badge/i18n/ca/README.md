# Estils de les insígnies de recompte i les pastilles d'estat

Insignia de pastilla de vidre en miniatura purament estilizada (`.Badge`), que comparteix amb `.BtnC`/`.BtnP` l'acabat de vidre (`--bg-ctl`), el contorn finíssim i l'ombra suau; per defecte, composició tipogràfica de xifres monoespaçades, amb variants semàntiques integrades d'estàndard, principal, èxit i avís.

## Punts clau d'integració

Un cop importats els estils, afegiu `Badge` al node de recompte. Per actualitzar el nombre, modifiqueu directament el text; per canviar l'estat, substituïu classes com `Ok`, `Err`, etc., sense necessitat d'inicialització ni subscripció. Quan feu servir el color per expressar l'estat, conserveu també la descripció textual.

## Exemples d'ús

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descripció de les classes d'estil

- `.Badge`：pastilla bàsica de vidre per a recomptes (`20px` d'alçada), amb `tabular-nums` activat per a xifres monoespaçades
- `.Badge.Main`：etiqueta de text amb contorn del color principal
- `.Badge.Ok`：etiqueta de text amb contorn verd
- `.Badge.Err`：etiqueta de text amb contorn vermell
