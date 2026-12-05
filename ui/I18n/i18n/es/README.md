# Botón de cambio de idioma y ventana emergente de selección con desplazamiento virtual

Integrar la lista de idiomas de `@i18n.site/lang` y combinarla con `Box` y `Scroll` para ofrecer una experiencia de cambio de idioma sin recargar la página.

## Ejemplo de uso

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Descripción de la interfaz

- Exporta por defecto `I18n(dom, code_li, pop_dom, onPick)`: monta el botón del icono de idioma y devuelve `unmount()`
- Exporta con nombre `i18nOpen(pop_dom, code_li, onPick, onClose)`: abre directamente la ventana de selección de idioma
