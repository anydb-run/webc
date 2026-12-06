# Sistema unificado de botones de vidrio líquido

Basado en los tokens de diseño `Lg`, ofrece botones estándar, botones de acción principal, botones de advertencia, botones de herramienta circulares y botones de icono en línea con especificaciones unificadas.

## Ejemplos de uso

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Descripción de las clases de estilo

- `.Btn`: botón cápsula de vidrio estándar, admite los modificadores `.Main` (azul principal) y `.Err` (rojo de advertencia)
- `.BtnC`: botón de herramienta flotante circular de `44x44px`, con espacio para icono `.Ico` integrado
- `.BtnIco`: botón de icono en línea compacto de `32x32px` (anticompresión automática)
