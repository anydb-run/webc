# NavMenu Menu de navigation supérieur réactif

Sur le bureau, les liens de navigation sous forme de capsules vitrées indépendantes sont affichés horizontalement (réutilisant `.BtnP` de `Btn`, de même hauteur et de même texture que `.BtnC` à droite ; l'élément actif `.A` est identifié par une ombre creusée). Lorsque la largeur de la fenêtre est `<= 700px`, ils se replient automatiquement en un bouton hamburger circulaire. Au premier clic, le tiroir latéral `ui/Side` est chargé sur demande. Une liste de liens HTML `<a>` avec rendu statique hydraté de manière progressive est également prise en charge.

## Points d'intégration

Appelez `NavMenu(dom, pop_dom?, onPick?)` pour monter le composant ; il renvoie `[init, setActive, unmount]`. Utilisez `init(items, active?)` pour définir à la fois les liens et la page active ; chaque élément ne requiert que `[label, href]`. La page active peut être une adresse de lien ou un index à partir de 0 ; en cas d'omission, la sélection précédente est conservée. Pour changer uniquement la page active, utilisez `setActive(key)`.

La navigation sur bureau et le tiroir mobile partagent le callback optionnel `onPick(href, index, label)`, qui ne requiert aucune valeur de retour. Si un callback est fourni, c'est l'application qui gère la redirection. Pour une navigation statique, appelez `navMenuHydrate` pour lier les liens existants ; lors du démontage, appelez la fonction de nettoyage renvoyée.

## Utilisation

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Rendu côté client
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Accueil', '/zh/'],
  ['Documentation', '/zh/doc/dev'],
  ['Composants', '/zh/ui/']
], '/zh/')

// Hydratation progressive HTML statique SSG (préserve les balises <a> générées pour le SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Fonctionnalités

- En mode bureau, `.NavList > .NavLink.BtnP` et, dans le tiroir mobile, `.NavDrawer > .NavLink` partagent le même état
- En mode bureau, le style des liens provient entièrement de `.BtnP`, sans cadre supplémentaire ; leur bord gauche est aligné avec le contenu de la page `.PageW`, sans compensation par marge négative
- Prend en charge la génération statique (SSG) et le rendu côté client Web

## Paramètres et exports

- L'export par défaut `NavMenu(dom, pop_dom = null, onPick = null)` renvoie `[init, setActive, unmount]`. `pop_dom` est le conteneur de montage du tiroir mobile ; s'il est omis, le nœud racine du menu est utilisé.
- `init(items, active = dernière sélection)` définit la liste de liens et l'élément actif. Chaque élément est `[label, href]` ; `active` peut être une adresse de lien ou un index à partir de zéro.
- `setActive(indexOrHref)` met à jour l'élément actif et réduit le tiroir mobile. `onPick(href, index, label)` est déclenché lors d'un clic sur le bureau ou dans le tiroir ; avant le déclenchement, l'élément actif a déjà été mis à jour et la redirection native est empêchée.
- Export nommé `navMenuHydrate(root, pop_dom = $root(), onPick = null)` : prend le relais sur un `.NavMenu` pré-rendu. `pop_dom` correspond par défaut au nœud racine de la page ; renvoie une fonction de démontage. Si les boutons ou la liste sont absents, renvoie une fonction sans effet.
