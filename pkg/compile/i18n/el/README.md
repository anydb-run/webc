# @webc.site/compile

Βιβλιοθήκη εργαλείων μεταγλωττιστικού για το frontend, βασισμένη στα [oxc-parser](https://www.npmjs.com/package/oxc-parser) και [magic-string](https://www.npmjs.com/package/magic-string).

Εκτελεί τρεις βασικές εργασίες μεταγλωττισμού: επαναδιατυπώνει τις κλήσεις `$i18n` εντός των components, επαληθεύει και συσκευάζει τις μεταφραστικές εγγραφές `.nt` σε συμπαγή πακέτα γλώσσας, καθώς και σαρώνει τις σχετικές και εξωτερικές εξαρτήσεις πακέτων στον πηγαίο κώδικα.

## Χρήση

Το παράδειγμα προέρχεται από το [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '../dom/_.js'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// Μετατρέπει τις συναρτήσεις callback `$i18n` σε προσβάσεις δείκτη πίνακα για παραγωγή και δημιουργεί source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Εξαγάγει τις σχετικές διαδρομές μονάδων και τα ονόματα εξωτερικών πακέτων npm από τον πηγαίο κώδικα
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Επαλήθευση και δημιουργία πακέτου γλώσσας Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Γεια σου, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
    dir_li: ['ui'],
    cwd: work_dir,
    from_lang: 'zh'
  })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## Διεπαφές

### i18nTransform

Εξαγόμενο από το προεπιλεγμένο σημείο εισόδου του `@webc.site/compile`, με υπογραφή `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Αντικαθιστά τις εισαγωγές και κλήσεις `$i18n` από το `@webc.site/i18n` με `i18nReg` (λειτουργία παραγωγής) ή `i18nDev` (λειτουργία ανάπτυξης)
- Επαληθεύει ότι η callback πρέπει να είναι συνάρτηση βέλους και ότι όλες οι παραμέτροι είναι απλοί αναγνωριστές, ενώ αναδιατυπώνει με ασφάλεια τις αναφορές παραμέτρων που δεν έχουν καλυφθεί μέσα στην αλυσίδα κλίμακας (υποστηρίζει σύντομες ιδιότητες αντικειμένων όπως `{ hello }` -> `{ hello: _l[0] }`)
- Επιστρέφει `{ code, map, changed }`; αν δεν εμπλέκεται το `$i18n`, επιστρέφει όπως είναι με `changed: false`

### Μετατροπή και συσκευασία ανεξάρτητων components

Εξαγόμενο επίσης από το προεπιλεγμένο σημείο εισόδου του `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: Επαναδιατυπώνει το `$i18n(...)` σε ανεξάρτητη κλήση ESM σε χρόνο εκτέλεσης `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: Μετατρέπει τις εισαγωγές `cssLoad` και τις σχετικές εισαγωγές `../` του προϊόντος του πρώτου βήματος σε δομή καταλόγου δημοσίευσης, ενσωματώνει συμπιεσμένο CSS και αναφορές `./svg/<hash>.js` χωρίς διπλότυπα, ενώ ανακατευθύνει το `./i18n/<comp>/`

### Ανάγνωση εργαλείων και εκδόσεων

Εισαγωγή από το `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Μετατρέπει ομοιόμορφα τη διαδρομή σε μορφή POSIX με ευθείες κλίσεις
- `realDir(path_str)`: Επαναφέρει σε κανονική μορφή τη διαδρομή του πραγματικού καταλόγου μετά την επίλυση συμβολικών συνδέσμων
- `isDir(path_str)`: Ελέγχει αν η διαδρομή υπάρχει και είναι κατάλογος
- `sha(input, len = 12, enc = 'base64url')`: Υπολογισμός περικομμένου αποτυπώματος SHA-256
- `csvSplit(li)`: Διαχωρισμός λίστας παραμέτρων με κόμματα, με αφαίρεση διπλοτυπών και κενών τιμών
- `pkgVerRead(dir, fallback = '0.1.0')`: Ανάγνωση αριθμού έκδοσης από το `package.json` στον καθορισμένο κατάλογο

### compileNt

Εισαγωγή από το `@webc.site/compile/nt.js`: Σαρώνει τις εγγραφές `i18n/<γλώσσα>/_.nt` στον καθορισμένο κατάλογο και δημιουργεί πακέτα γλώσσας μέσω των [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) και [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Αποδέχεται διαμόρφωση `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Εξάγουν ως προεπιλεγμένη εξαγωγή ESM πίνακες και συναρτήσεις βέλους, ενσωματώνοντας κατ' αίτημα ελάχιστη μετατροπή HTML· κάθε καταχώριση `manifest` καταγράφει ταυτόχρονα και το `lang_li`
- Σε λειτουργία ανάπτυξης ή `demo_only` εξάγονται ξεχωριστά πακέτα στοιχείων/επίδειξης ως `<comp_key>/<lang>.js`· σε λειτουργία παραγωγής συγκεντρώνονται τα κύρια στοιχεία ανά γλώσσα, χρησιμοποιώντας τα πρώτα 12 ψηφία SHA-256 σε base64url ως όνομα αρχείου· οι λείπουσες καταχωρήσεις συμπληρώνονται αυτόματα με επαναφορά στη γλώσσα προέλευσης και καταγράφονται στο `diag_li`
- Επιστρέφει `{ manifest, asset_li, diag_li }`

### checkNt

Εισαγωγή από το `@webc.site/compile/nt.js`: Εκτελεί προκαταρκτικό έλεγχο στατικής δομής και σύνταξης:

- Δέχεται τη διαμόρφωση `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Επιβάλλει να υπάρχει το πολύ ένα αρχείο `_.nt` σε κάθε κατάλογο γλώσσας, τα ονόματα των κλειδιών να συμμορφώνονται με τους κανόνες αναγνωριστών και οι τιμές να περιορίζονται σε συμβολοσειρές ή πίνακες συμβολοσειρών, ενώ επαληθεύει επίσης τη νομιμότητα των θέσεων μεταβλητών του [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Σάρωση και έλεγχος εξαρτήσεων

Εισαγωγή από `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: Ανάλυση στατικών `import` και δυναμικών `import()` ως literals, επιστρέφει `{ rel_li, pkg_li }`, με αυτόματη αφαίρεση διπλοτυπών και φιλτράρισμα των ενσωματωμένων πρωτοκόλλων `node:` και `bun:`
- `bareImportFind(out_dir, skip_name = '')`: Αναδρομική σάρωση αρχείων `.js` του κατασκευασμένου αποτελέσματος, επιστρέφει το πρώτο `[rel, pkg_li]` που περιέχει ακόμη εισαγωγή γυμνού πακέτου npm (επιστρέφει `null` αν όλα έχουν εξαλειφθεί)

### Κωδικοί σφάλματος και σταθερές

Εισαγωγή από το `@webc.site/compile/const.js`:

- Αριθμητικοί κωδικοί σφάλματος: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Σταθερές λειτουργίας: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
