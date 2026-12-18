# Fenêtre modale (prend en charge le masque, le bouton de fermeture et la fermeture via la touche Échap)

Superposition modale centrée à effet de verre flouté, prenant en charge un contenu de carte personnalisé, le clic sur le masque et la fermeture par le raccourci `Esc`.

## Exemple d'utilisation

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Contenu de l'invite')
  $add(card, title)
  return () => {}
})
```

## Description des paramètres

- `render(card, boxClose)`：monte le contenu de la fenêtre modale et peut renvoyer une fonction de nettoyage
- `dom` : Conteneur de montage cible, utilise par défaut `$root()`
- cls : classe supplémentaire ajoutée au nœud racine `.Box` (par exemple, `Wide` pour une fenêtre pop-up large)
- onClose : rappel de notification après la fermeture de la fenêtre pop-up
- `closable` : indique si la fermeture par le masque, le bouton de fermeture ou la touche `Esc` est autorisée, par défaut `true`
