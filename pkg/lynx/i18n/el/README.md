# @webc.site/lynx

Βιβλιοθήκη για την ενσωμάτωση του χαμηλού επιπέδου Element PAPI του [Lynx](https://lynxjs.org/) και τη γέφυρα πολυγλωσσίας διπλού νήματος, χωρίς React.

Παρέχει πρωτότυπα κόμβων με υπογραφές συνεπείς με το [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), ώστε ο ίδιος ο κώδικας των συνιστώντων να μεταγγραφεί απευθείας σε `main.lynx.bundle` χωρίς στρώση runtime framework.

## Χρήση

Παράδειγμα από το [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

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

// Σύνδεση της πολυπλατφόρμας προβολής αριθμομηχανής στον ριζικό κόμβο της σελίδας Lynx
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

Κατά την εκκίνηση, το κύριο νήμα και το νήμα φόντου μπορούν να συνδέσουν ξεχωριστά τα `mtsI18nBind`, `btsI18nBind` και `eventDispatch` για αποτύπωση και ανά-ápαιτη ανάκτηση:

```js
globalThis.__webcEvent = eventDispatch
```

## Διεπαφή

### Πρωτότυπα κόμβων και συμβάντων

Η προεπιλεγμένη είσοδος εξάγει ένα σύνολο πρωτοτύπων με υπογραφές συνεπείς με την πλευρά Web:

- Δημιουργία κόμβων: `$new`, `$div`, `$b`, `$span`, `$a` (απόδοση στο `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) και `$root()`
- Ενημέρωση κόμβων: `$txt(el, text)` (εσωτερικά διατηρεί `__CreateText` και `__CreateRawText` μέσω `WeakMap` και συγχωνεύει σε microtask ανανέωσης), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Μηχανισμός συμβάντων: το `$on(el, evt, fn)` πολυπλέκει το `__AddEvent` βάσει token και συνόλου callbacks (αποδίδοντας `click` σε `tap`); το `eventDispatch(token, evt_data)` μεταφέρεται από την παγκόσμια είσοδο για ενεργοποίηση των καταγεγραμμένων callbacks
- Συμβατότητα υποκατάστασης: το `$esc()` επιστρέφει συνάρτηση αποδέσμευσης no-op, επιτρέποντας ανεμπόδιστες κλήσεις από την επιχειρησιακή λογική

### Κύκλος ζωής και ανανέωση σελίδας

Εισάγεται από το `@webc.site/lynx/page.js`:

- `pageInit(page)`: καταγράφει τον ριζικό κόμβο σελίδας `PAGE` και τον αναγνωριστικό `__GetElementUniqueID`
- `renderFlagSet(flag)`: σήμασε αν βρίσκεται σε φάση συγχρονισμένης αποτύπωσης πρώτου πλαισίου, κατά την οποία δεν κατευθύνεται επιπλέον microtask ανανέωσης
- `flushSchedule()` / `flushNow()`: συγχωνεύει πολλαπλές αλλαγές πρωτοτύπων DOM μέσω microtask, καλώντας ενιαία το `__FlushElementTree`

### Γέφυρα πακέτων γλωσσών διπλού νήματος

Εισάγεται από το `@webc.site/lynx/bridge.js` (τα ονόματα σταθερών `MSG_I18N_LOAD`, `MSG_I18N_DATA` ορίζονται στο `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: παρακολουθεί το `webc:i18n:data` στο κύριο νήμα, μετά τη λήψη του πακέτου γλώσσας αποθηκεύει στην αποθήκη runtime και ενεργοποιεί ανανέωση σελίδας
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: παρακολουθεί το `webc:i18n:load` στο νήμα φόντου, ζητάει το συμπαγές πακέτο JSON της αντίστοιχης γλώσσας βάσει του `lang_map` και το επιστρέφει στο κύριο νήμα

### clipWrite

Εισάγεται από το `@webc.site/lynx/clip.js`, γράφει το περιεχόμενο clipboard στον ξενό μέσω `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Εισάγεται από το `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: ορίζει την κατεύθυνση κύλισης του `scroll-view` και αποκρύπτει την ράβδο κύλισης συστήματος, παρακολουθεί τα συμβάντα `scroll` και `contentsizechanged` για συγχρονισμό θέσης και διαφάνειας του ολισθητή, επιστρέφει `[sync, unmount]`.
