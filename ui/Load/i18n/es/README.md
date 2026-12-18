# Animación de carga en CSS puro

Componente de animación de carga circular, ligero y de estilo puro, implementado con los tokens de diseño `Lg`; por defecto emplea una escala de grises neutra y contenida (sobrescribible mediante `--c-load`), se adapta automáticamente a la configuración de animaciones reducidas y no exporta ningún tiempo de ejecución de JS.

## Ejemplos de uso

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Descripción de las clases de estilo

- `.Load`: indicador de carga circular predeterminado de `24x24px`
- `.Load.Sm`: indicador compacto de `16x16px` para uso en línea o en botones
- `.Load.Big`: indicador de carga llamativo de `36x36px`
- `.LoadBox`: contenedor de marcador de posición centrado (altura mínima predeterminada de `120px`), que suele usarse como marcador de posición antes de montar contenido asíncrono
