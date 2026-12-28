# @webc.site/compile

Gebruik OXC om JS te parsen, eslint-scope om geïmporteerde bindings te identificeren en MagicString om de broncode te herschrijven en sourcemaps te genereren.

Voltooiert drie kerncompilatietaken: het herschrijven van `$i18n`-oprops binnen componenten, het valideren en verpakken van `.nt`-vertalingstermen naar compacte talenpakketten, en het scannen van broncode naar relatieve en derdenpakket-afhankelijkheden.

## Gebruik

Voorbeeld uit [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'Hallo,'],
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

## API

### i18nFile

Geïmporteerd vanuit `@webc.site/compile`. De compiler herkent `$i18n` dat relatief wordt geïmporteerd vanuit `$i18n/_.js` en ondersteunt importaliassen. Parameters of lokale variabelen met dezelfde naam in een geneste functie blijven ongewijzigd. Macro's kunnen alleen direct worden aangeroepen en accepteren één pijlfunctie. Het toewijzen van een macro aan een andere variabele, het doorgeven van meerdere argumenten of het gebruiken van destructuring in parameters activeert `ERR_MACRO_ARG`. De parameternamen moeten in de bronwoordenlijst voorkomen.

- In `i18nFile(code, file_path, root, from_lang, options)` is `code` de broncode van het modulebestand, `file_path` het absolute pad van het modulebestand, `root` de rootmap van de component en `from_lang` de brontaal. `options` bevat `mode`, `manifest` en `demo_manifest`. `mode` kan `dev`, `prod` of `comp` zijn; de laatste twee zijn de manifesten die door `compileNt` worden gegenereerd. Als er geen macro's zijn geïmporteerd, wordt `undefined` geretourneerd en behoudt de aanroeper de originele tekst. Na het vinden van een macro wordt `{ code, map }` geretourneerd. In de onafhankelijke-componentmodus `comp` worden geen sourcemaps gegenereerd, dus is `map` `null`.
- De compiler zoekt vanaf het huidige modulebestand omhoog naar de bronwoordenlijst, tot aan `demo/` of de projectrootmap. De instappunten van componenten en hulpmodulebestanden in submappen volgen dezelfde regel.
- In de ontwikkelmodus `dev` worden sleutelnamen direct gevalideerd tegen het bronwoordenboek, gedeconstrueerd op basis van de sleutelnamen, en wordt `i18nDev` automatisch geïmporteerd uit `$i18n/dev.js`. Via hot-reload kan de volgorde van termen worden aangepast. `devLangCode` compileert alleen de aangevraagde componenten en talen.
- Productiecallbacks worden gedeconstrueerd op basis van de numerieke indices in het bronwoordenboek. Als de index van `copy` 0 is en die van `failed` 2, wordt de callback `(failed, copy) => …` gecompileerd tot `({2:failed,0:copy}) => …`.
- De productiemodus `prod` genereert `i18nReg` op basis van `manifest` en genereert voor de online demonstratie `i18nDemo` op basis van `demo_manifest`. De onafhankelijke-componentmodus `comp` gebruikt `i18nComp(import.meta.url, …)` om het eigen taalpakket van de component te lokaliseren.

Van `@webc.site/compile/intl/compile.js` geïmporteerde hulpfuncties voor taalcompilatie:

- `devLangCode(comp_dir, from_lang, lang)`: leest het bronwoordenboek van de component en de termen voor de opgegeven taal, en retourneert de modulecode voor het taalpakket in de ontwikkelmodus. Als de doeltaal ontbreekt, wordt de brontaal als fallback gebruikt.
- `compRead(dir, from_lang)`: leest alle talen van de component en retourneert `{ keys, lang_li, fb_li, lang_map }`; bij afwezigheid van een bronwoordenboek wordt `undefined` geretourneerd. `keys` is een afbeelding van sleutelnamen naar numerieke indices, en `lang_map` is een afbeelding van talen naar woordenboekobjecten.

### Publicatie van onafhankelijke componenten

`webc dl` leest rechtstreeks de eigen woordenboeken van de componenten en hergebruikt `compAssets` om taalpakketten te genereren, waardoor recursieve scans en het insluitselen van termen uit subdirectories worden vermeden.

Importeer `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` uit `@webc.site/compile/pub.js`. `code` is de broncode van de te publiceren module, `comp` is de componentnaam (bij weglating wordt deze als gedeeld blok behandeld), `min_css` is de stijlintekst die in de `cssLoad`-aanroep wordt ingevoegd, en `svg_hash_li` is de lijst met gedeelde SVG-hashes die in de modulekop geïmporteerd moeten worden. De functie retourneert de hergeschreven broncodestring: relatieve paden uit de downloadversie worden omgezet naar CDN-paden, CSS en gedeelde SVG's worden geïnjecteerd, en de geïmporteerde `i18nComp`-aanroepen worden doorgestuurd naar `./i18n/<comp>/`.

De globale standaardconfiguratie van een component staat in `default.js` in dezelfde map. `webc dl` behoudt de bewerkbare broncode en verzamelt de bijbehorende dependancies; `webc pub` publiceert de entrypoint als `componentnaam.default.js` en schrijft relatieve imports naar `./_.js` en andere componenten synchroon om.

### Hulpmiddelen voor bestanden en typen

Geïmporteerd uit `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: uniforme conversie naar POSIX-pad met schuine strepen; een lege string levert `'.'` op.
- `realDir(path_str)`: normaliseert en lost symbolische links op om het werkelijke mappad te bepalen; als het pad niet bestaat, wordt het geresolveerde absolute pad geretourneerd.
- `isDir(path_str)`: controleert of het pad bestaat en een map is.
- `isPathIn(parent, child)`: controleert of `child` zich binnen `parent` bevindt of ermee identiek is.
- `dirClean(dir)`: verwijdert een map recursief en maakt vervolgens een lege map opnieuw aan.
- `fileCopy(src, dst)`: maakt de oudermap van het doelbestand aan en kopieert het bestand.
- `sha(input, len = 12, enc = 'base64url')`: berekent een afgeknotte SHA-256-hash.
- `csvSplit(li = [])`: splitst een door komma's gescheiden lijst op en verwijdert dubbele en lege elementen.
- `pkgVerRead(dir, fallback = '0.1.0')`: leest het versienummer uit `package.json` in de opgegeven map.

Importeer `attrEsc(val)`, `htmlEsc(val)` en `xmlEsc(val)` uit `@webc.site/compile/escape.js`, respectievelijk voor het escapen van attribuutwaarden, HTML-tekst en XML-tekst. Alle drie escappen `&`, `<`, `>` en `"`; de laatste twee escappen het enkele aanhalingsteken als respectievelijk `&#39;` en `&apos;`.

Importeer de typecontrolefuncties `isStr(val)`, `isArr(val)`, `isBuf(val)` en `isObj(val)` uit `@webc.site/compile/type.js`. Ze bepalen het basistype op basis van de constructor en gebruiken geen `typeof` of cross-realm-checks.

### Scan- en AST-hulpmiddelen

Importeer uit `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: geeft een lijst met de namen van de submappen in de map, gesorteerd op naam, waarbij items die beginnen met een punt worden genegeerd.
- `walkFiles(dir, skip_name = '')`: geeft recursief alle bestandspaden in de map terug, met de mogelijkheid om een topniveau-item met een opgegeven naam over te slaan.
- `compScan(ui_root)`：scant componentmappen die `_.js` of `_.styl` bevatten en geeft een lijst terug met `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：voegt de taalcodes uit component- en extra mappen samen en geeft een gesorteerde, unieke lijst terug. `comp_li` kan worden meegegeven om bestaande resultaten van `compScan` te hergebruiken.

Importeren uit `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`：analyseert ESM met oxc en geeft het AST-programma terug; bij een syntactische fout wordt `[ERR_MACRO_ARG, file_path, message]` gegooid.
- `astVisit(program, handlers)`：doorloopt het AST met een oxc `Visitor`, waarbij `handlers` een object is met nodetypes als sleutels.

### compileNt

Importeren uit `@webc.site/compile/nt.js`: `compileNt` en `checkNt`. De mappenlijst wordt als eerste parameter meegegeven. Elke aanroep leest de configuratie onafhankelijk, zodat parallel compileren mogelijk is.

`await compileNt(dir_li, options)` scant de i18n-entries in `i18n/<taal>/_.nt` binnen de opgegeven mappen en compileert deze via [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) en [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) tot taalpakketten:

- `options` kan worden weggelaten. `cwd` neemt standaard de huidige werkmap, `from_lang` is standaard `zh`, `mode` is standaard `prod` en `suffix` is standaard `.js`.
- `accept(dir)` bepaalt of een map wordt gescand voordat deze wordt betreden. Door `dict_map` mee te geven, kunnen reeds geanalyseerde woordenboeken per map worden bewaard en hergebruikt binnen dezelfde build. De site benoemt resources op basis van hun uiteindelijke bytes; stel `suffix: null` in om de hashberekening van tussentijdse bestandsnamen over te slaan.
- Demotiepen worden standaard overgeslagen. Gebruik `include_demo: true` om demotiepen op te nemen, of `demo_only: true` om alleen demotiepen te compileren. Bij alleen demotiepen compileren is een ontbrekend demotaalwoordenboek toegestaan; er wordt dan een lege manifest- en resourcelijst teruggegeven. In andere modi wordt een fout gegenereerd als het bronwoordenboek niet wordt gevonden.
- Output is ESM-modules met op aanvraag ingebouwde HTML-escaping. Elke `manifest`-item bevat het componentnummer `id`, de key-tot-index-mapping `keys` en de taallijst `lang_li`. De dictionary behoudt alle brontaal-keys, gerangschikt in bronbestandvolgorde.
- `dev` geeft per component keynaam-objecten uit en ondersteunt het invoegen en herordenen van ingangen bij hot updates. `comp` geeft arrays uit die per index worden gelezen, voor standalone componenten en online demo's. Beide gebruiken de bestandsroute `<comp_key>/<lang>.js`.
- `prod` bundelt de arrays van hoofdcomponenten per taal en gebruikt de eerste 12 tekens van SHA-256 base64url als bestandsnaam; ontbrekende ingangen worden automatisch gevuld met de brontaal als fallback en opgenomen in `diag_li`
- Geeft `{ manifest, asset_li, diag_li }` terug

### checkNt

`await checkNt(dir_li, cwd, from_lang)` controleert de component- en demotaalwoordenboeken. Als de werkmap wordt weggelaten, wordt de huidige map gebruikt. Als de brontaal wordt weggelaten, worden alle talen gecontroleerd; bij een opgegeven taal wordt alleen die taal gecontroleerd.

- Forceert maximaal één `_.nt`-bestand per taalmapp, sleutelnamen die aan de identifierconventie voldoen en waarden beperkt tot strings of string-arrays, en valideert de geldigheid van [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-variabelen-slots

### Scannen en controleren van afhankelijkheden

Importeer uit `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` retourneert het relatieve pad, de volledige modulenaam, of er exports aanwezig zijn en of er een standaardexport is. De functie herkent statische imports, re-exports en dynamische imports die strings of template literals zonder interpolatie gebruiken.
- `importScan(code, file_path = 'input.js')`: analyseert statische `import`-statements en letterlijke dynamische `import()`-aanroepen, retourneert `{ rel_li, pkg_li }`; dubbele vermeldingen en de ingebouwde `node:` en `bun:`-protocollen worden automatisch gefilterd

Importeer `depGraph` en `depWalk` vanuit `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` lijst de hoofdmappen van lokale en externe componenten op. `alias_root` is de map waarnaar `@webc.site/ui/` verwijst. Symlinks behouden de logische paden binnen het project.
- `scan(file)` analyseert hetzelfde bestand slechts één keer per build, behoudt referentie- en exportinformatie en geeft de syntactische boom vrij. `expand(spec, follow)` kan virtuele modules en bestanden die overeenkomen met framework-aliassen toevoegen.
- `dependencies(dir, demo = false, entry_li = [])` scant de map en extra entrypoints en geeft een mapping terug van componentmappen naar tussenliggende paden. Standaard worden demomappen overgeslagen, maar expliciet geïmporteerde demo-bestanden worden nog steeds meegenomen in de controle.
- `depWalk` roept bij het bereiken van een nieuwe map `check(dir, chain)` aan. De resultaten worden gerangschikt in de volgorde waarin de afhankelijkheden voorkomen. De scan omvat statische imports, her-exports, dynamische imports, resource-adressen, stijl- en template-include's. Niet-literale dynamische imports moeten expliciet worden aangegeven als laden tijdens de runtime.

### Hulpmiddelen voor SVG-resources

- `@webc.site/compile/svgDataUrl.js` exporteert standaard `svgDataUrl(source)`: comprimeert witruimte en aanhalingstekens in eenvoudige SVG's en geeft een `data:image/svg+xml,`-adres terug dat rechtstreeks in CSS kan worden opgenomen. Bij tekst, CDATA of een mix van aanhalingstekens wordt de oorspronkelijke structuur behouden.
- `@webc.site/compile/svgShare.js` exporteert standaard `svgShare(css_map, share)`: `css_map` is een mapping van resource-sleutels naar CSS-tekst. `share(hash, definition, owner_set)` ontvangt de hash van een gedeelde SVG-definitie, de definitie van de `--w_<hash>`-variabele en de verzameling eigendomsleutels van de bijbehorende resources. Als één resource herhaaldelijk wordt gebruikt, blijft de definitie in de eigen stylesheet staan; definities die door meerdere resources worden gedeeld, worden aan de callback overgedragen. De functie wijzigt `css_map` ter plaatse.

### Foutcodes en constanten

Geïmporteerd uit `@webc.site/compile/const.js`:

- Numerieke foutcodes: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Modusconstanten: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
