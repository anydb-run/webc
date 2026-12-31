# Progression des animations et interpolation

Calculez les glyphes, les positions et l'opacité sur une même chronologie. Il suffit d'importer les fonctions à la demande, sans canevas ni dispositif graphique.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` borne une valeur entre 0 et 1. Appeler `smooth(x)` sur une valeur de cette plage ralentit la variation aux deux extrémités.
- `progress(x, start, end)` renvoie une progression linéaire bornée entre 0 et 1. `ramp` prend les mêmes paramètres et renvoie une progression lissée. Inversez les valeurs de début et de fin pour lire à l'envers. Si les deux sont égales, la progression passe directement de 0 à 1 à cet instant.
- `press(x, start, end, power = 2.2)` renvoie la progression de compression à accélération par puissance, avec un démarrage progressif en début de course et une accélération de la mise en position en fin de course. Plus `power` est élevé, plus la prise en contact avant l'impact est franche.
- `settle(t, damping = 18, freq = 34)` renvoie une impulsion sinusoïdale amortie de choc après l'instant de contact. Renvoie 0 lorsque `t <= 0`, convient pour superposer un léger enfoncement final ou un rebond.
- `mix(a, b, u)` effectue une interpolation proportionnelle. Si la proportion sort de l'intervalle 0 à 1, l'extrapolation suit la direction initiale.
- `follow(from, to, rate, dt, eps = 0)` s'approche exponentiellement de la cible en fonction des secondes écoulées `dt`. Plus le `rate` positif est élevé, plus le suivi est rapide. Avec un `eps` positif, lorsque la distance restante est inférieure à cette valeur, la cible est renvoyée directement, ce qui permet de cesser le rafraîchissement.
- `TURN` représente un tour complet en radians.

Les fonctions ne conservent aucun état de lecture, ne créent aucune minuterie et n'ont pas besoin d'être déchargées.
