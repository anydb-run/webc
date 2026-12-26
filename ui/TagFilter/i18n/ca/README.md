# Selector desplegable per filtrar targetes per etiqueta

Hydrata el desplegable `.TagFilter` generat directament pel servidor (estructura DOM de `ui/Select`) perquè sigui un `Select` interactiu; després de seleccionar una etiqueta, amaga les `.TlCard` que no coincideixin dins l'scope i les `.TlYear` sense targetes visibles.

## Punts clau d'integració

Passa a `tagFilter(scope)` el node arrel que conté alhora la barra de filtratge i les targetes de la línia de temps. El filtratge només afecta aquest contenidor. Vincula la barra principal i el calaix un cop cadascun i, en destruir-los, crida les seves funcions de neteja respectives. El segon paràmetre opcional especifica el valor de l'etiqueta seleccionada inicialment; si s'omet, se seleccionen totes.

## Exemple d'ús

```js
// L'scope generat directament per la pàgina o obtingut per clonació conté .TagFilter i .TlCard[data-tag]
const un = tagFilter(scope)
```

## Convencions

- Els nodes d'opcions són `.Opt[data-val]`; un `data-val` buit indica «totes»; `.OptTxt` conté el nom de l'etiqueta i, opcionalment, `.OptMeta` conté el nombre d'entrades
- Les targetes `.TlCard[data-tag]` contenen slugs d'etiquetes separats per espais
- Retorna una funció de desmuntatge; es pot tornar a invocar sobre el contingut de calaixos clonats, i cadascun mantindrà un filtratge independent
