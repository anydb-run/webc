# Estilos para insignias de contaxe e píldoras de estado

Insignia píldora minimalista de estilo puro (`.Badge`), con numeración monoespazada por defecto e variantes semánticas integradas: estándar, principal, éxito e advertencia.

## Exemplos de uso

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descrición das clases de estilo

- `.Badge`: píldora de contaxe básica, gris e de cantos arredondados, con numeración monoespazada mediante `tabular-nums`
- `.Badge.Main`: etiqueta de estado azul principal, translúcida
- `.Badge.Ok`: etiqueta positiva verde, translúcida
- `.Badge.Err`: etiqueta de advertencia vermella, translúcida
