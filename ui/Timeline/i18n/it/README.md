# Navigazione timeline con schede data raggruppate per anno

Elenco di schede di data raggruppate per anno, destinato all'elenco degli articoli del blog e al registro delle versioni. Su desktop appare come una barra laterale fissata in alto; su schermi stretti (`<= 860px`) si riduce a un elenco normale della larghezza della pagina. Supporta il rendering CSR e l'idratazione statica SSG.

## Esempio di utilizzo

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Rilascio del motore', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Idratazione progressiva del DOM statico (montaggio del filtro a discesa per tag)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametri ed esportazioni

- Esportazione predefinita di `Timeline(dom, title, group_li, onPick, extraRender)`: restituisce `{ setGroups, setActive, setTitle, unmount }`
- Esportazione nominata di `timelineHydrate(root)`: idrata il menu a discesa `.TagFilter` generato direttamente da SSR in `ui/TagFilter`, nascondendo le schede non corrispondenti in base al `data-tag` e gli anni vuoti; restituisce una funzione di dismontaggio.
