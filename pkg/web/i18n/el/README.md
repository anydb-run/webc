# @webc.site/web

Μια ελάχιστη βιβλιοθήκη πρωτόγονων λειτουργιών για την άμεση χειρισμό του DOM του προγράμματος περιήγησης, χωρίς κόστος εικονικού DOM ή ανάλυσης προτύπων σε χρόνο εκτέλεσης.

Όλες οι διεπαφές μπορούν, υπό τη λειτουργία δημιουργίας του [Lynx](https://lynxjs.org/), να αντιστοιχιστούν αυτόματα από το [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) σε ισοδύναμες πρωτόγονες λειτουργίες κόμβων του [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Χρήση

Το παράδειγμα προέρχεται από το [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Προσάρτηση μιας μπάρας κατάστασης με λειτουργία αντιγραφής με κλικ και επιστροφή της συνάρτησης αποσύνδεσης
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## Διεπαφές

### Δημιουργία κόμβων

Οι ακόλουθες συναρτήσεις δημιουργούν τα αντίστοιχα στοιχεία ετικετών και, όταν παρέχεται μη κενό `cls`, ορίζουν το `className`:

- `$new(tag, cls)`: Δημιουργεί ένα στοιχείο με οποιαδήποτε ονομασία ετικέτας
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Δημιουργούν συχνά χρησιμοποιούμενους σημασιολογικούς κόμβους
- `$scroll(cls)`: Δημιουργεί ένα στοιχείο περιέκτη κύλισης
- `$root()`: Επιστρέφει το `document.body`

### Χειρισμός κόμβων

- `$txt(el, text)`: Ορίζει το `textContent`· όταν παρέχονται `null` ή `undefined`, το κενώνει σε κενή συμβολοσειρά
- `$cls(el, cls)`: Υπεργράφει το `className` του στοιχείου
- `$attr(el, key, val)`: Γράφει την τιμή ενός χαρακτηριστικού· όταν το `val` είναι `true`, γράφει ένα κενό χαρακτηριστικό, ενώ όταν είναι `false`, `null` ή `undefined`, το αφαιρεί
- `$style(el, style_obj)`: Υποστηρίζει τόσο συμβολοσειρές ενσωματωμένων στυλ όσο και αντικείμενα στυλ που συγχωνεύονται απευθείας
- `$add(parent, ...child_li)`: Προσθέτει μαζικά υποκόμβους στο τέλος
- `$ins(parent, child, ref)`: Εισάγει έναν υποκόμβο πριν από τον κόμβο `ref`· αν παραλειφθεί το `ref`, τον προσθέτει στο τέλος
- `$rm(parent, child)`: Αφαιρεί τον καθορισμένο υποκόμβο από τον γονικό κόμβο

### Παρακολούθηση συμβάντων

- `$on(el, evt, fn)`: Συνδέει έναν ακροατή συμβάντων και επιστρέφει τη συνάρτηση αποσύνδεσης· για ενοποίηση μεταξύ διαφορετικών πλατφορμών, το όνομα συμβάντος `tap` αντιστοιχίζεται αυτόματα στο `click` του προγράμματος περιήγησης
- `$esc(fn)`: Παρακολουθεί το πλήκτρο `Escape` στο συμβάν `keyup` του `document.body`· αν η εστίαση βρίσκεται αυτή τη στιγμή σε `INPUT` ή `TEXTAREA`, εκτελεί πρώτα την απελευθέρωση της εστίασης· διαφορετικά, καλεί το `fn()` και επιστρέφει τη συνάρτηση αποσύνδεσης

### CSS και cssLoad

Εισαγωγή από το `@webc.site/web/css.js`, για την αυτόματη προσάρτηση και απομάκρυνση διπλότυπων στυλ από ανεξάρτητα συσκευασμένα στοιχεία και στοιχεία που εισάγονται μέσω διαδικτυακών URL:

- `css(txt, root = document)`: Αφαιρεί τα διπλότυπα από το `root` βάσει του περιεχομένου της συμβολοσειράς· προσπαθεί πρώτα να τα εισάγει μέσω `CSSStyleSheet` και `adoptedStyleSheets` και, αν δεν υποστηρίζονται, τα γράφει υποβαθμίζοντας σε κόμβο `<style>`
- `cssLoad(url, doc = document)`: Αφαιρεί τα διπλότυπα βάσει του κανονικοποιημένου URL και προσθέτει ένα `<link rel="stylesheet">` στο `document.head`

### clipWrite

Εισαγωγή από το `@webc.site/web/clip.js` για την κλήση της `navigator.clipboard.writeText(text)` του προγράμματος περιήγησης και την εγγραφή κειμένου.

### scrollBind

Εισαγωγή από το `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Συνδέει στο `view` και στο `inner` μια εικονική μπάρα κύλισης `bar` και έναν δείκτη `si` που ενεργοποιούνται με το πέρασμα του δείκτη· συγχρονίζει αυτόματα τα μεγέθη μέσω `ResizeObserver` και μικροαποστολών και επιστρέφει το tuple ελέγχου `[sync, unmount]`.
