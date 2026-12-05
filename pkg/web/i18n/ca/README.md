# @webc.site/web

Biblioteca minimalista de primitives d'operació DOM natives del navegador, sense DOM virtual ni cost de resolució de plantilles en temps d'execució.

Totes les interfícies, en el mode de construcció de [Lynx](https://lynxjs.org/), poden ser mapades automàticament per [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) a les primitives de node equivalents de [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Ús

La demostració prové de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Munta una barra d'estat amb una acció de còpia en fer clic i retorna la funció de desmuntatge
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## Interfície

### Creació de nodes

Les funcions següents creen elements amb l'etiqueta corresponent i, quan es passa un `cls` no buit, estableixen `className`:

- `$new(tag, cls)`: crea un element amb qualsevol nom d'etiqueta
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: creen nodes semàntics d'ús comú
- `$scroll(cls)`: crea un element contenidor desplaçable
- `$root()`: retorna `document.body`

### Operacions amb nodes

- `$txt(el, text)`: estableix `textContent`; si es passa `null` o `undefined`, el deixa com a cadena buida
- `$cls(el, cls)`: sobreescriu el `className` de l'element
- `$attr(el, key, val)`: escriu el valor de l'atribut; quan `val` és `true`, escriu un atribut buit; quan és `false`, `null` o `undefined`, elimina l'atribut
- `$style(el, style_obj)`: admet una cadena d'estils en línia o fusiona directament l'objecte d'estils
- `$add(parent, ...child_li)`: afegeix diversos nodes fills al final
- `$ins(parent, child, ref)`: insereix un node fill abans del node `ref` (si s'omet `ref`, l'afegeix al final)
- `$rm(parent, child)`: elimina el node fill especificat del node pare

### Escoltadors d'esdeveniments

- `$on(el, evt, fn)`: enllaça un escoltador d'esdeveniments i retorna una funció per desvincular-lo; per aconseguir uniformitat entre plataformes, el nom d'esdeveniment `tap` es maparà automàticament a `click` del navegador
- `$esc(fn)`: escolta la tecla `Escape` de `keyup` a `document.body`; si el focus actual és dins d'`INPUT` o `TEXTAREA`, primer el treu; en cas contrari, crida `fn()` i retorna una funció per desvincular-lo

### css i cssLoad

Importat des de `@webc.site/web/css.js`, perquè els components empaquetats de manera independent i els importats mitjançant URL en línia muntin automàticament estils sense duplicats:

- `css(txt, root = document)`: deduplica per contingut de text a `root`; injecta preferentment mitjançant `CSSStyleSheet` i `adoptedStyleSheets`, i si no és compatible, recorre a escriure en un node `<style>`
- `cssLoad(url, doc = document)`: deduplica per URL normalitzada i afegeix `<link rel="stylesheet">` a `document.head`

### clipWrite

Importat des de `@webc.site/web/clip.js`, crida `navigator.clipboard.writeText(text)` del navegador per escriure text.

### scrollBind

Importat des de `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: enllaça a `view` i `inner` la barra de desplaçament virtual `bar` / el control lliscant `si` per arrossegar en passar-hi el cursor, sincronitza automàticament les dimensions mitjançant `ResizeObserver` i microtasques, i retorna la tupla de control `[sync, unmount]`.
