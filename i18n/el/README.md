# webc

Σύστημα άπλαγου functionName component και εργαλεία build chain spanning Web και Lynx.

Κάθε συνιστώσα αποθηκεύεται σε ανεξάρτητο κατάλογο με πηγαίο κώδικα, στυλ, πολυγλωσσικές εγγραφές και είσοδο προεπισκόπησης· το στάδιο build υποστηρίζει εξαγωγή αυτόνομων ESM αποτελεσμάτων με μηδέν εξαρτήσεις npm, άμεσα κατεβασιμώς για τροποποίηση ή εισαγωγή μέσω online URL `import`.

Με βάση το [oxc-parser](https://www.npmjs.com/package/oxc-parser), οι κλήσεις `$i18n` αναγραφράφονται σε χρόνο μεταγλώττισης σε πρόσβαση language bundle κατά θέση δείκτη, ανανεώνοντας το κείμενο του UI in-place κατά την αλλαγή γλώσσας χωρίς επαναφόρτωση σελίδας.

Κατά την περίοδο ανάπτυξης, οι εγγραφές φορτώνονται κατά ανάγκη ανά συνιστώσα με υποστήριξη ζεστής ενημέρωσης· τα ανεξάρτητα πακέτα δημοσίευσης φορτώνουν την αντίστοιχη γλώσσα κατά ανάγκη ανά συνιστώσα· η δημιουργία ολόκληρου του ιστότοπου ομαδοποιεί κατά γλώσσα σε αρχεία με content hash, με επιλογή μεταφόρτωσης σε αποθηκευτικό χώρο αντικειμένων ή εγγραφής σε τοπικό κατάλογο.

## Εγκατάσταση

Παγκόσμια εγκατάσταση του CLI εργαλείου (απαιτεί προηγούμενη εγκατάσταση του [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Χρήση

Δημιουργία συνιστώσας, έναρξη προεπισκόπησης του showcase site, build σε δύο βήματα ανεξάρτητων пакетов συνιστώσων και λήψη σε καταναλωτικό project:

```sh
# Δημιουργία νέου scaffold συνιστώσας
webc new Alert

# Έναρξη preview του showcase site με όλες τις συνιστώσεις
webc dev

# Έναρξη απομονωμένου debugging μονής συνιστώσας (επιλογική ροή Lynx debug)
webc dev Copy --lynx

# Βήμα 1: Build αναγνώσιμων, μηδενικών npm εξαρτήσεων κατεβασιμών συνιστώσων σε dist/dl
webc dl

# Βήμα 2: Build διπλού επιπέδου пакетов (online URL reference και npm publish) από dist/dl σε dist/pub
webc pub

# Λήψη συνιστώσων και εξαρτήσεων με μηδέν npm από CDN ή τοπικό κατάλογο σε src/ui (χωρίς αλλαγή package.json)
webc add Copy Toast -o src/ui

# Build παραγωγικών πόρων ολόκληρου site και language bundles με content hash
webc build --target all
```

Είναι επίσης δυνατή η άμεση εισαγωγή των αποτελεσμάτων του Βήματος 2 μέσω online URL σε browser ή frontend κώδικα:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Δομή пакетов

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): CLI εργαλείο με ενσωματωμένο scaffold, debugging, μετάφραση, build δύο βημάτων, zero-npm λήψη και process packaging ολόκληρου site
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` AST μεταγλωττιστής, scanner εξαρτήσεων imports και validator μεταγλώττισης `.nt` language bundles
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Διαχείριση πολυγλωσσικής κατάστασης, παγκόσμιο cross-instance bus, cross-tab broadcast και dual-runtime loader
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Plugin [Rsbuild](https://rsbuild.dev/) και middleware showcase site για ενιαία build конфигурация Web και [Lynx](https://lynxjs.org/)
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Νεϊτίβ browser node manipulation, style injection, event binding, clipboard και virtual scrollbar primitives
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Dual-platform aligned node primitives βασισμένα στο Lynx Element PAPI και main/background dual-thread bridge
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Ελάχιστο purely functional reactive value container και derived subscription primitives

## Κάτοσος συνιστώσων

Κάθε συνιστώσα βρίσκεται στο `ui/<ονόμα-συνιστώσος>/`, αυτοεξαπλουμένη με όλους τους runtime και documentation πόρους:

- `_.js`: Κύρια είσοδος της συνιστώσας, export mount function `(dom, ...args) => unmount`
- `_.styl`: Στυλ [Stylus](https://stylus-lang.com/), γραμμένα εντός της ριζικής class scope της συνιστώσας, χωρίς cross-component `@import`
- `i18n/<γλώσσα>/_.nt`: Μονόεπιδόκινη flat key-value εγγραφές, υποστηρίζουσες [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) template interpolation
- `i18n/<γλώσσα>/README.md`: Επεξήγηση συνιστώσας, ο τίτλος της πρώτης γραμμής χρησιμοποιείται για το showcase site index summary
- `demo/`: Ανεξάρτητο preview entry, αυτόματα αγνοείται κατά το build του standalone download paket

## Εσωτερικές συνιστώσες

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Container card με label και πολυγραμμική περιγραφή
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): One-click copy button με status indicator και auto-reset
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n)：Αναπτυσσόμενος επιλογέας γλώσσας
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll)：Προσαρμόσιμος περιέκτης πλωτής μπάρας κύλισης για πολλαπλές πλατφόρμες
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab)：Πίνακας καρτελών για εναλλαγή κατάστασης
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Top lightweight notification με auto-dismiss, queue replacement και Esc-to-dismiss

## Ρύθμιση μετάφρασης

Κατά την εκτέλεση `webc tran` ή τη μεταβίβαση `--tran` σε build команда, μεταφράζει `.nt` εγγραφές και документация μέσω [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Παράδειγμα `i18n.nt` στη ρίζα του repo:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Wildcard директории для σκαναρίσματος και μετάφρασης
- `from`: Κώδικας πηγής γλώσσας
- `to`: Λίστα κωδικών σκόπευσης γλώσσας· κατά παράλειψη, μεταφράζει προς όλους τους built-in σκόπευσης γλώσσας του εργαλείου

Για API документация υπο-пакетов και πλήρη λίστα CLI παραμέτρων, δείτε τα [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) документация.
