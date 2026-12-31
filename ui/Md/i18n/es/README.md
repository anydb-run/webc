# Componente ligero y seguro para renderizar Markdown

Renderiza texto Markdown en nodos de diseño integrados en el lienzo, filtra protocolos de enlace peligrosos e incrusta bloques de código `Code` con botones de copiado.

## Puntos clave de integración

Con solo pasar un contenedor y el texto Markdown, se mostrará el cuerpo del contenido; los bloques de código y el botón de copiar se montan mediante componentes. Si el llamador ya ha generado HTML estático, utilice `mdHydrate(root)` para tomar el control de los bloques de código y evitar renderizar el cuerpo de nuevo.

## Ejemplo de uso

```js
const [setMd, unmount] = Md(host, '# Título\n\nContenido principal')
```

El texto del código se muestra de inmediato. Al encontrar un bloque de código, se cargan `Code` y `Copy`; mientras se espera, en la esquina superior derecha se muestra un pequeño `Load`. Si la carga falla, el usuario aún puede seleccionar el texto manualmente. Cree las opciones de renderizado mediante `mdOptions()` de [markdown](https://webc.site/zh/ui/markdown) y páselas como cuarto parámetro. Llame a `setMd(next_md, next_opt)` para actualizar el contenido y a `unmount()` al desmontar.

## Múltiples diagramas de flujo en el mismo documento

Cada diagrama se escribe en su propio bloque de código `mermaid`. El primer diagrama dispara la descarga del renderizador; los demás comparten la misma carga. Mientras se espera, en la posición de cada diagrama se muestra [Load](../Load/). Los artículos sin diagramas de flujo no descargan el renderizador.

Por ejemplo, los dos diagramas siguientes pueden usar los mismos números de nodo sin interferir entre sí.

```mermaid
flowchart LR
  A[Editar artículo] ==>|Guardar| B[Generar página]
```

```mermaid
graph LR
  A[Abrir página] ==>|Cargar bajo demanda| B[Mostrar diagrama de flujo]
```

Si falla la carga del módulo, el tipo de diagrama no es compatible o el diagrama no tiene nodos, se conserva el código fuente correspondiente. Tras actualizar el contenido o desmontar el componente, las tareas de carga anteriores no reescriben el nuevo contenido.

## Parámetros y exportaciones

- La exportación por defecto es `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: monta el contenedor del documento y devuelve `[setMd, unmount]`. `setMd(next_md, next_opt)` reemplaza el cuerpo y las opciones.
- `codeMount(host, code, lang)` permite personalizar los bloques de código. `host` es el nodo placeholder del bloque de código, `code` es el texto del código y `lang` es el identificador del idioma de la valla. El segundo elemento del valor devuelto actúa como función de desmontaje. Al pasar este callback se toma el control de todos los bloques de código, incluidos los diagramas de flujo.
- `opt` acepta las opciones de renderizado de [markdown](https://webc.site/zh/ui/markdown), entre ellas `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` y `font_url`.
- La devolución de llamada opcional `onTitle(title)` recibe de forma sincronizada el título de primer nivel de la primera línea durante el primer renderizado y cada vez que se reemplaza el cuerpo. Si no hay título, recibe una cadena vacía. Puede usarse directamente para actualizar el título de una ventana emergente.
- Si solo necesita leer el título y los metadatos, importe `mdBrief` desde `@webc.site/ui/markdown.js` para evitar cargar los estilos de los componentes.
- Exportación con nombre `mdSplit(md_text = '')`: extrae el primer título que empiece por `# ` como resumen y devuelve `[brief, body, meta]`.
- Exportación con nombre `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: renderiza el contenido directamente en el nodo especificado y devuelve una función de limpieza.
- Exportación con nombre `mdHydrate(root)`: carga el renderizador y el botón de copia por separado para los diagramas de flujo y los bloques de código ordinarios en páginas estáticas. La función de desmontaje devuelta restaura los nodos originales.
