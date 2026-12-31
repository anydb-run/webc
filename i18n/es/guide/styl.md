# Especificaciones de estilo y diseño sin costuras

Basado en los tokens de diseño de [Lg](../../../ui/Lg/), el lienzo sin costuras de [Bg](../../../ui/Bg/) y el sistema de botones de [Btn](../../../ui/Btn/), mantenga estilos simples y reutilizables, sin escribir a mano gradientes y tamaños repetidamente.

## 1. Reutilizar componentes de estilo básicos y tokens de variables

- Para los parámetros de color, degradado y diseño que se reutilizan en múltiples lugares, priorice las variables principales definidas de forma concisa en `:root` mediante `Lg` (con valores predeterminados de respaldo para garantizar la vista previa independiente de un componente); los valores visuales locales usados solo por un componente se escriben directamente en el `_.styl` del componente:
  - Jerarquía de colores: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Énfasis y retroalimentación: `var(--c-main, #0071e3)`、`var(--c-ok, #0a7c50)`、`var(--c-err, #dc2626)`
  - Superficies y cabeceras: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Ritmo de diseño: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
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
- Los menús desplegables usan la capa flotante de efecto esmerilado personalizada `.SelMenu` de [Select](../../../ui/Select/), evitando que el menú nativo negro `<select>` del navegador se muestre directamente y rompa la coherencia visual.
- Detalles de la versión móvil y de alineación:
  - En el panel emergente de búsqueda, el contenedor de la lista `.CardLi` y el campo de entrada superior `.SearchHead` deben mantener una alineación perfecta en los bordes izquierdo y derecho.
  - En dispositivos móviles, el panel emergente de búsqueda debe alinearse hacia la parte superior para evitar el teclado virtual; el tamaño de fuente del campo de entrada no debe ser inferior a `16px` para prevenir el zoom automático de iOS.
  - En pantallas estrechas, la cuadrícula se contrae automáticamente a una sola columna, garantizando que `scrollWidth <= innerWidth` en la página.

## 4. Requisitos de escritura para Stylus, fuentes y recursos

- No se permite establecer `font-family` en componentes comunes ni en los archivos `.styl` de `demo/`; la fuente web variable de todo el sitio se inyecta de forma unificada mediante el campo `css:` de [site.nt](../../../site/site.nt) (por defecto, carga la fuente sans serif `t` y la monoespaciada `c` del paquete `18s`). [Bg](../../../ui/Bg/) configura a través de `@layer base` la fuente global, la herencia de fuente en controles de formulario y la clase de utilidad monoespaciada `.Mono` (para mostrar o introducir texto monoespaciado, aplique la clase `Mono` o utilice `<code>`/`<pre>`).
- Escriba propiedades CSS estándar; no añada prefijos `-webkit-` a mano. Las unidades de longitud en estilos deben ser siempre `px` (prohibidas `rem`, `em`, `pt`, `cm` y similares; se exceptúan el porcentaje `%` y las restricciones de viewport `dvh`/`vw`); las dimensiones en píxeles deben ser enteras siempre que sea posible. `bun i` instala automáticamente los ganchos git `pre-commit` y, al hacer commit, verifica los archivos `.styl`/`.css` modificados y alerta sobre unidades no permitidas.
- En Stylus, utilizar únicamente sangría básica y variables; se prohíben las funciones personalizadas o los mixins complejos.
- Las flechas plegables, las marcas de verificación y los íconos circulares de limpieza los proporciona `Lg`; se usan con `var(--ico-chevron)`, `var(--ico-check)` y `var(--ico-clear)` respectivamente. Ajuste dirección, tamaño y color con CSS. La flecha apunta por defecto a la derecha; los botones de volver y avanzar deben adaptarse a maquetaciones de derecha a izquierda.
- Coloque los íconos estáticos en `ui/<Comp>/svg/` y los íconos exclusivos de demostración en `demo/svg/`. Los estilos hacen referencia a los archivos mediante `url('./svg/name.svg')`; para íconos a color, use `background-image`; para íconos que cambian de color con el texto, use `mask-image` y `background-color currentColor`. JS solo alterna nombres de clase o parámetros geométricos dinámicos.

## 5. Compresión y distribución de SVG

- Ejecutar `bun i` en este repositorio instala automáticamente el gancho `pre-commit`. Al hacer commit, SVGO solo comprime los SVG en la zona de espera y preserva los ID de los elementos y las rutas independientes. Si el mismo archivo tiene modificaciones sin poner en zona de espera, el gancho solo actualiza la zona de espera. SVGO no se ejecuta durante el desarrollo, la compilación ni en tiempo de ejecución del navegador.
- Refiérase a los archivos SVG directamente, sin codificar en Base64 ni escapar a mano. Las herramientas de compilación codifican los gráficos en línea como Data URL de texto y escapan caracteres como `#` en colores y `%` en tamaños. Se preserva el `#id` que sigue al nombre del archivo.
- `webc dl` conserva los archivos SVG y las rutas relativas. `webc pub` incrusta en línea los gráficos exclusivos de un solo componente dentro de sus estilos. Cuando varios componentes refieren al mismo gráfico, se genera un archivo compartido `svg/<hash>.js` que los componentes implicados importan.
- Los sitios web incrustan en línea por defecto los SVG de hasta 4 KiB; los gráficos más grandes se generan por separado. Los gráficos en línea repetidos se reutilizan mediante variables CSS. Las aplicaciones sin conexión agrupan los gráficos en `app.js`.
