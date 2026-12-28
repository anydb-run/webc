# Sistema unificado de botones de vidrio líquido

Basado en los tokens de diseño `Lg`, ofrece botones estándar, botones de acción principal, botones de advertencia, botones de herramienta circulares y botones de icono en línea con especificaciones unificadas.

## Puntos clave de integración

Importe `./ui/Btn/_.js` en el punto de entrada del componente. Los eventos del botón son vinculados por el llamador. Al enviar la solicitud, establezca `button.disabled = true` y, al finalizar, restablezca según el estado del negocio. Mientras el temporizador del código de verificación siga en cuenta regresiva, el botón debe permanecer deshabilitado. Los botones con icono deben proporcionar una etiqueta legible.

## Ejemplos de uso

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Descripción de las clases de estilo

- `.Btn`: Botón cápsula de vidrio estándar, compatible con los modificadores `.Main` (azul principal), `.Err` (rojo de advertencia) y `.Pill` (píldora de vidrio líquido redondeada)
- `.Btn.Add` muestra un signo de más delante del texto, cuyo color varía junto con el del texto; permanece visible al pasar el cursor y al presionar. Puede combinarse con `.Main` y `.LgBtn`.
- `.Btn.Multiline`: el texto largo se ajusta automáticamente a nueva línea y el botón aumenta su altura según el contenido, lo cual resulta adecuado para operaciones en paralelo en pantallas estrechas.
- `.BtnC`: Botón de herramienta flotante circular de `44x44px`, compatible con `.Sm` (botón circular compacto de `28x28px`), con marcador de posición integrado para iconos `.Ico`
- `.BtnP`: botones de píldora con texto sobre la misma base de cápsula de vidrio que `.BtnC` (`44px` de alto, ancho adaptativo); `.A` indica el elemento actual (sombra interior)
- `.BtnIco`: Botón de icono en línea de `32x32px` (prevención automática de compresión)
