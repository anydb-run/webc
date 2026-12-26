# Bibliothèque minimaliste de primitives DOM natives pour le Web

Ensemble d’outils natifs du navigateur pour la manipulation du DOM, la liaison d’événements et le nettoyage idempotent, sans aucune dépendance tierce ; remplace le code passe-partout écrit à la main et reste compatible avec les tests DOM headless.

## Points clés d'intégration

Après la création d'un nœud, utilisez `$on` pour conserver la fonction de désabonnement de chaque événement. Utilisez `$un(un_li, onDone)` pour les agréger en une fonction de désinstallation unique : lors de son exécution, les ressources sont libérées dans l'ordre inverse, puis `onDone` est appelé. Pour remplacer une vue locale, `$unClear(un_li)` ne vide que la liste courante, ce qui permet de continuer à collecter des éléments ensuite.

## Exemples d’utilisation

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Confirmer')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Interfaces exportées

- Création de nœuds : `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (définit automatiquement `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Lecture/écriture de nœuds : `$txt(el, text)` ; `$cls(el, cls)` ; `$toggle(el, cls, on)` ; `$attr(el, key, val)` ; `$get(el, key)` ; `$has(el, cls)` ; `$one(root, cls)` ; `$find(root, cls)` ; `$style(el, obj)`
- Opérations sur l'arborescence : `$add(parent, ...children)` ; `$ins(parent, child, ref)` ; `$rm(el)` ; `$clear(el)` ; `$root()`
- Événements et nettoyage : `$on(el, evt, fn, opt)` (prend en charge le mappage `tap -> click` et l’écoute passive du défilement), `$hub(target, evt, fn)` (s’appuie sur `WeakMap + Set` pour partager un seul écouteur natif par cible et par événement, et se délie automatiquement lorsque le compteur revient à zéro), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` renvoie une fonction de désinstallation réutilisable. Lors de la première désinstallation, les fonctions de nettoyage sont exécutées dans l'ordre inverse avant la suppression du nœud racine.
- `$trimChildren(el, count)` conserve les `count` premiers enfants et supprime les éléments excédentaires en fin de liste. Les nœuds existants peuvent être réutilisés après la mise à jour de la liste.
- `$onEsc(el, close, enabled?)` empêche la propagation lors du relâchement de la touche Échap et appelle `close()` ; la composition via un clavier est ignorée. Si une fonction de condition est transmise, l'action n'est exécutée que lorsque `enabled()` renvoie `true` ; sinon, la gestion est laissée aux couches externes. Renvoie la fonction de désabonnement.
- Importe par défaut `resizeBind` depuis `dom/resize.js`. `resizeBind(resize, ...el_li)` utilise un même `ResizeObserver` pour surveiller plusieurs nœuds et renvoie la fonction permettant de stopper la surveillance.
- Importer `watchLayout` de façon nommée depuis `dom/resize.js`. `watchLayout(onChange, ...el_li)` surveille à la fois les changements de taille des éléments et l'événement de fin de chargement de `document.fonts`, et renvoie une fonction de nettoyage idempotente.
- Importation nommée de `onDetach` et `onLeave` depuis `dom/detach.js`. `onDetach(el, onRemove)` déclenche le rappel une seule fois via un `MutationObserver` partagé en chargement différé lorsque le nœud monté quitte le document ; `onLeave(el, onRemove)` fusionne le démontage du nœud et l'événement `pagehide` des pages non BFCache, garantissant un déclenchement unique.

## Défilement, attente et fermeture hiérarchique

- Importez par défaut `pointOn` depuis `dom/point.js`. `pointOn(document, fn)` s'abonne aux mouvements de pointeur sur toute la page. En passant un élément à la place de `document`, seuls les mouvements sur cet élément et ses descendants sont captés. Toute la page partage la même source d'entrée. Lorsque les mises à jour de pointeur brut sont prises en charge, une seule écoute suffit ; dans les autres environnements, la couche de partage convertit uniformément les entrées souris et tactile. Le callback lit les mêmes coordonnées, identifiant de pointeur, type et élément cible. La fonction renvoyée par l'appel annule l'abonnement ; lorsque le dernier abonné se retire, l'écoute est levée.
- `$lang(el)` lit la balise de langue de l'élément lui-même ou de son ancêtre le plus proche. Si aucune balise n'est déclarée ou si elle est vide, renvoie `undefined`, ce qui convient à un passage au segmenteur.
- `$pointX(rect, event, width = 1)` et `$pointY(rect, event, height = 1)` exploitent directement le rectangle déjà mesuré pour renvoyer isolément la coordonnée horizontale ou verticale, sans relire la mise en page.
- `$point(el, event, width = 1, height = 1)` convertit la position du pointeur en coordonnées `[x, y]` dans l'élément. Par défaut, renvoie la position relative ; en fournissant la largeur et la hauteur de l'image source, on obtient les coordonnées en pixels de l'image. Les valeurs décimales et hors limites sont conservées pour permettre des calculs continus lors du glisser-déposer.
- `$motionReduce()` renvoie l'objet de requête média correspondant à la préférence système « Réduire les animations ». Lisez `.matches` pour obtenir le réglage actuel et écoutez l'événement `change` pour réagir aux modifications. Si `matchMedia` n'est pas disponible dans l'environnement, `undefined` est renvoyé.
- `$reveal(view, item, block = 'nearest')` fait défiler uniquement le conteneur vertical spécifié pour amener l'option courante dans la zone visible. En transmettant `'center'`, l'option est centrée. Utile pour les menus, les résultats de recherche et les listes déroulantes.
- `$busy(el, active)` définit ou supprime `aria-busy`. `$loadBox(host, target?)` ajoute dans l'hôte l'animation d'attente [Load](https://webc.site/zh/ui/Load) et renvoie le nœud de substitution. Par défaut, c'est le nœud de substitution qui est marqué comme occupé ; si `target` est fourni, c'est ce conteneur qui est marqué. À la fin du chargement, le nœud de substitution est supprimé et `$busy(target, false)` réinitialise l'état du conteneur externe.
- `$loadWait(task, signal)` affiche une animation `Load` flottante pendant l'attente du module de fenêtre modale et renvoie le résultat de la tâche initiale. Importez `../Load/_.js` avant utilisation. L'animation est supprimée à la fin de la tâche ou à la réception du signal d'annulation. L'importation dynamique se poursuit malgré l'annulation ; vérifiez `signal.aborted` avant le montage.
- Importe par défaut `layerBind` depuis `dom/layer.js`. Lors de l'ouverture d'une couche flottante, appelez `layerBind(mask, close)` ; lors de sa fermeture ou de sa désinstallation, exécutez la fonction de nettoyage renvoyée. [Box](https://webc.site/zh/ui/Box) et [Side](https://webc.site/zh/ui/Side) partagent le même ordre de fermeture : la touche Échap ne traite à chaque fois que la couche flottante la plus récemment ouverte. Omettre `close` verrouille cette couche et évite de fermer accidentellement les couches inférieures.
