# @webc.site/compile

Gebruik OXC om JS te ontleed, eslint-scope om ingevoerde bindings te identifiseer, en MagicString om

Vervul drie kernkompilasietake: herskryf `$i18n`-oproepe binne komponente, valideer en pak `.nt`-vertalingsterme in kompakte taalpakke, en skandeer relatiewe en derdeparty-pakketafhanklikhede in die bronkode.

## Gebruik

Die demonstrasie kom uit [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

## Koppelvlak

### i18nFile

Voer in vanaf `@webc.site/compile`. Die kompilierder herken `$i18n` wat relatief vanaf `$i18n/_.js` ingevoer word en ondersteun invoer-aliasse. Parameters of plaaslike veranderlikes met dieselfde naam binne-inste funksies bly ongewysig. Makros kan slegs direk aangeroep word en aanvaar een pylfunksie. Om 'n makro aan 'n ander veranderlike toe te ken, verskeie werklike parameters oor te dra, of dekonstruksievormparameters te gebruik, sal `ERR_MACRO_ARG` ontlok word. Parametername moet in die bronsleksikon voorkom.

- By `i18nFile(code, file_path, root, from_lang, options)` is `code` die module-bronkode, `file_path` die absolute modulepad, `root` die komponent se wortelgids en `from_lang` die brontaal. `options` bevat `mode`, `manifest` en `demo_manifest`; `mode` kan `dev`, `prod` of `comp` wees, waarvan die laaste twee manifes is wat deur `compileNt` gegenereer word. As geen makro ingevoer word nie, word `undefined` teruggegee en die aanroeper behou die oorspronklike teks. Wanneer 'n makro getref word, word `{ code, map }` teruggegee; in onafhanklike-komponent-modus `comp` word geen bronkaartjie gegenereer nie en is `map` gelyk aan `null`.
- Die kompilierder soek opwaarts vanaf die huidige module na die bronsleksikon, tot by `demo/` of die projek se wortelgids. Komponent-ingangpunte en bystandmodules in subgidses volg dieselfde reël.
- In ontwikkelingsmodus `dev` word die bronsleksikon direk gebruik om sleutelname te valideer en volgens sleutelname te dekonstrueer; `i18nDev` word outomaties vanaf `$i18n/dev.js` ingevoer. Geraamde opdaterings kan die volgorde van inskrywings aanpas. `devLangCode` kompileer slegs die versoekte komponent en taal.
- Produksie-terugroeps word volgens die numeriese indekse in die bronsleksikon dekonstrueer. As `copy` se indeks 0 is en `failed` s'n 2, word die terugroep `(failed, copy) => …` na `({2:failed,0:copy}) => …` gekompileer.
- Produksiemodus `prod` genereer `i18nReg` volgens `manifest` en `i18nDemo` vir aanlyndemonstrasies volgens `demo_manifest`. Onafhanklike-komponent-modus `comp` gebruik `i18nComp(import.meta.url, …)` om die komponent se eie talepakket te lokaliseer.

Van `@webc.site/compile/intl/compile.js` ingevoerde hulpfunksies vir taalvertaling:

- `devLangCode(comp_dir, from_lang, lang)`: Lees die komponent se bronsleksikon en die opgegewe taalinskrywings, en gee die ontwikkelingsmodus talepakket-modulekode terug. As die teikentaal afwees is, word die brontaal as terugval gebruik.
- `compRead(dir, from_lang)`: Lees alle tale vir die komponent en gee `{ keys, lang_li, fb_li, lang_map }` terug; as daar geen bronsleksikon is nie, word `undefined` teruggegee. `keys` is 'n kaartering van sleutelnames na numeriese indekse, en `lang_map` is 'n kaartering van tale na leksikonobjekte.

### Vrystelling van onafhanklike komponente

`webc dl` lees direk elk komponent se eie leksikon en hergebruik `compAssets` om talepakkettes te genereer, en vermy rekursiewe skanning asook die inbraak van subgids-inskrywings.

Voer `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` in vanaf `@webc.site/compile/pub.js`. `code` is die bronkode van die module wat vrygestel moet word, `comp` is die komponentnaam (wanneer wegelaat, word dit as 'n gedeelde blok behandel), `min_css` is die stylteks wat in die `cssLoad`-oproep ingesluit word, en `svg_hash_li` is die gedeelde SVG-hasjlys wat in die kop van die module ingevoer moet word. Die funksie gee die hersiene bronkode as 'n tekenreeks terug; dit skryf die relatiewe paaie van die aflaaiweergawe om na CDN-paaie, spuit CSS en gedeelde SVG in, en wys die ingevoerde `i18nComp`-oproep na `./i18n/<comp>/`.

Die globale verstekkonfigurasie van die komponent word in `default.js` in dieselfde gids geplaas. `webc dl` behou die redigeerbare bronkode en versamel die afhanklikhede daarvan; `webc pub` stel die toegangspunt vry as `komponentnaam.default.js` en herskryf gelyktydig die relatiewe invoere na `./_.js` en ander komponente.

### Hulpmiddels vir lêers en tipes

Voer in vanaf `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Skakel die pad eenvormig om na 'n POSIX-pad met regte skuinsstrepe; 'n leë tekenreeks gee `'.'` terug.
- `realDir(path_str)`: Normaliseer die werklike gidspad ná die ontleding van simboolskakels; as die pad nie bestaan nie, gee dit die ontledende absolute pad terug.
- `isDir(path_str)`: Bepaal of die pad bestaan en 'n gids is.
- `isPathIn(parent, child)`: Bepaal of `child` binne `parent` geleë is of met `parent` identies is.
- `dirClean(dir)`: Verwyder die gids rekursief en skep dan 'n nuwe, leë gids.
- `fileCopy(src, dst)`: Skep die teikendoggigids en kopieer die lêer.
- `sha(input, len = 12, enc = 'base64url')`: Bereken 'n afgekapte SHA-256-samenvatting.
- `csvSplit(li = [])`: Skei 'n komma-geskeie parameterlys en verwyder dubbele en leë inskrywings.
- `pkgVerRead(dir, fallback = '0.1.0')`: Lees die weergawenommer uit `package.json` in die teikengids.

Voer `attrEsc(val)`, `htmlEsc(val)` en `xmlEsc(val)` in vanaf `@webc.site/compile/escape.js`. Hulle word onderskeidelik gebruik vir ontsnapping van attribuutwaardes, HTML-tekst en XML-tekst. Al drie ontsnap `&`, `<`, `>` en `"`; die laaste twee ontsnap enkel aanhalingstekens onderskeidelik as `&#39;` en `&apos;`.

Voer die tipebepalingsfunksies `isStr(val)`, `isArr(val)`, `isBuf(val)` en `isObj(val)` in vanaf `@webc.site/compile/type.js`. Hulle bepaal basistipes volgens die konstruktore en gebruik nie `typeof` of kruis-realm-kontroles nie.

### Hulpmiddels vir skandering en AST

Voer die volgende in vanaf `@webc.site/compile/scan.js`:

- `dirSubList(dir)`：Retourneer ’n lys van subgidsname onder die gids, gesorteer volgens naam, met uitsluiting van items wat met ’n punt begin.
- `walkFiles(dir, skip_name = '')`：Gaan rekursief deur die gids en retourneer al die lêerbane; die bovlak-item met die opgegewe naam kan oorgeslaan word.
- `compScan(ui_root)`：Skandeer komponentgidsse wat `_.js` of `_.styl` bevat en retourneer ’n lys van `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：Voeg die taalcodes van komponente en bykomende gidsse saam en retourneer ’n gesorteerde lys sonder duplisate. Bestaande `compScan`-resultate kan via `comp_li` oorgedra word.

Voer in vanaf `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`：Ontleed ESM met oxc en retourneer die program se AST. Grammatikafoute lewer `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`：Loop deur die AST met oxc se `Visitor`; `handlers` gebruik nodetipes as sleutels.

### compileNt

Voer `compileNt` en `checkNt` in vanaf `@webc.site/compile/nt.js`. Die gidslys word as die eerste parameter oorgedra. Elke aanroep lees die konfigurasie onafhanklik, sodat kompilasie gelyktydig kan plaasvind.

`await compileNt(dir_li, options)` skandeer `i18n/<taal>/_.nt`-inskrywings in die opgegewe gidsse en kompileer dit met [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) en [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) tot taalpakkette:

- `options` kan weggelaat word. `cwd` gebruik standaard die huidige werkgids, `from_lang` standaard `zh`,
- `accept(dir)` besluit of 'n gids gescan moet word voordat dit betree word. Deur `dict_map` oor te dra, kan reeds ontleedde woordeboeke per gids behou word vir hergebruik binne dieselfde bouproses. Die webwerf benoem hulpbronne volgens hul uiteindelike grepe; stel `suffix: null` om die hasberekening van tussentydse lêername oor te slaan.
- Standaard word demonstrasies oorgeslaan. Gebruik `include_demo: true` om demonstrasies in te sluit, of `demo_only: true` om slegs demonstrasies te kompileer. Wanneer slegs demonstrasies gekompileer word, word 'n ontbrekende demonstrasiewoordeboek toegelaat; 'n leë lys en 'n leë hulpbronlys word dan teruggegee. In ander modusse word 'n fout gegenereer as die bronwoordeboek nie gevind word nie.
- Gee 'n ESM-module uit met HTML-ontsnapping wat na behoefte ingebou word. Elke `manifest`-inskrywing bevat die komponent-ID `id`, 'n mapping van sleutelsnaam na indeks `keys` en 'n taallys `lang_li`. Die woordeboek behou alle brontaalsleutels, gerangskik volgens die volgorde van die bronlêers.
- `dev` gee per komponent 'n sleutelsnaam-objek uit, met ondersteuning vir insetting en herordening van inskrywings tydens warm opdatering. `comp` gee vir onafhanklike komponente en aanlyn-demonstrasies 'n array uit wat per indeks gelees word. Die lêerpad vir albei is `<comp_key>/<lang>.js`.
- `prod` saamvat die hoofkomponent-arrays per taal en gebruik die eerste 12 karakters van SHA-256 in base64url as die lêernaam; ontbrekende inskrywings word outomaties met 'n brontaal-terugval gevul en in `diag_li` geneem.
- Lever `{ manifest, asset_li, diag_li }` terug

### checkNt

`await checkNt(dir_li, cwd, from_lang)` kontroleer die komponent- en demonstrasiewoordeboeke. Indien die werkkatalogus weggelaat word, word die huidige katalogus gebruik. Indien die brontaal weggelaat word, word alle tale kontroleer; indien gespesifiseer, word slegs daardie taal kontroleer.

- Dwing dat daar hoogstens een `_.nt`-lêer in elke taalkatalogus bestaan, dat sleutelname aan identifikatorreëls voldoen en dat waardes slegs strings of stringarrés mag wees; verifieer ook die geldigheid van [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-variabelgleuwe

### Afhangigheidsopsporing en -kontrole

Importeer uit `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` gee die relatiewe pad, die volledige modulenaam, die aanwesigheid van uitvoere en die aanwesigheid van 'n standaarduitvoer terug. Dit herken statiese invoere, heruitvoere en dinamiese invoere wat stringe of sjablone sonder interpolasie gebruik.
- `importScan(code, file_path = 'input.js')`: Ontleed statiese `import`-instruksies en letterlike dinamiese `import()`; gee `{ rel_li, pkg_li }` terug; duplisate word outomaties verwyder en `node:`- en `bun:`-ingeboude protokolle word gefiltreer

Voer `depGraph` en `depWalk` in vanaf `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` lys die wortelkatalogusse van plaaslike en eksterne komponente. `alias_root` is die katalogus waarna `@webc.site/ui/` verwys. Sagte skakels behou die logiese pad binne die projek.
- `scan(file)` ontleed dieselfde lêer slegs een keer per bouproses, behou verwysings- en uitvoerinligting en vry die sintaktiese boom. `expand(spec, follow)` kan virtuele modules en lêers wat met raamwerkaliasse ooreenstem byvoeg.
- `dependencies(dir, demo = false, entry_li = [])` skandeer die katalogus en bykomende toegangspunte en gee 'n toewysing van komponentkatalogusse na tussengange terug. Standaard word demonstrasiekatalogusse oorgeslaan, maar demonstrasieleëers wat uitdruklik ingevoer word, word steeds ingesluit in die kontrole.
- `depWalk` roep `check(dir, chain)` aan elke keer wanneer dit 'n nuwe katalogus bereik. Die resultate word gerangskik sodat afhanklikhede voor hul afhanklikes verskyn. Die skandering dek statiese invoer, heruitvoer, dinamiese invoer, hulpbronadresse, styl- en sjablooninsluitings. Dinamiese invoer wat nie letterlike waardes is nie, moet uitdruklik gemerk word as iets wat tydens uitvoering gelaai word.

### SVG-hulpmiddels

- `@webc.site/compile/svgDataUrl.js` voer standaard `svgDataUrl(source)` uit: komprimeer spasies en aanhalingstekens in eenvoudige SVG's en gee 'n `data:image/svg+xml,`-adres terug wat direk in CSS ingeskryf kan word. Indien die SVG teks, CDATA of gemengde aanhalingstekens bevat, word die oorspronklike struktuur behou.
- `@webc.site/compile/svgShare.js` voer standaard `svgShare(css_map, share)` uit: `css_map` is 'n mapping van hulpbronsleutels na CSS-tekst, en `share(hash, definition, owner_set)` ontvang die hash van 'n gedeelde SVG-definisie, die `--w_<hash>`-variabeldefinisie en die versameling eienaars-hulpbronsleutels. Wanneer 'n enkele hulpbron hergebruik word, bly die definisie binne sy eie styleblad; definisies wat deur verskeie hulpbronne gedeel word, word aan die terugroepfunksie oorgedra. Die funksie hersien `css_map` ter plekke.

### Foutkodes en konstantes

Voer vanuit `@webc.site/compile/const.js` in:

- Numeriese foutkodes: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Moduskonstante: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
