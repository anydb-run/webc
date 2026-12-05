# Barre de messages empilable et légère (états normal et erreur pris en charge)

Affiche en superposition dans le coin supérieur droit de l'écran des barres de messages flottantes, fermables manuellement ou disparaissant automatiquement, compatibles avec Web et Lynx.

## Exemples d'utilisation

```js
import { toast, toastErr } from './Toast/_.js'

toast('Modifications enregistrées', 3)
toastErr('Échec de la requête réseau')
```

## Paramètres et exports

- `toast(msg_or_render, timeout_s = 5, dom, cls)` : affiche la barre de message et renvoie la fonction `close()` pour la fermer ; si `timeout_s = 0`, elle ne se ferme pas automatiquement
- `toastErr(msg_or_render, timeout_s = 5, dom)` : affiche une barre de message au style d'erreur rouge
- L'export par défaut est identique à `toast`
