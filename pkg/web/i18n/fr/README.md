# @webc.site/web

Bibliothèque minimale de primitives d'opération sur le DOM natif du navigateur, sans overhead de DOM virtuel ni de résolution de templates au runtime.

Toutes les interfaces sont automatiquement mappées par [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) vers les primitives de nœuds équivalentes de [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) en mode de construction [Lynx](https://lynxjs.org/).

## Utilisation

Démonstration issue de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) :

```js
import { $add, $btn, $div, $on, $style, $toggle, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Monte la barre d'état avec l'action de copier au clic et renvoie la fonction de démontage
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $btn('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $toggle(root, 'Done', true)
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    $rm(dom, root)
  }
}

export default mount
```

## Interfaces

### Création de nœuds

Les fonctions suivantes créent des éléments de balise correspondants et définissent `className` lorsqu'un `cls` non vide est transmis :

- `$new(tag, cls)` : crée un élément avec n'importe quel nom de balise
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)` : créent des nœuds sémantiques courants
- `$btn(cls)` : crée un nœud de bouton natif `type="button"` (avec prise en charge intégrée du clavier (Entrée/Espace), du focus et de l'accessibilité)
- `$scroll(cls)` : crée un élément de conteneur de défilement
- `$root()` : renvoie `document.body`

### Manipulation de nœuds

- `$txt(el, text)` : définit `textContent` ; passe une chaîne vide lorsque `null` ou `undefined` est transmis
- `$cls(el, cls)` : remplace le `className` de l'élément
- `$toggle(el, cls, on)` : ajoute ou retire un nom de classe via `classList.toggle` sans écraser les autres classes (retourne un booléen)
- `$attr(el, key, val)` : écrit la valeur d'une propriété ; lorsque `val` est `true`, écrit une propriété vide ; lorsque `false`, `null` ou `undefined`, supprime la propriété
- `$style(el, style_obj)` : prend en charge une chaîne de style inline ou fusionne directement un objet de style
- `$add(parent, ...child_li)` : ajoute en lot des nœuds enfants à la fin
- `$ins(parent, child, ref)` : insère le nœud enfant avant le nœud `ref` (si `ref` est omis, il est ajouté à la fin)
- `$rm(parent, child)` : privilégie `child.remove()` pour un retrait idempotent du nœud (repli sur `parent.removeChild` si non pris en charge)

### Écoute d'événements

- `$on(el, evt, fn, opt)` : lie un écouteur d'événements et renvoie une fonction de déliaison ; mappe automatiquement `tap` vers `click` et active par défaut `{ passive: true }` pour `scroll`/`wheel`/`touchstart`/`touchmove`
- `$esc(fn)` : écoute la touche `Escape` sur l'événement `keyup` de `document.body` ; si le focus est sur un `INPUT` ou `TEXTAREA`, exécute d'abord la perte de focus, sinon déclenche `fn()`, et renvoie la fonction de dissociation

### css et cssLoad

Importé depuis `@webc.site/web/css.js`, permettant aux composants en packaging autonome et en importation par URL en ligne de monter automatiquement des styles dédupliqués :

- `css(txt, root = document)` : déduplique sur `root` selon le contenu textuel, privilégie l'injection via `CSSStyleSheet` et `adoptedStyleSheets`, et bascule sur un nœud `<style>` en l'absence de support
- `cssLoad(url, doc = document)` : déduplique selon l'URL normalisée et ajoute `<link rel="stylesheet">` à `document.head`

### clipWrite

Importé depuis `@webc.site/web/clip.js`, invoque `navigator.clipboard.writeText(text)` du navigateur pour écrire le texte.

### scrollBind

Importé depuis `@webc.site/web/scroll.js` :

- `scrollBind(root, view, inner, bar, si, is_h = false)` : lie sur `view` et `inner` une barre de défilement virtuelle `bar` / curseur `si` activable au survol et par glisser-déposer, synchronise automatiquement les dimensions via `ResizeObserver` et microtâches, et renvoie le tuple de contrôle `[sync, unmount]`.
