# Intercepción sen recarga no sitio e apertura de ligazóns externas en nova pestana

Ferramenta de clasificación de ligazóns e intercepción de clics, escrita integramente en JS para o lado do navegador; as ligazóns HTML de mesmo orixe son xestionadas polo enrutador, e as ligazóns externas abrónse automaticamente nunha nova fiestra (aplicable só a entornos web).

## Puntos clave de integración

Cando o contenedor inclúe varias ligazóns dinámicas, só se vincula unha vez a chamada `linkBind(root, onNav)`. `onNav` recibe a dirección de destino, un indicador de se é a mesma páxina, a áncora e a ligazón orixinal. As páxinas xa xestionadas polo [enrutador](https://webc.site/zh/ui/router) non precisan volverse vincular. Ao desmontar o contenedor, execútese a función de desvinculación que se devolve.

## Exemplos de uso

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Interfaces de exportación

- `selfLink(a, e, skip_li?, local?)`: impide a navegación predeterminada nas ligazóns HTML de mesmo orixe e devolve `[url, same_doc, hash]` (nas ligazóns externas engádese automaticamente `target="_blank"` e `rel="noopener noreferrer"`, e devólvese `null`).
- `linkBind(root, onNav, skip_li?, local?)`: intercepta o evento `click` no contenedor; a sinatura da retrochamada é `(url, same_doc, hash, link)` e devólvese a función de desmontaxe.
- `DEFAULT_SKIP_LI`: lista predeterminada de prefijos de recursos estáticos que se omiten (`/static/`, `/ls/`, `/font/`, etc.)
- O valor predeterminado de `local` é `false`. Na previsualización de ficheiros locais, pasar `true` permite interceptar as ligazóns á raíz e con áncora do mesmo protocolo.
