# Configuration des requêtes du site

Exécutez `webc add net` pour installer le composant, puis utilisez `init(url)` pour configurer l'adresse de requête du site.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` accepte une chaîne d'URL HTTP ou HTTPS complète. Le chemin de requête commence par un seul `/`, par exemple `apiUrl('/user')`. Un appel sans URL configurée lève une erreur.
- `setFetch(fn)` injecte une fonction de transfert `(url, init) => Promise<Response>`. `langFetch` complète l'en-tête de langue avant l'envoi.
- Le rappel de `setOnError(fn)` reçoit l'adresse de la requête ainsi que le code d'état ou l'objet d'erreur. Une interruption volontaire ne déclenche pas le rappel d'erreur.
- Lors de la sortie du site, appelez `offError()` pour désenregistrer le rappel, et `unset()` pour annuler la liaison de l'URL.

## Valeurs de retour des interfaces HTTP

`apiUrl(path)` renvoie la chaîne d'URL complète concaténée. Toutes les fonctions de requête ci-dessous acceptent `(path, init?)` et incluent par défaut les identifiants ainsi que l'en-tête de langue actuel. Utilisez `await` pour lire le résultat.

- `fReq` renvoie l'objet `Response` brut, permettant de lire les en-têtes ou le flux de la réponse.
- `fTxt` renvoie la chaîne de texte du corps ; un corps vide renvoie une chaîne vide.
- `fJson` renvoie la valeur JSON analysée ; un corps vide renvoie `undefined`, et une erreur d'analyse est levée en cas de format incorrect.
- `fBin` renvoie un `Uint8Array`, adapté à la lecture de données binaires telles que les captchas.
- `fRaw` renvoie `[status, bytes]`, correspondant respectivement au code d'état numérique et à un `Uint8Array`. Il ignore la vérification unifiée des états HTTP et les rappels d'erreur ; les exceptions réseau sont directement levées.

Les quatre premières fonctions partagent le gestionnaire d'erreurs de `fReq`. En cas d'échec de la requête réseau, l'erreur d'origine est levée. Lorsque l'état HTTP est 2xx, 0, 301 ou 304, la réponse est renvoyée ; pour tout autre état, le rappel d'erreur est déclenché et l'objet `Response` d'origine est levé.
