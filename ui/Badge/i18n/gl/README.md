# Estilos para insignias de contaxe e píldoras de estado

Só estilo: insignia de pastilla en miniatura de vidro (`.Badge`), que comparte con `.BtnC`/`.BtnP` a superficie de vidro (`--bg-ctl`), o bordo de filamento e a sombra suave; por defecto emprega tipografía numérica monoespazada e inclúe variantes semánticas estándar, principal, de éxito e de advertencia.

## Puntos clave de integración

Despois de importar os estilos, só hai que engadir `Badge` ao nodo de contaxe. Para actualizar a cantidade, modifica directamente o texto; para cambiar o estado, substitúe as clases como `Ok` ou `Err`, sen necesidade de inicialización nin subscrición. Cando uses cores para expresar o estado, mantén tamén a descrición en texto.

## Exemplos de uso

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descrición das clases de estilo

- `.Badge`: pastilla básica de vidro para contadores (`20px` de alto), activa `tabular-nums` para números monoespazados
- `.Badge.Main`: etiqueta de texto con contorno na cor principal
- `.Badge.Ok`: etiqueta de texto con contorno verde
- `.Badge.Err`: etiqueta de texto con contorno vermello
