# Conteneur de valeurs réactives minimaliste et abonnements dérivés

Conteneur de signaux réactifs en fonction pure, sans dépendance, offrant un conteneur d'état, un calcul dérivé et une liaison d'effets de bord.

## Exemple d'utilisation

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Interface exportée

- `hook(replay = false)` renvoie `[on, emit]`. Si le même rappel est réabonné, il n'est enregistré qu'une seule fois. Lorsque `replay` est activé, les nouveaux abonnés reçoivent immédiatement les paramètres de la dernière émission
- `val(init)` : crée une valeur réactive et renvoie `[get, set, sub]` ; si la valeur ne change pas, la notification est automatiquement ignorée via `Object.is`
- `calc(dep_li, fn)` : dérive une valeur calculée à partir d'une liste de signaux dépendants et renvoie `[get, unmount, sub]`
- `bind(src, fn)` : exécute immédiatement le rappel une fois et s'abonne aux changements ; renvoie la fonction de désabonnement

## Enregistrement et désenregistrement des rappels facultatifs

`setter(apply)` crée une fonction d'enregistrement pour une option ou un groupe de rappels remplacés ensemble, par exemple `let onError` et `const setOnError = setter((fn) => (onError = fn))`. L'appel à `setOnError(fn)` renvoie la fonction de désenregistrement de cet enregistrement. Si la même fonction est définie à nouveau, l'ancienne fonction de désenregistrement n'annule pas le nouvel enregistrement. `setOnError(null)` supprime le rappel. Pour les enregistrements à plusieurs paramètres, `apply` reçoit tous les paramètres dans leur ordre d'origine, et le désenregistrement supprime l'ensemble du groupe.

## Options pour un appel unique

`optionsNew(define, defaults)` crée des options distinctes pour chaque appel. `define(update)` renvoie un ensemble de méthodes de configuration nommées ; `update` met à jour l'instance courante et la renvoie. Voir [Rendu Markdown](https://webc.site/zh/ui/markdown) pour les exemples d'utilisation.

## Diffusion inter-onglets

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` utilise le `BroadcastChannel` natif du navigateur. `post(data)` envoie un message aux autres instances du même canal, sur la même origine. L'instance courante ne reçoit pas les messages qu'elle a elle-même émis. `on(fn)` renvoie une fonction de désabonnement, et `close()` ferme le canal.
