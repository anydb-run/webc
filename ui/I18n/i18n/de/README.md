# Schaltfläche zum Wechseln der Sprache und Pop-up zur Auswahl im virtuellen Scrollen

Integrieren Sie die Sprachliste von `@i18n.site/lang` und kombinieren Sie sie mit `Box` und `Scroll`, um ein sprachwechselerlebnis ohne Neuladen der Seite zu ermöglichen.

## Anwendungsbeispiel

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## API-Beschreibung

- Standardmäßig wird `I18n(dom, code_li, pop_dom, onPick)` exportiert: Der Sprachsymbol-Button wird gemountet und `unmount()` wird zurückgegeben.
- `i18nOpen(pop_dom, code_li, onPick, onClose)` exportieren: Sprachauswahlfenster direkt öffnen
