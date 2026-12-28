# Isomorphe Pug-Kompilierung und inkrementelle DOM-Aktualisierung

Compiliert Pug-Vorlagen zu serverseitigen HTML-Rendering-Funktionen und browserseitigen feingranularen DOM-Update-Modulen. Die Browser-Artefakte enthalten keinen Pug-Parser und sind nur vom leichtgewichtigen Runtime-Modul abhängig.

## Verwendung

Die Demo stammt aus [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Dieselbe Pug-Vorlage erzeugt sowohl serverseitiges HTML als auch Browser-Inkrementalupdate-Module
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['Komponente', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Schnittstelle

### ssrCompile

`ssrCompile` und `ssrCompileFile` werden aus `@webc.site/pugc/ssr.js` importiert.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompiliert Pug-Quellcode und gibt eine `(...args) => html`-Rendering-Funktion zurück. `filename` dient zur Auflösung relativer `include`-Pfade, `basedir` ist das Basisverzeichnis für Include-Pfade, und `param_li` legt die Parameternamen der Rendering-Funktion fest.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` liest die Vorlagendatei direkt und kompiliert sie; ist `basedir` leer, wird das Verzeichnis der Vorlage verwendet.
- Standardparameter sind `['p', 's', 'c', 'h']`; im Template kann mit `- const [...] = p` auf Seitendaten zugegriffen werden. Dynamischer Text und Attribute werden automatisch maskiert, `!=` gibt rohes HTML aus. Unterstützt werden Tags, Attribute, Bedingungen, `each` und `include`.
- Die generierte Funktion ist ausschließlich von Hilfsfunktionen zur Laufzeit abhängig und lädt das Pug-Modul nicht. Ein Fehlschlag der Template-Analyse wirft `ERR_PUGC_PARSE`, ein vorerst nicht unterstützter Knotentyp wirft `ERR_PUGC_UNSUPPORTED`.

### domCompile

`domCompile` und `domCompileFile` werden aus dem Standard-Einstiegspunkt `@webc.site/pugc` importiert.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kompiliert zu einem eigenständigen ESM-Modulstring. `filename` und `basedir` dienen der Auflösung von `include`, `rt_spec` bestimmt den Modulidentifikator zur Laufzeit und `param_sig` die Parametersignatur der Standard-Exportfunktion des Moduls.
- Der Standard-Export des Moduls lautet `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` ist ein Dokumentfragment, das direkt in die Seite eingefügt werden kann, `node_li` ein statischer Skelettknoten, `patch(...args)` aktualisiert Text, Attribute, Bedingungen und Listen am Ort, und `unmount()` räumt die Kindknoten auf.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` liest die Template-Datei und kompiliert sie. Ist `basedir` leer, wird das Verzeichnis der Template-Datei verwendet.
- Nach der Kompilierung werden Knoten in Listen per Schlüssel wiederverwendet; es gibt kein virtuelles DOM – zur Laufzeit werden nur Hilfsfunktionen importiert.

### pugAstParse und pugFileParse

`pugAstParse` und `pugFileParse` werden aus `@webc.site/pugc/parse.js` importiert.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` analysiert die Quellzeichenkette und entfaltet `include` über `pug-load`. Es liefert die abgeflachte Pug-AST zurück; bei Fehlschlag der Analyse wird `[ERR_PUGC_PARSE, filename, message]` geworfen.
- `pugFileParse(file_path, basedir = '')` liest und analysiert die Template-Datei. Ist `basedir` leer, verwendet `pug-load` das Verzeichnis der Template-Datei.

### Attribute- und Bedingungshilfsmittel

Importiert aus `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: HTML-Escaping für Text und Attributwerte.
- `attrHtml(name, val)`: Erzeugt ein einzelnes HTML-Attributfragment. `null`, `undefined` und `false` liefern einen leeren String, `true` gibt nur den Attributnamen aus, alle anderen Werte werden escappt und in doppelte Anführungszeichen geschrieben.
- `attrParts(attr_li = [], strip_key = false)`: Zerlegt eine `{ name, val }`-Attributliste in statische Fragmente und dynamische Ausdrücke. Liefert `[parts, dynamic_class_li]` zurück und erhält die Attributordnung. `strip_key` überspringt das `key`-Attribut.

`condChain(node)` wird aus `@webc.site/pugc/analyze.js` importiert: Entfaltet verschachtelte Pug-Bedingungsknoten zu `[[test, block], ...]`, wobei der letzte `else`-Zweig einen leeren String als Testausdruck verwendet.

### Laufzeit und Konstanten

- `@webc.site/pugc/rt.js` stellt `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` und `$rmBlock` für die Verwendung in den Kompilierungsergebnissen bereit.
- `$tpl(html)` gibt eine Funktion zum Klonen von Fragmenten zurück, die nach dem Aufruf `[frag, node_li]` liefert. `$f(node)` und `$n(node)` lesen den ersten Kindknoten und den nächsten Geschwisterknoten. `$t(node, val)` aktualisiert den Text, `$a(el, key, val)` aktualisiert Attribute, `$cls(...parts)` führt Klassennamen zusammen, `$c(el, val)` setzt `className` und `$h(el, html)` setzt vertrauenswürdiges HTML.
- `$if(anchor, branch_li)` gibt `[update, unmount]` zurück, `update(index, arg_li)` schaltet an der ursprünglichen Position um und wiederverwendet bedingte Zweige, jeder Eintrag in `branch_li` ist eine Funktion, die eine Renderinstanz zurückgibt. `$each(anchor, itemMake, keyFn)` gibt `[update, unmount]` zurück, `update(list, outer_li)` wiederverwendet Listenelemente anhand des Schlüssels, bei Auslassung von `keyFn(item, index)` wird der Index verwendet. `$rmBlock(node_li, un_li)` führt die Bereinigungsfunktionen nacheinander aus und entfernt die Knotenliste.
- `@webc.site/pugc/const.js` exportiert `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` und `VOID_TAG_SET`.
- Die Op-Codes `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) und `OP_EACH` (6) werden zur Übermittlung der Zwischenrepräsentation zwischen `analyze.js` und `dom.js` verwendet.
