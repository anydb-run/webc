# Πλοήγηση στον πίνακα περιεχομένων του άρθρου

Ένα δεξιό πλωτό συστατικό πίνακα περιεχομένων που συνδυάζει το `Menu` με το `scrollSpy`, υποστηρίζοντας αυτόματη σάρωση τίτλων με `id` από το περιέκτημα του άρθρου, συγχρονισμένη επισήμανση κατά την κύλιση και άμεση ενυδάτωση στατικού πίνακα περιεχομένων SSG.

## Παράδειγμα χρήσης

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Αυτόματη σάρωση και απόδοση σε CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Περιεχόμενα', spyScan(article_el))

// Στατική ενυδάτωση SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Παράμετροι και εξαγωγές

- Η προεπιλεγμένη εξαγωγή `Toc(dom, title, src, scroll_view = window, offset = 110)`: το `src` είναι σταθερά πίνακας `[[id, label, level, el?], ...]`, συμβατός με την έξοδο της `spyScan`, και επιστρέφει `[setSource, setTitle, unmount]`· όταν απαιτείται σάρωση από περιέκτη, καλέστε πρώτα την `spyScan(container)`
- Ονομασμένη εξαγωγή `tocHydrate(root, scroll_view = window, offset = 110)`: αναλαμβάνει τον στατικά αποδομένο κόμβο `.Menu.Toc` και συνδέει την επισήμανση κατά την κύλιση, επιστρέφοντας τη συνάρτηση απεγκατάστασης
