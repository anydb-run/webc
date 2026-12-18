# Selector desplegable per filtrar targetes per etiqueta

Hydrata el desplegable `.TagFilter` generat directament pel servidor (estructura DOM de `ui/Select`) perquè sigui un `Select` interactiu; després de seleccionar una etiqueta, amaga les `.TlCard` que no coincideixin dins l'scope i les `.TlYear` sense targetes visibles.

## Exemple d'ús

```js
// L'scope generat directament per la pàgina o obtingut per clonació conté .TagFilter i .TlCard[data-tag]
const un = tagFilter(scope)
```

## Convencions

- Els nodes d'opcions són `.Opt[data-val]`; un `data-val` buit indica «totes»; `.OptTxt` conté el nom de l'etiqueta i, opcionalment, `.OptMeta` conté el nombre d'entrades
- Les targetes `.TlCard[data-tag]` contenen slugs d'etiquetes separats per espais
- Retorna una funció de desmuntatge; es pot tornar a invocar sobre el contingut de calaixos clonats, i cadascun mantindrà un filtratge independent
