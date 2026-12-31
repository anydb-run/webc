# Composant de page d'erreur 404

Composant interactif avec un fantôme en verre liquide et un message 404 centré, incluant le suivi oculaire, le tir de lasers de colère et un easter egg de renaissance par explosion au clic. Permet de changer en place l'adresse cible et la langue via `setHref` et `$i18n`.

## Points clés d'intégration

Pour un site statique, il suffit de transmettre l'adresse de la page d'accueil. Si une application monopage doit prendre le contrôle des opérations de retour, fournissez `onHome(href, event)`. Après un changement de langue, appelez `setHref(next)` ; le rappel recevra la nouvelle adresse. Lors de la sortie d'une page d'erreur, appelez `unmount()`.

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
