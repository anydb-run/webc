# @webc.site/compile

Una libreria di strumenti per la compilazione front-end basata su [oxc-parser](https://www.npmjs.com/package/oxc-parser) e [magic-string](https://www.npmjs.com/package/magic-string).

Svolge tre compiti principali di compilazione: riscrive le chiamate a `$i18n` all'interno dei componenti, convalida e impacchetta le voci di traduzione `.nt` in pacchetti linguistici compatti, e scansiona le dipendenze da pacchetti relativi e di terze parti nel codice sorgente.

## Utilizzo

Un esempio è disponibile in [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '@webc.site/web'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// Converte le funzioni di callback di $i18n in accessi tramite indici di array in ambiente di produzione e genera una source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Estrae i percorsi dei moduli relativi e i nomi dei pacchetti npm di terze parti dal codice sorgente
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Convalida e costruisce separatamente i pacchetti linguistici Web ESM e Lynx JSON
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Ciao, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## Interfaccia

### i18nTransform

Esportato dall'entry point predefinito di `@webc.site/compile`, con firma `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`：

- Sostituire l'importazione e la chiamata di `$i18n` da `@webc.site/i18n` con `i18nReg` (modalità produzione) o `i18nDev` (modalità sviluppo)
- La callback di validazione deve essere una funzione freccia e i suoi parametri formali devono essere tutti identificatori puri; le referenze ai parametri non mascherati vengono riscritte in modo sicuro all'interno della catena di scope (è supportata l'estensione per le proprietà in notazione abbreviata degli oggetti, ad esempio `{ hello }` -> `{ hello: _l[0] }`)
- Restituisce `{ code, map, changed }`; se `$i18n` non è coinvolto, restituisce `changed: false` così com'è.

### Conversione e impacchettamento di componenti indipendenti

Esportato dall'entry point predefinito di `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`：Riscrivere `$i18n(...)` in una chiamata ESM runtime indipendente a `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`：Riscrive i relativi import `cssLoad` e `../` del prodotto del primo passo nella struttura della directory di pubblicazione, inietta il CSS compresso e le referenze univoche a `./svg/<hash>.js`, e reindirizza `./i18n/<comp>/`

### Strumenti per i percorsi dei file

Importa da `@webc.site/compile/fs.js`:

- `posNorm(path_str)`：converte uniformemente in un percorso con barre oblique POSIX:
- `realDir(path_str)`：risolve e normalizza il percorso della directory reale dopo la risoluzione dei collegamenti simbolici:
- `isDir(path_str)`：verifica se il percorso esiste ed è una directory:

### compileNt

Importare da `@webc.site/compile/nt.js`, scansionare le voci `i18n/<lingua>/_.nt` nella directory specificata e compilarle in pacchetti linguistici tramite [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) e [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Accetta la configurazione `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Supporta `target: 'web'`（produce array ESM di esportazione predefinita e moduli a funzione freccia, con escaping HTML minimale integrato on demand）e `target: 'lynx'`（produce array di frammenti JSON compatti）
- In modalità sviluppo, genera un singolo pacchetto di componenti secondo il formato `<comp_key>/<lang>.js`; in modalità produzione, aggrega tutti i componenti per lingua e utilizza i primi 12 caratteri del digest SHA-256 codificati in base64url come nome file. Le voci mancanti vengono automaticamente riempite con la lingua di origine tramite fallback e registrate in `diag_li`.
- Restituisce `{ manifest, asset_li, diag_li }`

### checkNt

Importare da `@webc.site/compile/nt.js` per eseguire la preverifica della struttura statica e della sintassi:

- Accettare la configurazione `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Imporre che all'interno della directory di ogni lingua esista al massimo un unico file `_.nt`, che i nomi delle chiavi rispettino le norme per gli identificatori e che i valori siano limitati a stringhe o array di stringhe, oltre a verificare la validità degli slot per variabili di [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

Importare da `@webc.site/compile/deps.js` e utilizzare `importScan(code, file_path = 'input.js')` per analizzare gli `import` statici e gli `import()` dinamici letterali:

- Restituire `{ rel_li, pkg_li }`, eliminando automaticamente i duplicati e filtrando i protocolli integrati `node:` e `bun:`, per consentire a `webc add` di analizzare ricorsivamente le dipendenze dei componenti e raccogliere i nomi dei pacchetti

### Codici di errore e costanti

Importare da `@webc.site/compile/const.js`:

- Codici di errore numerici: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Costanti per modalità e target: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
