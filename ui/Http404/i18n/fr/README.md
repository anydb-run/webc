# Composant de page d'erreur 404

Composant interactif avec un fantôme en verre liquide et un message 404 centré, incluant le suivi oculaire, le tir de lasers de colère et un easter egg de renaissance par explosion au clic. Permet de changer en place l'adresse cible et la langue via `setHref` et `$i18n`.

## Exemple d'utilisation

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Paramètres et valeurs de retour

- `dom` : élément conteneur cible de montage
- `home_href` : adresse du lien vers la page d'accueil, par défaut `'/'`
- `onHome(href, event)` : rappel optionnel pour intercepter le clic sur le bouton de retour (souvent utilisé pour les redirections PJAX)
- Valeur de retour `[setHref, unmount]` : `setHref(next_href)` met à jour le lien du bouton de retour, `unmount()` nettoie la boucle d'animation, les couches laser/canvas et détruit le composant
