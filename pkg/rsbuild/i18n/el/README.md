# @webc.site/rsbuild

Πρόσθεση μεταγλώττισης, ελεγκτής ύφους και γεννήτρια κοινής εκκίνησης για το webc με το [Rsbuild](https://rsbuild.dev/).

Ευθύνη για τη σύνδεση της μεταγλώττισης Stylus και του ελέγχου περιορισμών ύφους μεταξύ συνιστωσών, τη μεταγραφή των μακροεντολών `$i18n` στα όρια συνιστώσας/επίδειξης, την παροχή πακέτων γλώσσας κατ' απαίτηση και διεπαφής ζεστής ανανέωσης SSE κατά την ανάπτυξη, καθώς και τη δημιουργία αντιστοιχίσεων διαδρομών εκτέλεσης και κώδικα εκκίνησης.

## Χρήση

Το παράδειγμα προέρχεται από το [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Δημιουργία διαμόρφωσης με προσθήκες μεταγλώττισης Stylus WebC και $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Επαλήευση κανόνων ύφους συνιστωσών (απαγορεύεται δια-συνιστωματικό @import σε αρχεία _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Διεπαφές

### rsbuildConf

Το `rsbuildConf(opts)` δημιουργεί ένα πλήρες αντικείμενο διαμόρφωσης Rsbuild:

- Γενικές επιλογές: `cwd`, `entry`, `out_dir` (προεπιλογή `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Επιλογές εξόδου και σελίδας: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

Το `pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, η διαδρομή ροής συμβάντων `I18N_WATCH_PATH` (`'/_i18n_watch'`) και οι βοηθητικές συναρτήσεις `compDirFind`, `devLangLoad` εξάγονται από την προεπιλεγμένη είσοδο:

- Εκτελεί `stylCheck` πριν από τη μετατροπή `.styl`
- Κατά τη μετατροπή μονάδων `.js` που περιέχουν `$i18n`, εντοπίζει προς τα πάνω το πλησιέστερο `i18n/<from_lang>/_.nt` (με αυτόματο διακοπή στο όριο του καταλόγου `demo/`, ώστε να αποτραπεί η κατά λάθος χρήση όρων της ίδιας της συνιστώσας από αρχεία επίδειξης)
- Σε λειτουργία παραγωγής, οι όροι του κύριου πακέτου διαδίδονται μέσω `manifest` και μεταγλωττίζονται σε `i18nReg`, ενώ οι όροι του πακέτου επίδειξης διαδίδονται μέσω `demo_manifest` και μεταγλωττίζονται σε `i18nComp`· ο διακομιστής ανάπτυξης ενσωματώνει τη διεπαφή μεταγλώττισης κατ' απαίτηση `/_i18n/<comp_key>/<lang>.js` και αποστολή SSE παρακολούθησης αρχείων `.nt`

### boot και runtimeMapBuild

Εισαγωγή από το `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: αναλύει το `@webc.site/i18n` και την πραγματική διαδρομή του ενσωματωμένου εισαγωγέα CSS, επιστρέφοντας ταυτόχρονα το `alias` του Rsbuild και το `dl_map` για την κατασκευή με `dl`
- `i18nBootCode(opts)`: Δημιουργία του κοινού `langConf` και του κώδικα εκκίνησης παρακολούθησης ανάπτυξης `/_i18n_watch`

### stylCheck και stylCompile

Εισαγωγή από `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: ελέγχει αν κάποιο αρχείο που λήγει σε `/_.styl` περιέχει κανόνες `@import`· σε δια-συνιστωματική αναφορά ρίχνει δομημένο σφάλμα και υποδεικνύει εισαγωγή στο `_.js`
- `stylCompile(code, file_path, compress = false)`: εκτελεί πρώτα το `stylCheck` και στη συνέχεια μεταγλωττίζει σε καθαρή συμβολοσειρά CSS μέσω [Stylus](https://stylus-lang.com/)
