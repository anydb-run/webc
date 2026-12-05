# @webc.site/rsbuild

Ενοποιημένο σύνολο προσθηκών [Rsbuild](https://rsbuild.dev/) και διαμεσολαβητικού λογισμικού διακομιστή ανάπτυξης για διατρήματη (Web & [Lynx](https://lynxjs.org/)) διαμόρφωση.

Ευθύνεται για τη σύνδεση της μεταγλώττισης Stylus και του ελέγχου περιορισμών ύφους μεταξύ συνιστωσών, την αναγραφή σε πραγματικό χρόνο των μακροεντολών `$i18n`, την παροχή διεπαφής αιτημάτων πακέτων γλώσσας και θερμής αναζωογόνησης κατά την ανάπτυξη, καθώς και διεπαφής ευρετηρίου πόρων για τη σελίδα επίδειξης συνιστωσών.

## Χρήση

Το παράδειγμα προέρχεται από το [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Δημιουργία διαμόρφωσης Web Rsbuild με διαμεσολαβητικό ανάπτυξης σελίδας επίδειξης
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Δημιουργία διαμόρφωσης Lynx Rsbuild με κανάλι επαναφόρτωσης SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Επαλήευση κανόνων ύφους συνιστωσών (απαγορεύεται δια-συνιστωματικό @import σε αρχεία _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Διεπαφές

### rsbuildConf

`await rsbuildConf(opts)` παράγει πλήρες αντικείμενο διαμόρφωσης Rsbuild:

- Κοινές επιλογές: `cwd`, `target` (`'web'` ή `'lynx'`), `entry`, `out_dir` (προεπιλογή `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Επιλογές αποκλειστικά για Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Όταν επιλεγεί `target: 'lynx'`, φορτώνεται το [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), τα `@webc.site/web`, `clip.js` και `scroll.js` ανακατευθύνονται αυτόματα στις αντίστοιχες υλοποιήσεις του [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) και ρυθμίζεται η στρατηγική διαχωρισμού `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` και η μόνιμη διαδρομή ροής συμβάντων `I18N_WATCH_PATH` (`'/_i18n_watch'`) εξάγονται από την προεπιλεγμένη είσοδο:

- Εκτελεί `stylCheck` πριν από τη μετατροπή `.styl`
- Κατά τη μετατροπή `.js` που περιέχει `$i18n`, εντοπίζει προς τα πάνω το αρχείο `i18n/<from_lang>/_.nt` της συνιστώσας και καλεί το `i18nTransform`
- Ο διακομιστής ανάπτυξης διαθέτει ενσωματωμένη διεπαφή μεταγλώττισης κατ' απαίτηση `/_i18n/<comp_key>/<lang>.js` και SSE αποστολές παρακολούθησης αρχείων `.nt`

### stylCheck και stylCompile

Εισαγωγή από `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: ελέγχει αν κάποιο αρχείο που λήγει σε `/_.styl` περιέχει κανόνες `@import`· σε δια-συνιστωματική αναφορά ρίχνει δομημένο σφάλμα και υποδεικνύει εισαγωγή στο `_.js`
- `stylCompile(code, file_path, compress = false)`: εκτελεί πρώτα το `stylCheck` και στη συνέχεια μεταγλωττίζει σε καθαρή συμβολοσειρά CSS μέσω [Stylus](https://stylus-lang.com/)

### pluginLynxReload και lanIpFind

Εισαγωγή από `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: καταχωρεί το σημείο εισόδου SSE `RELOAD_PATH` (`'/_webc_reload'`)· μετά από κάθε επιτυχημένη επαύξηση Lynx αποστέλλει `data: reload` στον υποδοχέα πελάτη
- `lanIpFind()`: επιστρέφει την πρώτη μη βρόχια διεύθυνση IPv4 τοπικού δικτύου του υπολογιστή, ώστε κινητές συσκευές να σκανάρουν QR ή να πληκτρολογούν τη διεύθυνση αποσφαλμάτωσης

### Εργαλεία και πρόσθετα σελίδας επίδειξης

Εισαγωγή από `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: στη λειτουργία ανάπτυξης σελίδας επίδειξης παρεμβαίνει στις διαδρομές `/ls/<lang>.json` και `/doc/<Comp>/<lang>.md` για δυναμική επιστροφή καταλόγου συνιστωσών και τεκμηρίωσης
- Βοηθητικές εξαγωγές: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
