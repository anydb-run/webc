# Barre de messages empilable et légère (états normal et erreur pris en charge)

Affichez une barre de message flottante empilée dans le coin supérieur droit de l'écran, qui peut être fermée manuellement ou disparaître automatiquement.

## Exemples d'utilisation

```js
toast('Modifications enregistrées', 3)
toastRender((body, close) => {
  body.textContent = 'Contenu personnalisé'
  close()
})
toastErr('Échec de la requête réseau')
```

## Paramètres et exports

- `toast(msg, timeout_s = 5, dom = null)`：affiche une barre d'indication en texte brut et renvoie la fonction `close()` pour la fermer ; lorsque `timeout_s = 0`, elle ne se ferme pas automatiquement
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` permet de personnaliser le contenu et renvoie la fonction de nettoyage
- `toastErr(msg, timeout_s = 5, dom = null)`：partage la même implémentation sous-jacente et affiche une barre d'indication de texte avec un style d'erreur rouge
- L'export par défaut est identique à `toast`
