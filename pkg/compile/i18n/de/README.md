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
  "import { $txt } from '../dom/_.js'\n" +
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

// Web-ESM-Sprachpakete validieren und erstellen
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

### Tools und Versionen einlesen

Aus `@webc.site/compile/fs.js` importieren:

- `posNorm(path_str)`: Pfad einheitlich in POSIX-Format mit Schrägstrichen umwandeln
- `realDir(path_str)`: Realen Verzeichnispfad nach Auflösung von symbolischen Links normalisieren
- `isDir(path_str)`: Prüfen, ob der Pfad existiert und ein Verzeichnis ist
- `sha(input, len = 12, enc = 'base64url')`: Berechnet einen abgeschnittenen SHA-256-Hash
- `csvSplit(li)`: Teilt eine durch Kommas getrennte Liste auf und entfernt Duplikate sowie leere Einträge
- `pkgVerRead(dir, fallback = '0.1.0')`: Liest die Versionsnummer aus der `package.json` im angegebenen Verzeichnis

### compileNt

Aus `@webc.site/compile/nt.js` importieren, die Einträge in `i18n/<Sprache>/_.nt` im angegebenen Verzeichnis scannen und mit [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) sowie [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) zu Sprachpaketen kompilieren:

- Akzeptiert die Konfiguration `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Gibt standardmäßig ein ESM-Array und ein Modul mit Arrow-Funktionen aus; bei Bedarf wird eine minimale HTML-Escaping-Funktion eingebettet. Jeder `manifest`-Eintrag erfasst zusätzlich `lang_li`
- Im Entwicklungsmodus oder bei `demo_only` werden unabhängige Komponenten/Demo-Pakete unter `<comp_key>/<lang>.js` ausgegeben. Im Produktionsmodus werden die Hauptkomponenten nach Sprache zusammengefasst und die ersten 12 Zeichen des SHA-256-Hashes als base64url-Dateiname verwendet. Fehlende Einträge werden automatisch mit der Ursprungssprache aufgefüllt und in `diag_li` vermerkt
- Gibt `{ manifest, asset_li, diag_li }` zurück

### checkNt

Aus `@webc.site/compile/nt.js` importieren und die statische Struktur sowie die Syntax vorab prüfen:

- Konfiguration `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` akzeptieren
- Erzwingen, dass in jedem Sprachverzeichnis höchstens eine `_.nt`-Datei vorhanden ist, die Schlüsselnamen den Bezeichnerregeln entsprechen und die Werte ausschließlich Strings oder String-Arrays sind; zudem die Gültigkeit der Variablenplätze von [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) überprüfen

### Abhängigkeiten scannen und prüfen

Importiert aus `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: Analysiert statische `import`-Anweisungen sowie dynamische `import()`-Aufrufe als Literale und gibt `{ rel_li, pkg_li }` zurück. Duplikate werden automatisch entfernt und die integrierten Protokolle `node:` sowie `bun:` herausgefiltert
- `bareImportFind(out_dir, skip_name = '')`: Scannt rekursiv die erzeugten `.js`-Dateien und gibt die erste gefundene `[rel, pkg_li]` zurück, bei der noch unqualifizierte npm-Pakete importiert werden (gibt `null` zurück, wenn alle eliminiert sind)

### Fehlercodes und Konstanten

Import aus `@webc.site/compile/const.js`:

- Numerische Fehlercodes: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Modus-Konstanten: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
