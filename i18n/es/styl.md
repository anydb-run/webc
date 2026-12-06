# Especificaciones de estilo y diseño sin costuras

Basado en los tokens de diseño de [Lg](../../ui/Lg/), el lienzo sin costuras de [Bg](../../ui/Bg/) y el sistema de botones de [Btn](../../ui/Btn/), mantenga estilos simples y reutilizables, sin escribir a mano gradientes y tamaños repetidamente.

## 1. Reutilizar componentes de estilo básicos y tokens de variables

- Para los colores, degradados, esquinas redondeadas y sombras, priorice el uso de las variables CSS definidas en `:root` con `Lg` (incluyendo valores predeterminados de respaldo para garantizar la vista previa independiente de cada componente):
  - Texto y líneas finas: `var(--c-ink, #111)`、`var(--c-title, #222)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-muted, #777)`、`var(--c-line, #00000014)`
  - Énfasis y retroalimentación: `var(--c-main, #0071e3)`、`var(--c-ok, #0a7c50)`、`var(--c-err, #dc2626)`
  - Superficie de cristal: `var(--bg-glass)`, `var(--bg-card)`, `var(--bg-pop)`, `var(--bg-code)`, `var(--sh-in)`, `var(--sh-card)`, `var(--sh-pop)`
- El estilo de los botones debe unificarse en JS mediante `import '../Btn/_.js'` y reutilizar los nombres de clase; se prohíbe sobrescribir el tamaño y el fondo de los botones en componentes de negocio o en `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: botones normal, de color principal y de advertencia
  - `.BtnC`: botón flotante circular de herramientas de `44x44px` (compartido por `Back`, `I18nBtn` y `SearchBtn`)
  - `.BtnIco`: botón con icono en línea de `32x32px` (aplica automáticamente `flex-shrink: 0` para evitar que se comprima y se salte a la línea siguiente)
- El fondo de depuración de páginas o componentes individuales debe unificarse mediante JS, importando `../Bg/_.js` para reutilizar un lienzo de seda suave y sin costuras; no se permiten copiar y pegar fondos degradados.

## 2. Ámbito y prevención de conflictos de nombres de clase

- Todo el estilo debe escribirse bajo el nombre de clase raíz del propio componente (por ejemplo, `.Card`, `.Tab` o `.Box`).
- Queda estrictamente prohibido que los nombres de clase de los subelementos internos de un componente coincidan con los nombres de clase raíz de otros componentes, para evitar interferencias de estilo al montar componentes combinados:
  - El contenedor del contenido emergente de `Box` utiliza `.BoxCard`, para no repetir el nombre de `.Card` del componente `Card`
  - La barra de pestañas `Tab` utiliza `.TabNav`, para no repetir el nombre de `.Nav` del componente `Nav` (evitando así heredar `pointer-events: none`)
  - Los elementos de ejemplo de `Scroll` utilizan `.Item`, para no repetir el nombre de `.Card`
- Se prohíbe realizar `@import` entre componentes en `_.styl` o `demo/_.styl`; los estilos dependientes se incluyen automáticamente mediante `import '../Other/_.js'` en JS.

## 3. Detalles del diseño de cristal líquido sin costuras

- Eliminar la anidación de grandes contenedores blancos: el contenido se dispone directamente sobre el lienzo fluido `Bg`, evitando paneles grandes con fondo blanco y barras superiores blancas que ocupan todo el ancho.
- El menú desplegable utiliza la capa flotante de cristal esmerilado personalizada `.Menu` de [Select](../../ui/Select/), evitando que el menú nativo `<select>` del navegador, con su marco negro, aparezca directamente y rompa la estética.
- Detalles de la versión móvil y de alineación:
  - En el panel emergente de búsqueda, el contenedor de la lista `.CardLi` y el campo de entrada superior `.SearchHead` deben mantener una alineación perfecta en los bordes izquierdo y derecho.
  - En dispositivos móviles, el panel emergente de búsqueda debe alinearse hacia la parte superior para evitar el teclado virtual; el tamaño de fuente del campo de entrada no debe ser inferior a `16px` para prevenir el zoom automático de iOS.
  - En pantallas estrechas, la cuadrícula se contrae automáticamente a una sola columna, garantizando que `scrollWidth <= innerWidth` en la página.

## 4. Requisitos de escritura de Stylus y recursos

- Escribir con propiedades CSS estándar, sin incluir manualmente prefijos `-webkit-`; las dimensiones en píxeles deben ser, en la medida de lo posible, números enteros en `px`.
- En Stylus, utilizar únicamente sangría básica y variables; se prohíben las funciones personalizadas o los mixins complejos.
- Los iconos de los componentes se colocan en `ui/<Comp>/svg/` y se refieren en `_.styl` mediante rutas relativas como `./svg/xxx.svg`; `webc dl` y `webc pub` los escanearán automáticamente, los incrustarán o los extraerán para eliminar duplicados.
- La estructura principal y los estados de activación orientados a Lynx no deben depender de selectores específicos de la web como `:has()`, `::backdrop` o `::-webkit-scrollbar`.
