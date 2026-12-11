# Μαλακή πλοήγηση σελίδων SSG χωρίς ανανέωση και κύκλος ζωής απομονωμένων περιβαλλόντων

Μηχανή PJAX προοδευτικής ενίσχυσης βασισμένη στο `ui/link` και στα Fetch + DOMParser (ισχύει μόνο για το Web): λαμβάνει αυτόματα το HTML του στόχου στην ίδια πηγή, συγχρονίζει τα στυλ της κεφαλίδας και τα σενάρια μονάδων κατά τη ζήτηση, αποσυνδέει το παλιό απομονωμένο περιβάλλον σελίδας και συνδέει το νέο.

## Παράδειγμα χρήσης

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Εξαγωγή διεπαφών και σταθερών διαμόρφωσης

- `pjaxInit(conf_li)`: δέχεται διαμορφώσεις με τη μορφή `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) και επιστρέφει `[go, unmount]`
- `pjaxHook(key, mountFn)`: καταχωρίζει με τρόπο ιδεμό (idempotent) σε πολλαπλά σημεία εισόδου Bundle την ανάκληση σύνδεσης απομονωμένου περιβάλλοντος σελίδας `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: ενεργοποιεί προγραμματικά μια αναδρομή χωρίς ανανέωση εντός του ιστότοπου
