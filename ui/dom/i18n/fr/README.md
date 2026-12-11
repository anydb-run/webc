# Bibliothèque minimaliste de primitives DOM natives pour le Web

Ensemble d’outils natifs du navigateur pour la manipulation du DOM, la liaison d’événements et le nettoyage idempotent, sans aucune dépendance tierce ; remplace le code passe-partout écrit à la main et reste compatible avec les tests DOM headless.

## Exemples d’utilisation

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Confirmer')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Interfaces exportées

- Création de nœuds : `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (définit automatiquement `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Lecture/écriture de nœuds : `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Opérations arborescentes : `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Événements et nettoyage : `$on(el, evt, fn, opt)` (prend en charge le mappage `tap -> click` et l’écoute passive du défilement), `$hub(target, evt, fn)` (s’appuie sur `WeakMap + Set` pour partager un seul écouteur natif par cible et par événement, et se délie automatiquement lorsque le compteur revient à zéro), `$esc(fn)`, `un = $un(un_li, onDone)`
