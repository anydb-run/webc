# @webc.site/compile

JS wird mit OXC geparst, Import-Bindings werden mit eslint-scope identifiziert, und MagicString wird zur Umformung des Quellcodes und zur Erzeugung von Source Maps verwendet.

Führt drei zentrale Kompilierungsaufgaben aus: Umschreiben von `$i18n`-Aufrufen innerhalb von Komponenten, Validieren und Paketieren von `.nt`-Übersetzungseinträgen zu kompakten Sprachpaketen sowie Scannen relativer und von Drittanbietern stammender Paketabhängigkeiten im Quellcode.

## Verwendung

Die Demonstration stammt aus [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'Hallo, '],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## Schnittstelle

### i18nFile

Aus `@webc.site/compile` importieren. Der Compiler erkennt `$i18n`, das relativ aus `$i18n/_.js` importiert wird, und unterstützt Import-Aliasnamen. Gleichnamige Parameter oder lokale Variablen in inneren Funktionen bleiben unverändert. Makros können nur direkt aufgerufen werden und akzeptieren eine Pfeilfunktion. Die Zuweisung eines Makros an eine andere Variable, die Übergabe mehrerer Argumente oder die Verwendung von Destructuring-Parametern löst `ERR_MACRO_ARG` aus. Parameternamen müssen im Quellwörterbuch vorhanden sein.

- Bei `i18nFile(code, file_path, root, from_lang, options)` ist `code` der Modulquellcode, `file_path` der absolute Pfad des Moduls, `root` das Stammverzeichnis der Komponente und `from_lang` die Ausgangssprache. `options` enthält `mode`, `manifest` und `demo_manifest`; `mode` kann `dev`, `prod` oder `comp` sein, wobei die beiden letztgenannten von `compileNt` erzeugte Manifeste sind. Ohne importierte Makros wird `undefined` zurückgegeben, wobei der Aufrufer den Originaltext beibehält. Nach einem Makrotreffer wird `{ code, map }` zurückgegeben; im Modus `comp` für eigenständige Komponenten wird keine Source Map erzeugt, und `map` ist `null`.
- Der Compiler sucht vom aktuellen Modul aus nach oben nach dem Quellwörterbuch, bis `demo/` oder das Projektstammverzeichnis erreicht ist. Komponenteneinstiege und Hilfsmodule in Unterverzeichnissen folgen derselben Regel.
- Im Entwicklungsmodus `dev` werden Schlüsselnamen direkt anhand des Quellwörterbuchs validiert, nach Schlüsselnamen destrukturiert und `i18nDev` automatisch aus `$i18n/dev.js` importiert. Hot Updates können die Reihenfolge der Einträge anpassen. `devLangCode` kompiliert nur die angeforderte Komponente und Sprache.
- Produktions-Callbacks werden anhand der numerischen Indizes des Quellwörterbuchs destrukturiert. Wenn `copy` den Index 0 und `failed` den Index 2 hat, wird der Callback `(failed, copy) => …` zu `({2:failed,0:copy}) => …` kompiliert.
- Der Produktionsmodus `prod` erzeugt aus `manifest` `i18nReg` und aus `demo_manifest` für Online-Demos `i18nDemo`. Der Modus `comp` für eigenständige Komponenten verwendet `i18nComp(import.meta.url, …)`, um das eigene Sprachpaket der Komponente zu lokalisieren.

Aus `@webc.site/compile/intl/compile.js` importierte Hilfsfunktion zur Sprachkompilierung:

- `devLangCode(comp_dir, from_lang, lang)`: Liest das Quellwörterbuch der Komponente und die Einträge der angegebenen Sprache und gibt den Modulcode des Sprachpakets im Entwicklungsmodus zurück. Fehlt die Zielsprache, wird auf die Ausgangssprache zurückgegriffen.
- `compRead(dir, from_lang)`: Liest alle Sprachen der Komponente und gibt `{ keys, lang_li, fb_li, lang_map }` zurück; ohne Quellwörterbuch wird `undefined` zurückgegeben. `keys` ist die Zuordnung von Schlüsselnamen zu numerischen Indizes, `lang_map` die Zuordnung von Sprachen zu Wörterbuchobjekten.

### Veröffentlichung eigenständiger Komponenten

`webc dl` liest direkt die eigenen Wörterbücher der einzelnen Komponenten und verwendet `compAssets` zur Generierung der Sprachpakete wieder, wodurch rekursive Scans und das Einbeziehen von Einträgen aus Unterverzeichnissen vermieden werden.

Aus `@webc.site/compile/pub.js` wird `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` importiert. `code` ist der Quellcode des zu veröffentlichenden Moduls, `comp` der Komponentenname; bei Auslassung wird der Code als gemeinsamer Block behandelt. `min_css` ist der Stylesheet-Text, der in den Aufruf von `cssLoad` eingefügt wird, und `svg_hash_li` ist die Liste der Hashes gemeinsamer SVG-Dateien, die am Modulanfang importiert werden müssen. Die Funktion gibt den umgeschriebenen Quellcode als Zeichenkette zurück: Sie schreibt relative Pfade der Download-Version in CDN-Pfade um, injiziert CSS und gemeinsame SVG-Dateien und richtet den importierten Aufruf von `i18nComp` auf `./i18n/<comp>/` aus.

Die globale Standardkonfiguration einer Komponente liegt in `default.js` im selben Verzeichnis. `webc dl` bewahrt den editierbaren Quellcode auf und sammelt dessen Abhängigkeiten; `webc pub` veröffentlicht den Einstiegspunkt als `Komponentenname.default.js` und schreibt dabei relative Importe auf `./_.js` und andere Komponenten entsprechend um.

### Datei- und Typwerkzeuge

Aus `@webc.site/compile/fs.js` importieren:

- `posNorm(path_str)`: Vereinheitlicht die Umwandlung in einen POSIX-Pfad mit Vorwärtsschrägstrichen; ein leerer String ergibt `'.'`.
- `realDir(path_str)`: Gibt den normalisierten realen Verzeichnispfad nach Auflösung symbolischer Links zurück; wenn der Pfad nicht existiert, wird der aufgelöste absolute Pfad zurückgegeben.
- `isDir(path_str)`: Prüft, ob der Pfad existiert und ein Verzeichnis ist.
- `isPathIn(parent, child)`: Prüft, ob `child` innerhalb von `parent` liegt oder mit `parent` identisch ist.
- `dirClean(dir)`: Löscht das Verzeichnis rekursiv und erstellt anschließend ein leeres Verzeichnis neu.
- `fileCopy(src, dst)`: Erstellt das übergeordnete Zielverzeichnis und kopiert die Datei.
- `sha(input, len = 12, enc = 'base64url')`: Berechnet einen abgeschnittenen SHA-256-Digest.
- `csvSplit(li = [])`: Zerlegt eine kommagetrennte Parameterliste und entfernt Duplikate sowie leere Einträge.
- `pkgVerRead(dir, fallback = '0.1.0')`: Liest die Versionsnummer aus `package.json` im Zielverzeichnis.

Aus `@webc.site/compile/escape.js` werden `attrEsc(val)`, `htmlEsc(val)` und `xmlEsc(val)` importiert; sie dienen jeweils zum Escapen von Attributwerten, HTML-Texten und XML-Texten. Alle drei escapen `&`, `<`, `>` und `"`; die beiden letzteren escapen einfache Anführungszeichen zu `&#39;` bzw. `&apos;`.

Aus `@webc.site/compile/type.js` werden die Typprüfungsfunktionen `isStr(val)`, `isArr(val)`, `isBuf(val)`, `isU8(val)` und `isObj(val)` importiert. Sie bestimmen den Basistyp anhand des Konstruktors und verwenden weder `typeof` noch Prüfungen über Realm-Grenzen hinweg.

### Scan- und AST-Werkzeuge

Aus `@webc.site/compile/scan.js` wird importiert:

- `dirSubList(dir)`: Gibt eine nach Namen sortierte Liste der Unterverzeichnisnamen im Verzeichnis zurück; Einträge, die mit einem Punkt beginnen, werden ignoriert.
- `walkFiles(dir, skip_name = '')`: Gibt rekursiv alle Dateipfade im Verzeichnis zurück; ein Eintrag auf oberster Ebene mit dem Namen `skip_name` kann übersprungen werden.
- `compScan(ui_root)`: Scannt Komponentenverzeichnisse, die `_.js` oder `_.styl` enthalten, und gibt eine Liste der Form `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` zurück.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: Führt die Sprachcodes aus Komponenten- und zusätzlichen Verzeichnissen zusammen und gibt eine sortierte, deduplizierte Liste zurück. Für `comp_li` können bestehende Ergebnisse von `compScan` wiederverwendet werden.

Import aus `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: Analysiert ESM mit oxc und gibt das Programm-AST zurück. Bei Syntaxfehlern wird `[ERR_MACRO_ARG, file_path, message]` ausgelöst.
- `astVisit(program, handlers)`: Durchläuft das AST mit einem oxc-`Visitor`. `handlers` verwendet Knotentypen als Schlüssel.

### compileNt

Import von `compileNt` und `checkNt` aus `@webc.site/compile/nt.js`. Die Verzeichnisliste wird als erster Parameter übergeben. Jeder Aufruf liest die Konfiguration eigenständig und ermöglicht parallele Kompilierung.

`await compileNt(dir_li, options)` scannt die Einträge unter `i18n/<Sprache>/_.nt` in den angegebenen Verzeichnissen und kompiliert sie über [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) und [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) zu Sprachpaketen:

- `options` kann weggelassen werden. `cwd` entspricht standardmäßig dem aktuellen Arbeitsverzeichnis, `from_lang` standardmäßig `zh`, `mode` standardmäßig `prod`, `suffix` standardmäßig `.js`.
- Standardmäßig werden Demos übersprungen. Mit `include_demo: true` werden Demos einbezogen, mit `demo_only: true` werden ausschließlich Demos kompiliert. Bei reiner Demo-Kompilierung ist ein fehlendes Demo-Wörterbuch zulässig; es werden eine leere Manifestliste und eine leere Ressourcenliste zurückgegeben. In anderen Modi wird ein Fehler gemeldet, wenn das Quellwörterbuch nicht gefunden wird.
- Ausgegeben werden ESM-Module mit bedarfsweise eingebautem HTML-Escaping. Jeder `manifest`-Eintrag enthält die Komponentennummer `id`, die Zuordnung von Schlüsselnamen zu Indizes `keys` und die Sprachliste `lang_li`. Das Wörterbuch behält alle Schlüssel der Ausgangssprache und ordnet sie in der Reihenfolge der Quelldateien an.
- `dev` gibt pro Komponente ein Schlüsselnamen-Objekt aus und unterstützt das Einfügen und Neuanordnen von Einträgen bei Hot-Updates. `comp` gibt für eigenständige Komponenten und die Online-Demo ein nach Indizes gelesenes Array aus. Bei beiden lautet der Dateipfad `<comp_key>/<lang>.js`.
- `prod` fasst die Hauptkomponenten-Arrays nach Sprache zusammen und verwendet die ersten 12 Zeichen der SHA-256-Hash-Base64url-Kodierung als Dateinamen; fehlende Einträge werden automatisch mit Werten aus der Ausgangssprache aufgefüllt und in `diag_li` vermerkt
- Gibt `{ manifest, asset_li, diag_li }` zurück

### checkNt

`await checkNt(dir_li, cwd, from_lang)` prüft die Komponenten- und Demo-Wörterbücher. Wird das Arbeitsverzeichnis weggelassen, wird das aktuelle Verzeichnis verwendet. Wird die Quell-Sprache weggelassen, werden alle Sprachen geprüft, andernfalls nur die angegebene.

- Erzwingen, dass in jedem Sprachverzeichnis höchstens eine `_.nt`-Datei vorhanden ist, die Schlüsselnamen den Bezeichnerregeln entsprechen und die Werte ausschließlich Strings oder String-Arrays sind; zudem die Gültigkeit der Variablenplätze von [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) überprüfen

### Abhängigkeiten scannen und prüfen

Importiert aus `@webc.site/compile/deps.js`:

- `pkgNameOf(spec)`: Extrahiert den Paketnamen aus einem Modulbezeichner. Scoped-Pakete behalten die Form `@scope/name` bei.
- `importScan(code, file_path = 'input.js')`: Analysiert statische `import`-Anweisungen sowie dynamische `import()`-Aufrufe als Literale und gibt `{ rel_li, pkg_li }` zurück. Duplikate werden automatisch entfernt und die integrierten Protokolle `node:` sowie `bun:` herausgefiltert
- `bareImportFind(out_dir, skip_name = '', allow_set = null)`: Scannt die Build-Artefakte `.js` rekursiv und gibt das erste `[rel, pkg_li]` zurück, das noch einen unverarbeiteten npm-Paketimport enthält. Sind alle beseitigt, wird `null` zurückgegeben. `skip_name` überspringt Top-Level-Einträge mit dem angegebenen Namen; Paketnamen in `allow_set` werden nicht als Restbestand gewertet.
- `bareImportAssert(out_dir, err_code, skip_name = '', allow_set = null)`: Ruft `bareImportFind` auf und löst bei festgestellten Restbestand `[err_code, message]` aus.

### SVG-Ressourcen-Werkzeuge

- `@webc.site/compile/svgDataUrl.js` exportiert standardmäßig `svgDataUrl(source)`: Komprimiert Leerzeichen und Anführungszeichen in einfachen SVGs und liefert eine direkt in CSS verwendbare `data:image/svg+xml,`-URL. Bei Vorliegen von Text, CDATA oder gemischten Anführungszeichen bleibt die ursprüngliche Struktur erhalten.
- `@webc.site/compile/svgShare.js` exportiert standardmäßig `svgShare(css_map, share)`: `css_map` ist eine Zuordnung von Ressourcenschlüsseln zu CSS-Texten. `share(hash, definition, owner_set)` erhält den Hash einer gemeinsam genutzten SVG-Definition, die Definition der Variable `--w_<hash>` sowie die Menge der zugehörigen Ressourcenschlüssel. Wird eine einzelne Ressource mehrfach verwendet, verbleibt die Definition im eigenen Stylesheet; von mehreren Ressourcen gemeinsam genutzte Definitionen werden an den Callback übergeben. Die Funktion modifiziert `css_map` in-place.

### Fehlercodes und Konstanten

Import aus `@webc.site/compile/const.js`:

- Numerische Fehlercodes: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Modus-Konstanten: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
