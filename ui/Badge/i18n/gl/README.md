# Estilos para insignias de contaxe e píldoras de estado

Insignia píldora micro de vidro semitransparente, puramente estilística (`.Badge`), cun fondo de tons suaves, bordo fino e lixeiro brillo na parte superior; por defecto emprega composición de cifras tabulares de `11px` e inclúe cinco variantes semánticas: normal, cor principal, éxito, aviso e erro.

## Puntos clave de integración

Despois de importar os estilos, só hai que engadir `Badge` ao nodo de contaxe. Para actualizar a cantidade, modifica directamente o texto; para cambiar o estado, substitúe as clases como `Ok` ou `Err`, sen necesidade de inicialización nin subscrición. Cando uses cores para expresar o estado, mantén tamén a descrición en texto.

## Exemplos de uso

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descrición das clases de estilo

- `.Badge`: Píldora de contaxe de vidro base (`20px` de alto, `11px` de tamaño de letra), con cifras tabulares activando `tabular-nums`
- `.Badge.Main`: Etiqueta de cor principal cun fondo e bordo de tons suaves
- `.Badge.Ok`: Etiqueta verde cun fondo e bordo de tons suaves
- `.Badge.Warn`: Etiqueta ámbar cun fondo e bordo de tons suaves
- `.Badge.Err`: Etiqueta vermella cun fondo e bordo de tons suaves
