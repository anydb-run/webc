# Μινιμαλιστική εγγενής βιβλιοθήκη πρωτογενών λειτουργιών Web DOM

Συλλογή εργαλείων για εγγενείς λειτουργίες DOM του προγράμματος περιήγησης, σύνδεση συμβάντων και ταυτοδύναμη εκκαθάριση, χωρίς εξαρτήσεις τρίτων· αντικαθιστά τον χειρόγραφο επαναλαμβανόμενο κώδικα και είναι συμβατή με δοκιμές headless DOM.

## Παράδειγμα χρήσης

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'ΟΚ')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## Εξαγόμενες διεπαφές

- Δημιουργία κόμβων: `$new(tag, cls)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (ορίζει αυτόματα το `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Ανάγνωση και εγγραφή κόμβων: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Δενδρικές λειτουργίες: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(parent, child)`, `$clear(el)`, `$root()`
- Συμβάντα και εκκαθάριση: `$on(el, evt, fn, opt)` (υποστηρίζει αντιστοίχιση `tap -> click` και παθητική παρακολούθηση κύλισης), `$hub(target, evt, fn)` (βάσει `WeakMap + Set`, μοιράζεται έναν μόνο εγγενή ακροατή ανά στόχο και συμβάν και τον αποδεσμεύει αυτόματα όταν μηδενιστεί), `$esc(fn)`, `un = $un(un_li, onDone)`
