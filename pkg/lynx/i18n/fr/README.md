# @webc.site/lynx

Sans React, [Lynx](https://lynxjs.org/) propose une encapsulation de bas niveau du PAPI Element ainsi qu'une bibliothèque de pontage multilingue multithreadée.

Fournit des primitives de nœuds dont la signature est identique à celle de [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), permettant de compiler directement le même code de composant en `main.lynx.bundle` sans couche d'exécution de framework.

## Utilisation

Démonstration tirée de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) :

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// Monter la vue du compteur multiplateforme sur le nœud racine de la page Lynx
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

Lors du démarrage du thread principal et du thread d'arrière-plan, il est possible de brancher respectivement `mtsI18nBind`, `btsI18nBind` et `eventDispatch` pour effectuer le rendu et le chargement à la demande :

```js
globalThis.__webcEvent = eventDispatch
```

## Interfaces

### Primitives de nœuds et d'événements

Le point d'entrée par défaut exporte un ensemble de primitives dont la signature est identique à celle de la version Web :

- Création de nœuds : `$new`, `$div`, `$b`, `$btn`, `$span`, `$a` (mappés à `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) et `$root()`
- Mise à jour des nœuds : `$txt(el, text)` (internement, `__CreateText` et `__CreateRawText` sont gérés via un `WeakMap` et fusionnés dans la mise à jour des micro-tâches), `$cls`, `$toggle(el, cls, on)` (ajout/suppression incrémentiels de noms de classes basés sur un `WeakMap<Set>`, avec synchronisation de `__SetClasses` ; renvoie un booléen), `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Mécanisme d'événements : `$on(el, evt, fn)` multiplexe `__AddEvent` via des jetons et des collections de rappels (mappant `click` sur `tap`) ; `eventDispatch(token, evt_data)` est transmis par le point d'entrée global pour déclencher les rappels enregistrés
- `Compatibilité des espaces réservés : `$esc()` renvoie une fonction de désassociation sans opération, permettant un appel inconditionnel par les services métier`

### Cycle de vie et rafraîchissement de la page

Importer depuis `@webc.site/lynx/page.js` :

- `pageInit(page)` : enregistre le nœud racine de la page `PAGE` ainsi que l'identifiant `__GetElementUniqueID`
- `renderFlagSet(flag)` : indique si la page se trouve dans la phase de rendu synchrone de la première image ; durant cette période, aucune micro-tâche supplémentaire n'est mise en file d'attente pour le rafraîchissement
- `flushSchedule()` / `flushNow()` : regroupe plusieurs modifications primitives du DOM via des micro-tâches et appelle de manière unifiée `__FlushElementTree`

### Passerelle des packs linguistiques sur deux threads

Importer depuis `@webc.site/lynx/bridge.js` (les noms des constantes `MSG_I18N_LOAD` et `MSG_I18N_DATA` sont définis dans `const.js`) :

- `mtsI18nBind(onMessage, i18nApply)` : écoute `webc:i18n:data` sur le thread principal ; à la réception d'un pack linguistique, l'écrit dans le cache d'exécution et déclenche le rafraîchissement de la page
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)` : écoute `webc:i18n:load` sur le thread d'arrière-plan, récupère les packs JSON compacts correspondant aux langues spécifiées dans `lang_map` et les renvoie au thread principal

### clipWrite

Importer depuis `@webc.site/lynx/clip.js` et écrire le contenu dans le presse-papiers de l'hôte via `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Importer depuis `@webc.site/lynx/scroll.js` :

- `scrollBind(root, view, _inner, bar, si, is_h = false)` : définit l'orientation du défilement de `scroll-view` et masque les barres de défilement système ; écoute les événements `scroll` et `contentsizechanged` pour synchroniser la position et la transparence du curseur, et renvoie `[sync, unmount]`.
