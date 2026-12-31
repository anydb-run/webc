# Chargement asynchrone de modules et chargeur de réessai

Affiche immédiatement [Load](../Load/) lors du chargement, et affiche un bouton de réessai en cas d'échec. Après la désinstallation, les résultats tardifs sont ignorés.

## Points clés d'intégration

Les paramètres obligatoires sont l'hôte et `loader(signal)`. Le chargeur renvoie un module, dont la fonction par défaut accepte l'hôte et peut renvoyer une fonction de désinstallation. La fonction optionnelle `onReady()` est exécutée après un chargement réussi ou après l'affichage du bouton de réessai. `errTextGet()` fournit le texte du bouton de réessai. Après l'appel de la fonction de désinstallation, les modules tardifs ne sont plus montés.

## Exemple d'utilisation

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Échec du chargement, cliquez pour réessayer'
)
```

## Paramètres et valeurs de retour

- `host` : nœud du conteneur de montage
- `loader` : fonction de chargement de module retournant une Promise `() => import(...)`, devant exporter par défaut `(dom) => unmount`
- `onReady` : rappel optionnel de fin (déclenché après un montage réussi ou le rendu du bouton de réessai)
- `errTextGet` : fonction optionnelle de lecture du texte d'erreur `() => string`
- Renvoie la fonction de nettoyage `unmount()`, annulant les chargements en cours et désinstallant les sous-vues déjà montées

## Chargement simultané des modules et des données

`lazyView(host, load, render, failed?, onReady?, target?)` affiche un état d'attente dans un conteneur dédié. Chaque tentative transmet un nouvel `AbortSignal` à `load`. En cas de succès, `render(result)` est appelé ; il peut renvoyer une fonction de nettoyage. Pour personnaliser le bouton de réessai, transmettez `failed(button, host)`. `target` spécifie le nœud à marquer comme occupé.

Appelez `lazyDialog(card, load, render, failed?)` dans le rappel de rendu de [Box](../Box/) pour focaliser immédiatement la boîte de dialogue et marquer `aria-busy`. Transmettez la fonction de nettoyage renvoyée à la boîte de dialogue afin d'annuler la requête lors de sa fermeture.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Montage à la demande dans le contenu existant

`lazyCached(host, un_li, [load, peek], render)` s'utilise en conjonction avec [preload](../preload/). Si un cache existe déjà, le rendu est synchrone ; au premier chargement, la progression est affichée dans un nœud temporaire. En cas d'échec du chargement, un clic sur « Réessayer » réinvoque la fonction de chargement. Placez les fonctions de nettoyage des vues enfants dans le même `un_li` ; elles seront libérées à la sortie de la page. En l'absence de lecture synchrone du cache, utilisez directement `lazySlot(host, un_li, load, render)`.

## Chargement parallèle

`lazyGroup(host, un_li, load_li, render)` appelle simultanément chaque fonction de chargement en partageant un seul indicateur de chargement. Une fois tous les résultats disponibles, `render` reçoit le tableau des résultats dans leur ordre d'origine. Si toutes les fonctions de chargement renvoient de manière synchrone, le rendu s'effectue directement. En cas d'échec d'un élément, tout le groupe peut être réessayé. Associé à [loadCached](../preload/), cela permet de réutiliser les résultats déjà obtenus. Après désinstallation, les résultats tardifs sont ignorés.

Le dernier paramètre optionnel `progress` de `lazyCached` et `lazySlot` est par défaut à `true`. Pour les contenus annexes n'affectant pas les opérations principales, passer `false` permet de supprimer l'indicateur de chargement ; un bouton de réessai s'affiche néanmoins en cas d'échec.
