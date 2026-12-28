# @webc.site/compile

Bruk OXC til å analysere JS, eslint-scope til å identifisere importerte bindingar og MagicString til å skrive om kjeldekoden og generere kjeldekart.

Utfører tre sentrale kompileringoppgaver: å skrive om `$i18n`-kall i komponentar, å gjelde og pakke `.nt`-oversettordstykke til kompakte språkpakkar, og å skanne kjeldekoden etter relative og tredjeparts-pakkeavhengigheiter.

## Bruk

Demonstrasjon frå [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Hei,'],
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

## Grensesnitt

### i18nFile

Importert frå `@webc.site/compile`. Kompilatoren identifiserer `$i18n` som relativt importert frå `$i18n/_.js` og støttar importaliasar. Parameterar eller lokale variablar med same namn i indre funksjonar blir ståande uendra. Makroar kan berre kallast direkte og tek imot éi piltrefunksjon. Å tilordne makroen til ein annan variabel, sende fleire faktiske parametrar eller bruke destrukturering utløyser `ERR_MACRO_ARG`. Parameternamna må finstast i kjeldeordboka.

- I `i18nFile(code, file_path, root, from_lang, options)` er `code` kjeldekoden til modulen, `file_path` den absolutte stien til modulen, `root` rotkatalogen til komponenten og `from_lang` kjeldespråket. `options` inneheld `mode`, `manifest` og `demo_manifest`. `mode` kan vere `dev`, `prod` eller `comp`, medan dei to siste er manifest som `compileNt` har generert. Dersom ingen makroar blir importerte, blir `undefined` returnert, og kallaren beheld originalteksten. Når ein makro blir treft, blir `{ code, map }` returnert. I den uavhengige komponentmodusen `comp` blir det ikkje generert noko kjeldekart, og `map` er då `null`.
- Kompilatoren leitar oppover frå den gjeldande modulen etter kjeldeordboka, heilt til han når `demo/` eller rotkatalog
- Utviklingsmodus `dev` validerer nøkkelnamn direkte mot kildeordboka, dekonstruerer etter nøkkelnamn og importerer automatisk `i18nDev` frå `$i18n/dev.js`. Varmoppdatering kan justere rekkjeførga på oppføringane. `devLangCode` kompierer berre dei komponentane og språka som er førespurde.
- Produksjonskalla blir dekonstruerte etter numeriske indeksar i kildeordboka. Dersom `copy` har indeks 0 og `failed` har indeks 2, blir kallet `(failed, copy) => …` kompilert til `({2:failed,0:copy}) => …`.
- Produksjonsmodus `prod` genererer `i18nReg` ut frå `manifest` og `i18nDemo` for nettbaserte demonstrasjonar ut frå `demo_manifest`. Fristande komponentmodus `comp` brukar `i18nComp(import.meta.url, …)` til å finne språkpakka til komponenten sjølv.

Frå `@webc.site/compile/intl/compile.js` importerte hjelpefunksjonar for språkkompilering:

- `devLangCode(comp_dir, from_lang, lang)`: Les komponentens kildeordbok og oppføringane for det oppgjevne språket, og returnerer modulkode for språkpakka i utviklingsmodus. Når målspråket manglar, blir kildespråket brukt som fallback.
- `compRead(dir, from_lang)`: Les alle språka for komponenten og returnerer `{ keys, lang_li, fb_li, lang_map }`. Når det ikkje finst nokon kildeordbok, blir `undefined` returnert. `keys` er ei avbildaing frå nøkkelnamn til numeriske indeksar, og `lang_map` er ei avbildaing frå språk til ordbokobjekt.

### Publisering av fristande komponentar

`webc dl` les ordbøkene til kvar komponent direkte, gjenbrukar `compAssets` til å generere språkpakkar, og unngår rekursiv skanning og at ordlister frå underkatalogar blandast inn.

Importerer `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` frå `@webc.site/compile/pub.js`. `code` er kjeldekoden til modulen som skal publiserast, `comp` er komponentnamnet – ved utelating handlast som ein delt blokk – `min_css` er stilteksten som blir inline-ført inn i `cssLoad`-kallet, og `svg_hash_li` er ei liste over SHA-hashar for delte SVG-figurar som skal importast i hovudet av modulen. Funksjonen returnerer den omarbeidde kjeldekoden som streng. Ho skriv om relative stiar i nedlastingsversjonen til CDN-stiar, set inn CSS og delte SVG-figurar, og peikar importerte `i18nComp`-kall mot `./i18n/<comp>/`.

Den globale standardkonfigurasjonen til ein komponent ligg i `default.js` i same katalog. `webc dl` tek vare på den redigerbare kjeldekoden og samlar inn avhengskapane hans, medan `webc pub` publiserer inngangspunktet som `komponentnamn.default.js` og samstundes skriv om relative importar til `./_.js` og andre komponentar.

### Verktøy for filer og typar

Importert frå `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Konverterer stia til ein POSIX-sti med positive skråstrekar. Tom streng gir `'.'` som returdverdi.
- `realDir(path_str)`: Normaliserer og løyser stia til den faktiske katalogstien etter løysing av symboliske lenkjer. Finst stia ikkje, returnerer funksjonen den fullstendige stia etter løysing.
- `isDir(path_str)`: Avgjer om stia finst og er ein katalog.
- `isPathIn(parent, child)`: Avgjer om `child` ligg innanfor `parent` eller er lik `parent`.
- `dirClean(dir)`: Slettar katalogen rekursivt og opprettar deretter ein ny, tom katalog.
- `fileCopy(src, dst)`: Opprettar målforeldrekatalogen og kopiar fila.
- `sha(input, len = 12, enc = 'base64url')`: Reknar ut eit avkortet SHA-256-hesj.
- `csvSplit(li = [])`: Deler opp ei komma-avskilt parameterliste og fjernar duplikat og tomledd.
- `pkgVerRead(dir, fallback = '0.1.0')`: Les versjonsnummeret frå `package.json` i målkatalogen.

Importerer `attrEsc(val)`, `htmlEsc(val)` og `xmlEsc(val)` frå `@webc.site/compile/escape.js`, for høvesvis å skilje ut teikn i attributtverdiar, HTML-tekst og XML-tekst. Alle tre skil ut `&`, `<`, `>` og `"`, medan dei to siste i tillegg skil ut enkeltapostrofen som høvesvis `&#39;` og `&apos;`.

Importer typetilsynsfunksjonane `isStr(val)`, `isArr(val)`, `isBuf(val)` og `isObj(val)` frå `@webc.site/compile/type.js`. Dei fastslår grunnleggjande typar ut frå konstruktøren og nyttar ikkje `typeof` eller kontrollar på tvers av realm.

### Skannings- og AST-verktøy

Importer frå `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: Returnerer ei liste over underkatalognamn i `dir`, sorterte etter namn og utan element som byrjar med punktum.
- `walkFiles(dir, skip_name = '')`: Går rekursivt gjennom `dir` og returnerer alle filstiar, med moglegheit for å hoppe over eit element på toppnivå med eit spesifikt namn.
- `compScan(ui_root)`: Skannar komponentkatalogar som inneheld `_.js` eller `_.styl` og returnerer ei liste med `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: Slår saman språkkodar frå komponentar og ekstra katalogar og returnerer ei sortert liste utan duplikat. `comp_li` kan nyttast til å ta med eksisterande resultat frå `compScan`.

Importer frå `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: Parser ESM med oxc og returnerer program-AST-en. Ved syntaksfeil kastast `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: Går gjennom AST-en med oxc `Visitor`, der `handlers` er eit objekt med nodetypar som nøklar.

### compileNt

Importer `compileNt` og `checkNt` frå `@webc.site/compile/nt.js`. Kataloglista skal vere den første parameteren. Kvar kalling les konfigurasjonen på nytt, og kompilering kan utførast parallelt.

`await compileNt(dir_li, options)` skannar `i18n/<språk>/_.nt`-termer i dei oppgjevne katalogane og kompilerer dei til språkpakkar med [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) og [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- `options` kan utelatast. `cwd` standardverdi er den noverande arbeidskatalogen, `from_lang` standardverdi er `zh`, `mode` standardverdi er `prod` og `suffix` standardverdi er `.js`.
- `accept(dir)` avgjer om katalogen skal skannast før han blir gått inn i. Dersom `dict_map` blir sendt med, kan den allereie analyserte ordboka for katalogen lagrast og nyttast på nytt i same bygg. Ressursane på nettstaden blir namngjevne etter dei endelege bytea; set `suffix: null` for å hoppe over hashberekninga av mellomliggjande filnamn.
- Standard blir demonstrasjonar hoppa over. Bruk `include_demo: true` for å ta dei med, eller `demo_only: true` for berre å kompilere demonstrasjonar. Når berre demonstrasjonar blir kompilerte, er det tillate at det ikkje finst nokon demonstrasjonsordbok; då returnerast ei tom liste og tomme ressursar. I andre modusar blir det rapportert feil dersom kjeldeordboka ikkje blir funnen.
- Skriv ut ESM-modular og bygg inn HTML-escaping etter behov. Kvart `manifest`-innslag inneheld komponentnummer `id`, kartlegging frå nøkkelnamn til indeksar `keys` og språkliste `lang_li`. Ordboka beheld alle nøklar frå kjeldespråket, ordna i samsvar med rekkefølga i kjeldefila.
- `dev` skriv ut nøkkelnamnobjekt per komponent, med støtte for innsetting og omordning av oppføringsord under varmoppdatering. `comp` er ein array for sjølvstendige komponentar og nettbaserte demonstrasjonar som lesast opp etter indeks. Filstiane for begge er `<comp_key>/<lang>.js`.
- `prod` samlar hovudkomponentarraya per språk og brukar dei første 12 teikna av SHA-256-koden, kodet i base64url, som filnamn. Manglande oppføringsord blir automatisk fylte inn med tilbaketrekk frå kjeldespråket og registrerte i `diag_li`.
- Returnerer `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` kontrollerer komponent- og demonstrasjonsordbøkene. Ved utelating av arbeidskatalog blir den noverande katalogen brukt. Ved utelating av kjeldespråk kontrollerast alle språk, medan berre det oppgjevne språket blir kontrollert ved spesifisering.

- Krevje at det høgst finst éin `_.nt`-fil per språkmappe, at nøkkelnamn samsvarar identifikatorspesifikasjonar og at verdiar er avgrensa til strenger eller strengarray, og verifisere gyldigheit til [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-variabelstader

### Skanning og kontroll av avhengnader

Importere frå `@webc.site/compile/dep_li.js`：

- `specScan(code, file_path)` returnerer relativ sti, fullt modulnamn, om det finst eksportar, og om det finst ein standardeksport. Funksjonen gjenkjenner statiske importar, reeksportar og dynamiske importar som nyttar strengar eller maler utan interpolasjon.
- `importScan(code, file_path = 'input.js')`: Analyserer statiske `import`-setningar og dynamiske `import()`-kall skrivne som literalar, og returnerer `{ rel_li, pkg_li }`. Duplikat blir automatisk fjerna, og dei innebygde protokollane `node:` og `bun:` blir filtrerte bort

Importerer `depGraph` og `depWalk` frå `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` listar rotkatalogane for lokale og eksterne komponentar. `alias_root` er katalogen som `@webc.site/ui/` peikar til. Symboliske lenkjer beheld dei logiske banevegane i prosjektet.
- `scan(file)` analyserer den same fila berre éin gong ved kvar bygging, tek vare på referansar og eksportinformasjon og frigjer syntakstreet. `expand(spec, follow)` kan leggje til filar som svarar til virtuelle modular og rammeverkaliasar.
- `dependencies(dir, demo = false, entry_li = [])` skannar katalogen og ekstra inngangspunkt og returnerer ei kartlegging frå komponentkatalogar til mellomliggjande banevegar. Som standard blir demokatalogar hoppa over, men demofiler som er importerte eksplisitt, blir framleis tekne med i kontrollen.
- `depWalk` kallar `check(dir, chain)` kvar gong ein ny katalog blir nådd. Resultata blir ordna slik at avhengnadene som kjem først, står først. Skanninga omfattar statiske importar, vidareeksportar, dynamiske importar, ressursadressar, stil og malinkluderingar. Dynamiske importar som ikkje er bokstavlege, må uttrykleg markerast som køyretidslasta.

### SVG-ressursverktøy

- `@webc.site/compile/svgDataUrl.js` eksporterer som standard `svgDataUrl(source)`: Komprimerer kvitrom og anførselsteikn i enkle SVG-ar og returnerer ein `data:image/svg+xml,`-adresse som kan skrivast rett inn i CSS. Ved tekst, CDATA eller blanda anførselsteikn blir den opphavlege strukturen halden intakt.
- `@webc.site/compile/svgShare.js` eksporterer som standard `svgShare(css_map, share)`: `css_map` er ei kartlegging frå ressursnøklar til CSS-tekst. `share(hash, definition, owner_set)` tek imot hashen til ein delt SVG-definisjon, definisjonen av `--w_<hash>`-variabelen og mengda med ressursnøklar som eig definisjonen. Når éin ressurs blir brukt fleire gonger, blir definisjonen verande i sitt eige stilark. Definisjonar delte mellom fleire ressursar blir overlatne til tilbakekallet. Funkasjonen endrar `css_map` på staden.

### Feilkodar og konstantar

Importert frå `@webc.site/compile/const.js`:

- Tallege feilkodar: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Moduskonstantar: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
