# Animació de càrrega amb CSS pur

Només cal incloure `Load` per mostrar l'animació de càrrega circular. Si la pàgina ja inclou `Lg`, s'adoptaran els seus colors i el fons de vidre; també es pot definir el color del cercle amb `--c-load`. El component s'adapta automàticament a la configuració del sistema per reduir els efectes dinàmics i s'exporta sense JS en temps d'execució.

## Punts clau d'integració

Col·loqueu el node `Load` a la zona que està esperant; quan comenci la petició, assigneu `aria-busy` al contenidor, i quan acabi, retireu l'indicador i restaureu l'estat anterior. Dins del botó, utilitzeu `Load Sm` i poseu també l'atribut natu `disabled`; qui el crida controla quan es restaura.

## Exemples d'ús

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Descripció de les classes d'estil

- `.Load`: indicador de càrrega circular per defecte de `24x24px`
- `.Load.Sm`: indicador compacte de `16x16px` per a ús en línia o en botons
- `.Load.Big`: indicador de càrrega visible de `36x36px`
- `.LoadBox` mostra l'animació de càrrega centrada dins de l'àrea de contingut, amb una alçada mínima predeterminada de `120px`.
- `.LoadBox.LoadFloat` mostra l'animació de càrrega al centre de la finestra; és adequada per a les fases en què el codi del finestral encara no s'ha descarregat i la pàgina encara no té un contenidor per al finestral. No bloqueja els clics.
