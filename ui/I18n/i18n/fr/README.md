# Bouton de commutation multilingue et fenêtre contextuelle de sélection par défilement virtuel

Intègre la liste des langues de `@i18n.site/lang` et combine `Box` et `Scroll` pour une expérience de commutation linguistique sans rafraîchissement.

## Exemple d'utilisation

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Description de l'interface

- Exporte par défaut `I18n(dom, code_li, pop_dom, onPick)` : attache le bouton d'icône de langue et renvoie `unmount()`
- Exporte nommément `i18nOpen(pop_dom, code_li, onPick, onClose)` : affiche directement la fenêtre de sélection de langue
