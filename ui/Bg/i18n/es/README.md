# Fondo de lienzo de seda suave y brillante

Proporciona un fondo de seda suave y brillante en gris claro unificado para todo el sitio, junto con un restablecimiento básico del diseño, que se puede reutilizar en contenedores de lienzo independientes mediante `.Bg`.

## Puntos clave de integración

En el punto de entrada de la aplicación, importe `import './ui/Bg/_.js'` una vez para aplicar las reglas de fondo y tipografía de página completa. Use la clase `Bg` para contenedores locales. No hay callbacks de montaje ni manejadores de desmontaje.

## Ejemplo de uso

```js
const canvas = $div('Bg')
```

## Descripción del estilo

- En `@layer base`, configura de forma unificada para `html, :host` la fuente variable sans serif global `t`, el desplazamiento suave y el ajuste tipográfico, evitando sobrescribir la prioridad local de los componentes
- Establece automáticamente para `html, body` el fondo fijo del viewport `svg/bg.svg` y el color de tinta principal `var(--c-ink, #111)`
- Configura de forma unificada la fuente monoespaciada `c` para `code, kbd, samp, pre` y la clase utilitaria `.Mono` (incluidos `.Mono > input` / `.Mono > textarea`), y activa `font-family: inherit` en los controles de formulario
- La clase de estilo `.Bg` se puede aplicar directamente para rellenar el fondo de bloques locales.
