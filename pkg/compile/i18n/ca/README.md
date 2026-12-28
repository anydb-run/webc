# @webc.site/compile

S'usa OXC per analitzar JS, eslint-scope per identificar les vinculacions importades i MagicString per reescriure el codi font i generar mapes de font.

Completa tres tasques de compilació nuclear: reescriure les crides a `$i18n` dins dels components, validar i empaquetar les entrades de traducció `.nt` en un paquet de llenguatge compacte, i escanejar les dependències relatives i de tercers paquets del codi font.

## Ús

Demostració presa de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Hola,'],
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

## Interfície

### i18nFile

Importeu des de `@webc.site/compile`. El compilador reconeix `$i18n` importat relativament des de `$i18n/_.js` i admet àlies d'importació. Els paràmetres o variables locals amb el mateix nom dins d'una funció anidada es mantenen tal qual. Les macros només es poden cridar directament i reben una funció de fletxa. Assignar una macro a una altra variable, passar-hi múltiples arguments o utilitzar-ne la desestructuració desencadenarà `ERR_MACRO_ARG`. Els noms dels paràmetres han d'aparèixer al diccionari d'origen.

- A `i18nFile(code, file_path, root, from_lang, options)`, `code` és el codi font del mòdul, `file_path` és la ruta absoluta del mòdul, `root` és el directori arrel del component i `from_lang` és l'idioma d'origen. `options` inclou `mode`, `manifest` i `demo_manifest`; `mode` pot ser `dev`, `prod` o `comp`, i els dos darrers són manifestos generats per `compileNt`. Si no s'importa cap macro, es retorna `undefined` i el cridador conserva el text original. Quan es detecta una macro, es retorna `{ code, map }`; en el mode de component independent `comp` no es genera cap mapa de fonts i `map` és `null`.
- El compilador busca el diccionari d'origen cap amunt des del mòdul actual fins a `demo/` o al directori arrel del projecte. Els mòduls d'entrada dels components i els mòduls auxiliars
- El mode de desenvolupament `dev` valida directament els noms de clau amb el diccionari d'origen, desestructura per nom de clau i importa automàticament `i18nDev` des de `$i18n/dev.js`. L'actualització en calent permet ajustar l'ordre dels termes. `devLangCode` només compila els components i llengües sol·licitats.
- Les cridades de retrocés de producció es desestructuren segons els índexs numèrics del diccionari d'origen. Si l'índex de `copy` és 0 i el de `failed` és 2, el retrocés `(failed, copy) => …` es compila com a `({2:failed,0:copy}) => …`.
- El mode de producció `prod` genera `i18nReg` a partir de `manifest` i genera `i18nDemo` a partir de `demo_manifest` per a la demostració en línia. El mode de component independent `comp` utilitza `i18nComp(import.meta.url, …)` per localitzar el paquet d'idiomes propi del component.

Des de `@webc.site/compile/intl/compile.js` s'importa la funció auxiliar de compilació d'idiomes:

- `devLangCode(comp_dir, from_lang, lang)`: llegeix el diccionari d'origen del component i els termes de la llengua especificada, i retorna el codi del mòdul del paquet d'idiomes del mode de desenvolupament. Si falta la llengua de destinació, es fa servir la llengua d'origen com a retrocés.
- `compRead(dir, from_lang)`: llegeix totes les llengües del component i retorna `{ keys, lang_li, fb_li, lang_map }`; si no hi ha diccionari d'origen, retorna `undefined`. `keys` és un mapa de noms de claus a índexs numèrics, i `lang_map` és un mapa de llengües a objectes de diccionari.

### Publicació de components independents

`webc dl` llegeix directament els diccionaris propis de cada component i reutilitza `compAssets` per generar els paquets d'idiomes, evitant l'escaneig recursiu i la barreja de termes de subdirectoris.

Importa `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` des de `@webc.site/compile/pub.js`. `code` és el codi font del mòdul a publicar, `comp` és el nom del component (si s'omet, es tracta com a bloc compartit), `min_css` és el text d'estil que s'incorpora a la crida de `cssLoad`, i `svg_hash_li` és la llista de hashes SVG compartits que cal importar al capçal del mòdul. La funció retorna el codi font reescrit en forma de cadena: converteix les rutes relatives de la versió descarregada en rutes CDN, injecta el CSS i els SVG compartits, i redirigeix les crides a `i18nComp` importades cap a `./i18n/<comp>/`.

La configuració global per defecte dels components es troba a `default.js` dins del mateix directori. `webc dl` conserva el codi font editable i n'agafa les dependències, i `webc pub` publica el punt d'entrada com a `nom_del_component.default.js`, reescrivint simultàniament les importacions relatives a `./_.js` i a altres components.

### Eines de fitxers i tipus

importar des de `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: converteix uniformement a rutes POSIX amb barres cap amunt; si la cadena és buida, retorna `'.'`.
- `realDir(path_str)`: normalitza la ruta del directori real després de resoldre els enllaços simbòlics; si la ruta no existeix, retorna la ruta absoluta resolta.
- `isDir(path_str)`: determina si la ruta existeix i és un directori.
- `isPathIn(parent, child)`: determina si `child` es troba dins de `parent` o és idèntic a `parent`.
- `dirClean(dir)`: elimina recursivament el directori i el torna a crear buit.
- `fileCopy(src, dst)`: crea el directori pare del destí i copia el fitxer.
- `sha(input, len = 12, enc = 'base64url')`: calcula un resum SHA-256 truncat.
- `csvSplit(li = [])`: divideix una llista de paràmetres separats per comes i elimina duplicats i entrades buides.
- `pkgVerRead(dir, fallback = '0.1.0')`: llegeix el número de versió del fitxer `package.json` al directori especificat.

Importa `attrEsc(val)`, `htmlEsc(val)` i `xmlEsc(val)` des de `@webc.site/compile/escape.js` per escapar, respectivament, valors d'atributs, text HTML i text XML. Les tres escapen `&`, `<`, `>` i `"`; les dues últimes escapen l'apòstrof com a `&#39;` i `&apos;`, respectivament.

Es importen de `@webc.site/compile/type.js` les funcions de comprovació de tipus `isStr(val)`, `isArr(val)`, `isBuf(val)` i `isObj(val)`. Determinen el tipus bàsic segons el constructor, sense utilitzar `typeof` ni comprovacions entre àmbits.

### Eines d'escaneig i AST

Importa des de `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: Retorna una llista de noms de subdirectoris de `dir`, ordenats per nom i ignorant els elements que comencen per punt.
- `walkFiles(dir, skip_name = '')`: Recorre recursivament `dir` i retorna les rutes de tots els fitxers; permet ometre l'element de nivell superior amb el nom especificat.
- `compScan(ui_root)`: Escaneja els directoris de components que contenen `_.js` o `_.styl` i retorna una llista d'objectes `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: Combina els codis d'idioma dels components i dels directoris addicionals i retorna una llista ordenada i sense duplicats. Es pot passar `comp_li` amb resultats previs de `compScan` per reutilitzar-los.

Importa des de `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: Analitza ESM amb oxc i retorna l'AST del programa; en cas d'error de sintaxi, llança `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: Recorre l'AST mitjançant un `Visitor` d'oxc, on `handlers` s'indexa per tipus de node.

### compileNt

Importa `compileNt` i `checkNt` des de `@webc.site/compile/nt.js`. La llista de directoris va al primer paràmetre. Cada crida llegeix la configuració de forma independent, cosa que permet la compilació concurrent.

`await compileNt(dir_li, options)` escaneja els termes `i18n/<idioma>/_.nt` dels directoris indicats i els compila en paquets d'idioma mitjançant [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) i [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Es pot ometre `options`. Per defecte, `cwd` pren el directori de treball actual, `from_lang` és `zh`, `mode` és `prod` i `suffix` és `.js`.
- `accept(dir)` decideix si s'escaneja un directori abans d'entrar-hi. En passar-hi `dict_map`, es conserven per directori els diccionaris ja analitzats per reutilitzar-los en la mateixa compilació. El lloc anomena els recursos segons els bytes finals; si es configura `suffix: null`, s'omet el càlcul del hash dels noms de fitxers intermedis.
- Per defecte, s'ometen les demostracions. Utilitzeu `include_demo: true` per incloure-les o `demo_only: true` per compilar només les demostracions. En aquest darrer mode, es permet que no hi hagi diccionaris de demostració i es retorna una llista de manifest i de recursos buides. En els altres modes, si no es troba el diccionari d'origen, es produeix un error.
- Genera mòduls ESM i incorpora, segons calgui, l'escapament d'HTML. Cada entrada del `manifest` conté l'`id` del component, un mapeig de claus a índexs anomenat `keys` i la llista d'idiomes `lang_li`. El diccionari conserva totes les claus dels idiomes d'origen i les ordena segons l'ordre del fitxer d'origen.
- `dev` genera, per component, un objecte amb les claus i permet inserir o reordenar termes durant l'actualització en calent. `comp` genera, per a components independents i demostracions en línia, arrays d'accés per índex. En ambdós casos, la ruta del fitxer és `<comp_key>/<lang>.js`.
- `prod` agrupa per idioma els arrays de components principals i utilitza els 12 primers caràcters base64url del SHA-256 com a nom de fitxer; els termes que manquen s'omplen automàticament amb retrocés a l'idioma d'origen i s'apregonen a `diag_li`
- Torna `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` comprova els diccionaris dels components i de les demostracions. Si s'omet el directori de treball, s'utilitza el directori actual. Si s'omet l'idioma d'origen, es comproven tots els idiomes; si se n'especifica un, només es comprova aquest.

- Imposa que dins de cada directori d'idioma només hi pugui haver un únic fitxer `_.nt`, que els noms de les claus respectin les normes dels identificadors i que els valors siguin exclusivament cadenes o arrays de cadenes; a més, comprova la validesa dels espais reservats per a variables de [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Escaneig i comprovació de dependències

Importar des de `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` retorna la ruta relativa, el nom complet del mòdul, si hi ha exportacions i si hi ha una exportació per defecte; identifica les importacions estàtiques, les reexportacions i les importacions dinàmiques que fan servir cadenes o plantilles sense interpolació.
- `importScan(code, file_path = 'input.js')`: analitza les importacions estàtiques `import` i les importacions dinàmiques escrites com a literals `import()`, i retorna `{ rel_li, pkg_li }`; elimina automàticament duplicats i filtra els protocols integrats `node:` i `bun:`

Importa `depGraph` i `depWalk` de `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` llista els directoris arrel dels components locals i externs. `alias_root` és el directori al qual apunta `@webc.site/ui/`. Els enllaços simbòlics conserven les rutes lògiques dins del projecte.
- `scan(file)` analitza cada fitxer una sola vegada per construcció, conserva la informació de referències i exportacions i allibera l'arbre sintàctic. `expand(spec, follow)` pot afegir els fitxers corresponents a mòduls virtuals i àlies de marcs.
- `dependencies(dir, demo = false, entry_li = [])` escaneja el directori i les entrades addicionals, i retorna una correspondència dels directoris de components a les rutes intermèdies. Per defecte s'ometen els directoris de demostració, però els fitxers de demostració importats explícitament continuen participant en la comprovació.
- `depWalk`, cada vegada que arriba a un directori nou, crida `check(dir, chain)`. Els resultats s'ordenen amb les dependències al davant. L'escaneig cobreix importacions estàtiques, reexportacions, importacions dinàmiques, adreces de recursos, estils i inclusions de plantilles. Les importacions dinàmiques no literals s'han de marcar explícitament com a càrrega en temps d'execució.

### Eines per a recursos SVG

- `@webc.site/compile/svgDataUrl.js` exporta per defecte `svgDataUrl(source)`: comprimeix els espais en blanc i les cometes dels SVG senzills i retorna una ad
- `@webc.site/compile/svgShare.js` exporta per defecte `svgShare(css_map, share)`：`css_map` és un mapa de claus de recurs a text CSS, i `share(hash, definition, owner_set)` rep el hash de la definició SVG compartida, la definició de la variable `--w_<hash>` i el conjunt de claus de recurs propietaris. Quan un recurs es reutilitza, la seva definició es manté dins la pròpia fulla d'estils; les definicions compartides per diversos recursos es deleguen a la funció de retrocrida. La funció modifica `css_map` in situ.

### Codis d'error i constants

Importa des de `@webc.site/compile/const.js`:

- Codis d’error numèrics: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Constants de mode: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
