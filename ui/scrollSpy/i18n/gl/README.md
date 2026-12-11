# Seguimento e resaltado de anclas ao facer scroll

Un monitor de scroll lixeiro e puramente en JS que calcula en tempo real o índice do título actualmente lido dentro da xanela ou dun contedor de scroll, activando o resaltado automático do índice lateral; tamén ofrece a ferramenta de escaneo automático de títulos `spyScan`.

## Exemplos de uso

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parámetros e exportacións

- Exportación por defecto `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: monitoriza os eventos de scroll de `scroll_view` e, cando cambia o índice do elemento coincidente, chama a `onActive(idx, el)`; devolve a función de limpeza `unmount()`
- Exportación nomeada `spyScan(container, sel = 'h2[id], h3[id]')`: escanea os elementos de título con `id` dentro do contedor e devolve `[[id, text, level, el], ...]`
