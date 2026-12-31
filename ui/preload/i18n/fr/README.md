# Préchargement du module

`preload(loader)` renvoie `[load, peek]`. Le chargement ne démarre qu'au premier appel à `load()` ; les appels simultanés sur le même module partagent un même Promise. En cas d'échec, l'appel suivant relance le chargement. `peek()` renvoie de manière synchrone le module déjà chargé, ou `undefined` tant que le chargement n'est pas terminé.

`onIntent(button, load)` déclenche un préchargement à l'entrée du pointeur, à la pression ou au focus clavier, et renvoie la fonction de désabonnement. Il est recommandé de ne précharger que le module, de différer la requête des données métier au clic de l'utilisateur, et d'afficher l'attente et la possibilité de réessayer via `lazyView` ou `lazyDialog`.

## Paramètres et exportations

- `loadCached(loader)` renvoie une fonction de chargement. Le premier appel et les appels simultanés partagent la même Promise ; en cas de succès, la valeur mise en cache est renvoyée de manière synchrone, et en cas d'échec, la tentative peut être renouvelée. Adapté aux scénarios nécessitant le montage synchrone de composants déjà chargés.
- `loadOnce(loader)` renvoie uniquement la fonction de chargement ; elle convient aux boutons et fenêtres modales qui n'ont pas besoin de lire le résultat de façon synchrone. Les appels simultanés partagent le même Promise, et un échec est réessayable.
- `preload(loader)` : `loader()` renvoie un Promise ou le résultat d'une importation de module attendable. `load()` renvoie le Promise de chargement partagé ; un échec vide le cache pour permettre une nouvelle tentative, et `peek()` renvoie le module dont le chargement est terminé.
- `onIntent(el, load)` : écoute les événements `pointerenter`, `pointerdown` et `focus` de `el` et appelle `load()` ; elle renvoie la fonction de désabonnement. Les erreurs de chargement sont ignorées au moment du déclenchement de l'événement ; le chargement officiel peut être relancé via `load()` et les erreurs gérées.
