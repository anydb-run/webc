# Estilos de insignias de recuento y píldoras de estado

Insignia de píldora minimalista de solo estilo (`.Badge`), con numeración monoespaciada por defecto y variantes semánticas integradas: estándar, principal, éxito y advertencia.

## Ejemplos de uso

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descripción de las clases de estilo

- `.Badge`: píldora de recuento básica, gris y de esquinas redondeadas, con numeración monoespaciada `tabular-nums` activada
- `.Badge.Main`: etiqueta de estado semitransparente en azul principal
- `.Badge.Ok`: etiqueta positiva semitransparente en verde
- `.Badge.Err`: etiqueta de advertencia semitransparente en rojo
