# Bouton de commutation multilingue et fenêtre contextuelle de sélection par défilement virtuel

Intègre la liste des langues de `@i18n.site/lang` et combine `Box` et `Scroll` pour une expérience de commutation linguistique sans rafraîchissement.

Après avoir cliqué sur le bouton, `Load` s'affiche d'abord, puis la liste des langues et le composant de défilement sont chargés. La fenêtre peut être fermée pendant l'attente ; en cas d'échec du chargement, il est possible de réessayer directement depuis la fenêtre contextuelle.

## Points clés d'intégration

Pour personnaliser le point d'entrée de l'application, importez et appelez d'abord `init(lang_li, from_lang, initial)` depuis `ui/$i18n/_.js`. `I18n(dom)` utilise par défaut la liste des langues au moment de l'exécution. Spécifier `code_li` permet de limiter la portée. Lors de la sélection, le composant appelle d'abord `setLang(code)`, puis exécute la fonction optionnelle `onPick(code)`, ce qui est adapté pour mettre à jour l'adresse à cet endroit.

## Exemple d'utilisation

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Description de l'interface

- Exporte par défaut `I18n(dom, code_li, pop_dom, onPick)` : attache le bouton d'icône de langue et renvoie `unmount()`
- La fonction exportée `i18nOpen(pop_dom, code_li, onPick, onClose)` affiche directement la fenêtre de sélection de langue et renvoie la fonction de fermeture. Par exemple : `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
