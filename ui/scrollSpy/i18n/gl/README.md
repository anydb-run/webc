# Seguimento e resaltado de anclas ao facer scroll

Un monitor de scroll lixeiro e puramente en JS que calcula en tempo real o índice do título actualmente lido dentro da xanela ou dun contedor de scroll, activando o resaltado automático do índice lateral; tamén ofrece a ferramenta de escaneo automático de títulos `spyScan`.

## Puntos clave de conexión

Transmitense os nós de título ordenados por orde de lectura xunto con `onActive(index, el)`. Na vinculación, sincronízase de inmediato o elemento actual; despois, só se chama á función de retroalimentación cando cambia o elemento coincidente. Tras a reconstrución do contido, elimínanse primeiro os supervisores antigos e vólvese vincular coa nova lista de títulos.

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

- Por defecto, estrae `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` é fixamente un array de elementos, escoita o evento de desprazamento de `scroll_view` e, cando cambia o índice do elemento coincidente, chama a `onActive(idx, el)`; devolve a función de limpeza `unmount()`
- Exportación nomeada `spyScan(container, sel = 'h2[id], h3[id]')`: escanea os elementos de título con `id` dentro do contedor e devolve `[[id, text, level, el], ...]`
