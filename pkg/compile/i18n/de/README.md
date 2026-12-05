# @webc.site/compile

Ein Frontend-Toolset für die Kompilierungsphase, basierend auf [oxc-parser](https://www.npmjs.com/package/oxc-parser) und [magic-string](https://www.npmjs.com/package/magic-string).

Führt drei zentrale Kompilierungsaufgaben aus: Umschreiben von `$i18n`-Aufrufen innerhalb von Komponenten, Validieren und Paketieren von `.nt`-Übersetzungseinträgen zu kompakten Sprachpaketen sowie Scannen relativer und von Drittanbietern stammender Paketabhängigkeiten im Quellcode.

## Verwendung

Die Demonstration stammt aus [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Wandelt `$i18n`-Callback-Funktionen in produktionsreife Array-Zugriffe über und generiert eine Source Map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Extrahiert relative Modulpfade sowie Namen von Drittanbieter-NPM-Paketen aus dem Quellcode
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Validiert und erstellt separat Sprachpakete für Web ESM und Lynx JSON
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Hallo, $[name]\n'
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

## Schnittstelle

### i18nTransform

Aus dem Standard-Eintrag von `@webc.site/compile` exportiert, Signatur `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Ersetzen Sie den Import und Aufruf von `$i18n` aus `@webc.site/i18n` durch `i18nReg` (Produktionsmodus) oder `i18nDev` (Entwicklungsmodus)
- Der Callback für die Validierung muss eine Pfeilfunktion sein, und alle Parameter müssen reine Bezeichner sein. Parameterreferenzen, die im Scopes-Chain nicht überschrieben wurden, werden sicher umgeschrieben (Unterstützung für verkürzte Objekt-Eigenschaften wie `{ hello }` -> `{ hello: _l[0] }`).
- Gibt `{ code, map, changed }` zurück; wenn `$i18n` nicht involviert ist, wird `changed: false` unverändert zurückgegeben.

### Umwandlung zur Paketierung eigenständiger Komponenten

Ebenso wie der Standard-Export aus `@webc.site/compile`:

- Schreibe `$i18n(...)` in einen eigenständigen ESM-Laufzeitaufruf `i18nComp(import.meta.url, ...)` um
- Ändere die im ersten Schritt erzeugten relativen Importe von `cssLoad` und `../` in eine Struktur, die auf dem Veröffentlichungsstammverzeichnis basiert, füge komprimiertes CSS sowie dedizierte Referenzen auf `./svg/<hash>.js` ein und leite `./i18n/<comp>/` um

### Dateipfad-Utilities

Aus `@webc.site/compile/fs.js` importieren:

- `posNorm(path_str)`: Pfad einheitlich in POSIX-Format mit Schrägstrichen umwandeln
- `realDir(path_str)`: Realen Verzeichnispfad nach Auflösung von symbolischen Links normalisieren
- `isDir(path_str)`: Prüfen, ob der Pfad existiert und ein Verzeichnis ist

### compileNt

Aus `@webc.site/compile/nt.js` importieren, die Einträge in `i18n/<Sprache>/_.nt` im angegebenen Verzeichnis scannen und mit [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) sowie [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) zu Sprachpaketen kompilieren:

- Akzeptiere die Konfiguration `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Unterstützt `target: 'web'` (gibt standardmäßig ESM-Arrays und Arrow-Function-Module aus, mit optional integrierter minimaler HTML-Escaping-Funktion) sowie `target: 'lynx'` (gibt kompakte JSON-Fragment-Arrays aus)
- Im Entwicklungsmodus wird pro Komponente eine einzelne Komponentenpaketsdatei im Format `<comp_key>/<lang>.js` ausgegeben; im Produktionsmodus werden alle Komponenten nach Sprache zusammengefasst und der erste 12-stellige Base64url-Code des SHA-256-Hashes als Dateiname verwendet. Fehlende Einträge werden automatisch mit der Ursprungssprache aufgefüllt und in `diag_li` vermerkt.
- Gibt `{ manifest, asset_li, diag_li }` zurück

### checkNt

Aus `@webc.site/compile/nt.js` importieren und die statische Struktur sowie die Syntax vorab prüfen:

- Konfiguration `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` akzeptieren
- Erzwingen, dass in jedem Sprachverzeichnis höchstens eine `_.nt`-Datei vorhanden ist, die Schlüsselnamen den Bezeichnerregeln entsprechen und die Werte ausschließlich Strings oder String-Arrays sind; zudem die Gültigkeit der Variablenplätze von [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) überprüfen

### importScan

Aus `@webc.site/compile/deps.js` importieren und mit `importScan(code, file_path = 'input.js')` statische `import`-Anweisungen sowie dynamische `import()`-Aufrufe in Literalen analysieren:

- Gibt `{ rel_li, pkg_li }` zurück, entfernt automatisch Duplikate und filtert die integrierten Protokolle `node:` und `bun:`; wird für die rekursive Analyse von Komponentenabhängigkeiten und die Sammlung von Paketnamen mit `webc add` verwendet

### Fehlercodes und Konstanten

Import aus `@webc.site/compile/const.js`:

- Numerische Fehlercodes: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Modus- und Zielkonstanten: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
