# Navigazione timeline con schede data raggruppate per anno

Navigazione timeline per anno fissa in alto, pensata per elenchi di articoli del blog e log delle versioni: su desktop si presenta con schede in vetro liquido senza ombra esterna e riquadro di selezione `3px double`, su dispositivi mobili (`<= 860px`) si compatta automaticamente in una barra di scorrimento orizzontale con aggancio snap, abbinata al cassetto `Side` con archivio completo; supporta il rendering CSR e l'idratazione statica SSG.

## Esempio di utilizzo

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Rilascio del motore', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Idratazione progressiva del DOM statico
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametri ed esportazioni

- Esportazione predefinita `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: restituisce `{ setGroups, setActive, setTitle, unmount }`
- Esportazione con nome `timelineHydrate(root, pop_dom, onPick)`: centra la scheda evidenziata su dispositivi mobili e monta il cassetto dell'archivio sul pulsante di attivazione; restituisce la funzione di unmount
