# Activer le code de vérification pour les requêtes hix

Le backend Rust de [hix](https://crates.io/crates/hix) utilise [hix_captcha](https://crates.io/crates/hix_captcha) pour traiter les requêtes de code de vérification, et [captcha_verify](https://crates.io/crates/captcha_verify) pour générer et valider les défis. Le frontend exécute `webc add Captcha.hix`, ce qui installe simultanément le composant de code de vérification et les dépendances réseau.

## Démonstration locale

Dans le répertoire `demo` du dépôt Hix, exécutez `./build.sh`, puis lancez `PORT=18762 ./target/debug/hix_demo`. La démonstration interactive de cette page obtient un défi réel via `POST /captcha`, et affiche les dimensions de l'image du défi ainsi que sa taille en WebP. Une fois tous les points sélectionnés, `todo.verify` est appelé pour la vérification par Rust. En cas de mauvaise réponse, un nouveau défi est fourni, tandis que les données de la tâche à faire restent inchangées.

Si vous souhaitez simplement tester l'expérience dans le navigateur, ouvrez la démonstration hors ligne de [Captcha](https://webc.site/zh/ui/Captcha).

## Configuration par défaut pour l'ensemble du site

Après avoir exécuté `webc add api`, appelez [init(url)](https://webc.site/zh/ui/api). Le fichier `ui/Captcha.hix/default.js` est déjà lié à la fenêtre contextuelle du code de vérification. Il se charge uniquement de configurer la fonction de récupération du défi ; la réponse est renvoyée à l'RPC d'origine par l'adaptateur.

Les requêtes nécessitant une vérification sont mises en file d'attente. La fenêtre contextuelle et le chargement du composant de code de vérification ne s'activent que lorsque le tour de la requête actuelle arrive, avec l'affichage de `Load` pendant ce temps. Si la requête est annulée ou si le site est déconnecté, le code de vérification expiré n'est pas monté.

## Activer le code de vérification de manière isolée

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Personnaliser la récupération du défi

Modifiez `ui/Captcha.hix/default.js`. `init(fetchChallenge)` enregistre la fonction de récupération du défi et renvoie une fonction de déconnexion. La fonction par défaut `load(signal)` reçoit un `AbortSignal` et renvoie un `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Sélection par traînée lumineuse

Par défaut, chaque défi ne comporte qu'un seul tour. Le composant transmet directement l'animation WebP renvoyée par le serveur au navigateur, qui affiche successivement trois icônes d'indication. Une fois que l'utilisateur a sélectionné tous les points, l'adaptateur encode l'identifiant du défi et les coordonnées de l'image originale en tant que réponse, puis réessaie l'appel en cours. Le changement de défi libère les adresses temporaires de l'animation et des icônes d'indication précédentes.

## Résultats de la récupération et de la soumission du défi

- Le corps de la réponse à `POST /captcha` contient le défi binaire de hix. L'adaptateur le décode en `[seed, round_li, width, height]` et le transmet à [Captcha](https://webc.site/zh/ui/Captcha). En cas d'échec de la requête, une erreur est levée.
- `send(answer)` réessaie l'RPC d'origine avec la réponse encodée. Si un nouveau code de vérification est requis, les octets du défi sont renvoyés ; un tableau d'octets vide indique qu'il faut récupérer un nouveau défi. La valeur `true` indique la fin du processus de vérification ; le résultat ou l'erreur de l'RPC d'origine est toujours reçu par l'appelant initial.
- Pour les requêtes normales ou en flux, la réception de `STATE_CAPTCHA` lors de la première trame déclenche automatiquement la fenêtre contextuelle. Si un défi existe déjà, il est affiché directement ; une requête vers `POST https://api.example.com/v1/captcha` n'est effectuée qu'en l'absence de défi ou lors d'un clic sur « actualiser ».
- Le client peut réessayer l'appel d'origine de manière isolée, en écrivant la réponse dans le champ `extra_li` du corps de la requête, avec le type `EXTRA_CAPTCHA_ANSWER`. La réponse est utilisée directement sous forme binaire, tandis que les autres extensions restent inchangées. En cas de mauvaise réponse, un nouveau défi est affiché dans la même fenêtre contextuelle. Lorsque la vérification doit être effectuée avant d'envoyer la requête métier, appelez `reqCap` ou `streamCap`.
- Plusieurs requêtes déclenchent des fenêtres contextuelles successives, chacune soumettant sa propre réponse. À la fermeture de la fenêtre contextuelle, la requête correspondante se termine avec une `AbortError`. Avant de changer de site, appelez `unset()` pour fermer la fenêtre contextuelle, annuler la file d'attente et désactiver la configuration.
