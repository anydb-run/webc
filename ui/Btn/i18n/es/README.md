# Sistema unificado de botones de vidrio líquido

Basado en los tokens de diseño `Lg`, ofrece botones estándar, botones de acción principal, botones de advertencia, botones de herramienta circulares y botones de icono en línea con especificaciones unificadas.

## Ejemplos de uso

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Descripción de las clases de estilo

- `.Btn`: Botón cápsula de vidrio estándar, compatible con los modificadores `.Main` (azul principal), `.Err` (rojo de advertencia) y `.Pill` (píldora de vidrio líquido redondeada)
- `.BtnC`: Botón de herramienta flotante circular de `44x44px`, compatible con `.Sm` (botón circular compacto de `28x28px`), con marcador de posición integrado para iconos `.Ico`
- `.BtnIco`: Botón de icono en línea de `32x32px` (prevención automática de compresión)
