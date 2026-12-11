# Animació de càrrega amb CSS pur

Component lleuger d'animació de càrrega circular basat en estils purs i dissenyat amb fitxes de disseny `Lg`. Per defecte, utilitza una escala de grisos neutra i continguda (sobreescriptible mitjançant `--c-load`), s'adapta automàticament a la configuració d'animació reduïda i no exporta cap JS en temps d'execució.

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
- `.LoadBox`: contenidor de marcador de posició centrat (alçada mínima per defecte de `120px`), utilitzat sovint com a marcador de posició abans de muntar contingut asíncron
