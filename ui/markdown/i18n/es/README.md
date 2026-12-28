# Analizador de Markdown con máquina de estados sin expresiones regulares

Analizador y compilador de HTML para CommonMark / GFM / Frontmatter / Math Markdown implementado con una máquina de estados en JS puro, con código de análisis núcleo sin expresiones regulares, filtro de seguridad HTML isomorfo integrado y carga dinámica bajo demanda de `ui/math` para renderizar fórmulas.

## Uso

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` y `toHtml(md_text, opt)` comparten las opciones de renderizado. Cada llamada a `mdOptions()` crea una instancia independiente.

- `setBreaks`, `setStripH1`, `setHeadingIds` y `setExtBlank` controlan respectivamente los saltos de línea, la eliminación de encabezados de nivel 1, la generación de IDs de encabezado y la apertura de enlaces externos en una nueva ventana.
- `setPrefix(href_prefix, src_prefix = '')` establece los prefijos de enlace y de recurso en una sola llamada; si el prefijo de recurso está vacío, se reutiliza el prefijo de enlace.
- `setHrefResolve(resolve)` define una función de resolución de enlaces personalizada con la firma `resolve(raw, is_img)`, donde `is_img` distingue las direcciones de imagen. Si devuelve una cadena no vacía, se prioriza; si devuelve un valor vacío, se recurre a la concatenación de prefijos.
- `setMathRender(render)` inyecta una función de renderizado de fórmulas con la firma `render(tex, display)`; cuando `display` es verdadero, se renderiza una fórmula a nivel de bloque. Si se omite, se devuelve MathML por defecto.
- `setMathFont(url)` especifica la hoja de estilos de fuente que se carga durante el renderizado asíncrono; una cadena vacía desactiva la carga.
- `parse(md_text = '')` devuelve el AST a nivel de bloque, `meta` y `has_math`. `mdBrief(md_text = '')` devuelve `[title, body, meta]`. `render(md_text = '', opt?)` y `toHtml(md_text = '', opt?)` devuelven `{ html, title, desc, toc_li, meta, has_math }`.

## Características

- Máquina de estados de caracteres puros con regex cero, compatible con navegadores, Node y Bun
- Admite Frontmatter (solo reconoce `tag`, `date`, `author` y `publish`, todos opcionales; `tag` acepta la forma `#a #b` o la de lista; las páginas marcadas con `publish: false` se muestran como borrador en modo de desarrollo y se omiten en la compilación de publicación; el título se toma únicamente del primer H1), tablas GFM, casillas de verificación de tareas, bloques de alerta de GitHub y TOC con anclas de títulos
- Filtro XSS isomorfo por máquina de estados integrado (bloquea `javascript:`, `vbscript:`, `data:` no de imagen y etiquetas/eventos peligrosos)
- Distingue automáticamente precios `$100` de fórmulas en línea `$E=mc^2$` / `$$...$$` y carga dinámicamente `../math/_.js` bajo demanda
