# Captcha de sélection de points à flux lumineux

Suivez l'ordre indiqué ci-dessus et cliquez successivement sur trois formes dans la nébuleuse animée. Cliquer sur un numéro déjà marqué annule ce clic et les suivants. Le bouton d'actualisation permet de changer de question.

Exécutez `webc add Captcha` pour installer le composant et fournir les questions ainsi que les résultats de vérification via des rappels. Avec le backend [hix](https://crates.io/crates/hix), exécutez directement `webc add Captcha.hix`. Consultez [Intégration du captcha](https://webc.site/zh/ui/Captcha.hix).

## Intégration par défaut

Après avoir initialisé les requêtes pour l'ensemble du site à l'aide de [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` récupère automatiquement une question, ouvre [Box](https://webc.site/zh/ui/Box) et réessaie la requête initiale avec la réponse. La page n'a plus besoin de créer de fenêtre contextuelle ni d'enregistrer de fonction de soumission.

## Intégration indépendante

La récupération de la question et la soumission sont toutes deux obligatoires. Chaque vérification est initialisée indépendamment.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Valeurs de retour de la récupération et de la vérification

Les deux rappels peuvent renvoyer un tableau directement ou de manière asynchrone. Les constantes sont importées depuis `./ui/Captcha/_.js`.

- `load(signal)` renvoie une question sous la forme `[seed, round_li, width, height]`. `seed` est l'identifiant de la question, renvoyé tel quel lors de la soumission. La largeur et la hauteur correspondent aux pixels de l'image originale.
- Chaque tour dans `round_li` est de la forme `[kind, hint_li, image]`. Pour une question de sélection par clic, `kind` vaut `KIND_ICON` (n° 1). `hint_li` contient des SVG Blob ordonnés selon la séquence des clics ; le nombre de clics est `hint_li.length`. `image` est un Blob WebP animé.
- `submit(seed, click_li, signal)` reçoit les coordonnées de l'image originale, fusionnées par tour : `[[x, y], ...]`. En cas de réussite, renvoyez `[PASS]`. En cas d'erreur, renvoyer `[RETRY]` provoque un nouvel appel de `load` par le composant ; renvoyer `[RETRY, next]` affiche directement la question suivante. `next` suit le même format que la valeur de retour de `load`.
- En cas d'erreur de requête, une exception est levée. Un composant toujours monté attend 3 secondes avant de récupérer une nouvelle question. Les deux rappels reçoivent un `AbortSignal` ; le démontage interrompt la requête en cours.

## Montage et fenêtre contextuelle

- `mount(dom, onDone?, challenge?)` renvoie une fonction de démontage. `onDone()` est appelé en cas de succès.
- `open(signal?, challenge?, dom?)` ouvre la fenêtre contextuelle associée. Renvoie `true` en cas de succès, `false` en cas de fermeture ou d'interruption. Une question existante et un conteneur de fenêtre spécifié peuvent être transmis.
- Pour l'intégration embarquée : `const unmount = mount(dom, onDone)`, puis appelez `unmount()` en quittant la page.
- Si seul l'usage embarqué est requis, l'export par défaut `Captcha(dom, load, submit, onDone?, challenge?)` peut également être utilisé, en transmettant les fonctions de récupération et de soumission par position.
- Transmettre un `challenge` déjà décodé permet de sauter la première récupération de question.

## Démonstration locale

La démonstration charge des fichiers statiques depuis le répertoire `/captcha/` du site et exécute le code Rust partagé avec le serveur dans un Web Worker. La mise en page, le rendu des particules, le codage WebP de l'animation et la vérification par sélection de points sont entièrement réalisés dans le navigateur, sans intégration à une API métier.

L'intégration embarquée et la fenêtre contextuelle conservent chacune leur question actuelle. L'actualisation remplace l'ancienne question ; une réponse incorrecte ou une expiration en génère une nouvelle. La fermeture de la fenêtre ou le démontage du composant met fin au Worker correspondant.

Lors de la mise à jour de la démo, exécutez `./wasm.sh` et `bun tests/wasm.js` dans le répertoire `captcha_verify`, puis copiez `captcha_verify.js` et `captcha_verify_bg.wasm` depuis `npm/` dans le dossier `public/captcha/` de ce site.

En production, le serveur génère les questions et les réponses de vérification ; le navigateur lit directement l'animation reçue. Le composant convertit uniquement les coordonnées de l'image d'origine en fonction de la zone de l'image de question ; le redimensionnement ou le retour à la ligne n'inclut pas la barre d'indication dans la position du clic.
