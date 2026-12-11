# Intercepción sen recarga no sitio e apertura de ligazóns externas en nova pestana

Ferramenta de JS puro orientada ao navegador para clasificar ligazóns e interceptar clics. As ligazóns HTML do mesmo dominio son xestionadas sen recarga polo enrutamento ou PJAX, mentres que as ligazóns externas ábrense automaticamente nunha nova pestana (só aplicable a Web).

## Exemplos de uso

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## Interfaces de exportación

- `selfLink(a, e, skip_li)`: impide a navegación predeterminada das ligazóns HTML do mesmo dominio e devolve `[url, same_doc, hash]` (as ligazóns externas engaden automaticamente `target="_blank"` e `rel="noopener noreferrer"` e devolven `null`)
- `linkBind(root, onNav, skip_li)`: proxecta o evento `click` nun contedor; a sinatura da función de retrochamada é `(url, same_doc, hash, link)` e devolve a función de desinstalación
- `DEFAULT_SKIP_LI`: lista predeterminada de prefijos de recursos estáticos que se omiten (`/static/`, `/ls/`, `/font/`, etc.)
