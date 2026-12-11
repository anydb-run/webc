# Barre de messages empilable et légère (états normal et erreur pris en charge)

Affichez une barre de message flottante empilée dans le coin supérieur droit de l'écran, qui peut être fermée manuellement ou disparaître automatiquement.

## Exemples d'utilisation

```js
toast('Modifications enregistrées', 3)
toastErr('Échec de la requête réseau')
```

## Paramètres et exports

- `toast(msg_or_render, timeout_s = 5, dom, cls)` : affiche la barre de message et renvoie la fonction `close()` pour la fermer ; si `timeout_s = 0`, elle ne se ferme pas automatiquement
- `toastErr(msg_or_render, timeout_s = 5, dom)` : affiche une barre de message au style d'erreur rouge
- L'export par défaut est identique à `toast`
