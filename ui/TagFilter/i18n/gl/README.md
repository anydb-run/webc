# Selector despregable para filtrar tarxetas por etiqueta

Hidrata o despregable `.TagFilter` xerado directamente polo servidor (a estrutura DOM de `ui/Select`) para convertelo nun `Select` interactivo; tras seleccionar unha etiqueta, oculta as `.TlCard` que non coincidan dentro do scope e as `.TlYear` sen tarxetas visibles.

## Exemplo de uso

```js
// O scope xerado directamente pola páxina ou obtido por clonación contén .TagFilter e .TlCard[data-tag]
const un = tagFilter(scope)
```

## Convencións

- Os nós de opción son `.Opt[data-val]`; un `data-val` baleiro indica «todos»; `.OptTxt` é o nome da etiqueta e o `.OptMeta` opcional indica o número de artigos
- As tarxetas `.TlCard[data-tag]` conteñen slugs de etiquetas separados por espazos
- Devolve unha función de desmontaxe; pódese volver chamar sobre o contido clonado do caixón, e cada instancia filtra de forma independente
