# Animación de carga en CSS puro

Compoñente lixeiro de animación de carga circular puramente estilístico, baseado nos tokens de deseño `Lg`. Emprega por defecto unha gama neutra e comedida de tons grises (sobrescribíbel mediante `--c-load`), adáptase automaticamente á configuración de movemento reducido e non ten ningunha exportación de tempo de execución JS.

## Exemplos de uso

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Descrición das clases de estilo

- `.Load`: indicador de carga circular de `24x24px` por defecto
- `.Load.Sm`: indicador compacto de `16x16px`, axeitado para uso en liña ou como tamaño de botón
- `.Load.Big`: indicador de carga chamativo de `36x36px`
- `.LoadBox`: contedor centrado de marcador de posición (altura mínima por defecto de `120px`), usado habitualmente para reservar espazo antes de montar contido asíncrono
