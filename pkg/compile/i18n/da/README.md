# @webc.site/compile

Brug OXC til at analysere JS, eslint-scope til at identificere import-bindninger, og MagicString til at omskrive kildekoden og generere kildekort.

Udfører tre centrale kompileringsopgaver: omskrivning af `$i18n`-kald i komponenter, validering og pakning af `.nt`-oversættelsesindgange som kompakte sprogpakker samt scanning af relaterede og tredjepartspakkeafhængigheder i kildekoden.

## Bruger

Demo fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Hej,'],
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

## Grænseflade

### i18nFile

Importeres fra `@webc.site/compile`. Kompilatoren genkender `$i18n` som relativt importeret fra `$i18n/_.js` og understøtter importaliaser. Parametre eller lokale variabler med samme navn i indre funktioner forbliver uændrede. Makroer kan kun kaldes direkte og tager én pilfunktion. At tildele makroen til en anden variabel, sende flere argumenter eller bruge dekonstruerende formale parametre udløser `ERR_MACRO_ARG`. Parameternavne skal forekomme i kildeordbogen.

- I `i18nFile(code, file_path, root, from_lang, options)` er `code` modulets kildekode, `file_path` modulets absolutte sti, `root` komponentens rodkatalog og `from_lang` kildesproget. `options` indeholder `mode`, `manifest` og `demo_manifest`. `mode` kan være `dev`, `prod` eller `comp`; de to sidstnævnte er de manifester, som `compileNt` genererer. Hvis der ikke er importeret nogen makro, returneres `undefined`, og kaldesiden bevarer originalteksten. Når en makro træffes, returneres `{ code, map }`. I uafhængig komponenttilstand `comp` genereres der ikke kildekort, og `map` er `null`.
- Kompilatoren søger opad fra det aktuelle modul efter kildeordbogen, indtil den når `demo/` eller projektets rodkatalog. Komponentens indgangspunkt og hjælpefunktioner i underkataloger følger den samme regel.
- Udviklingstilstanden `dev` validerer nøglenavne direkte mod kildeordbogen, destrukturerer efter nøglenavne og importerer automatisk `i18nDev` fra `$i18n/dev.js`. Hot reload gør det muligt at ændre rækkefølgen af ordbogsposterne. `devLangCode` kompilerer kun de komponenter og sprog, der anmodes om.
- I produktion destruktureres callbacks efter kildeordbogens numeriske indeks. Hvis `copy` har indeks 0 og `failed` har indeks 2, kompileres callbacken `(failed, copy) => …` til `({2:failed,0:copy}) => …`.
- Produktionstilstanden `prod` genererer `i18nReg` ud fra `manifest` og `i18nDemo` til onlinedemoen ud fra `demo_manifest`. Tilstanden for selvstændige komponenter, `comp`, bruger `i18nComp(import.meta.url, …)` til at lokalisere komponentens egen sprogpakke.

Fra `@webc.site/compile/intl/compile.js` importeres følgende hjælpefunktion til sprogkompilering:

- `devLangCode(comp_dir, from_lang, lang)`: Læser komponentens kildeordbog og ordbogsposter for det angivne sprog og returnerer modulkoden til sprogpakken i udviklingstilstand. Hvis målsproget mangler, falder funktionen tilbage på kildesproget.
- `compRead(dir, from_lang)`: Læser alle komponentens sprog og returnerer `{ keys, lang_li, fb_li, lang_map }`; hvis der ikke findes nogen kildeordbog, returneres `undefined`. `keys` er en afbildning fra nøglenavne til numeriske indeks, og `lang_map` er en afbildning fra sprog til ordbogsobjekter.

### Udgivelse af selvstændige komponenter

`webc dl` læser direkte hver komponents egen ordbog og genbruger `compAssets` til at generere sprogpakker, så rekursiv scanning undgås, og ordbogsposter fra undermapper ikke blandes ind.

Importér `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` fra `@webc.site/compile/pub.js`. `code` er kildekoden til det modul, der skal udgives, `comp` er komponentnavnet og behandles som en delt blok, hvis det udelades, `min_css` er den stiltekst, der indlejres i `cssLoad`-kaldet, og `svg_hash_li` er listen over hashværdier for delte SVG-filer, som skal importeres i toppen af modulet. Funktionen returnerer den omskrevne kildekode som en streng. Den omskriver relative stier i downloadversionen til CDN-stier, indsætter CSS og delte SVG-filer og retter kald til den importerede `i18nComp` mod `./i18n/<comp>/`.

Komponentens globale standardkonfiguration placeres i `default.js` i samme mappe. `webc dl` bevarer den redigerbare kildekode og indsamler dens afhængigheder, mens `webc pub` udgiver indgangspunktet som `komponentnavn.default.js` og samtidig omskriver relative importeringer til `./_.js` og andre komponenter.

### Værktøjer til filer og typer

Importeret fra `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Konverterer stien til et ensartet POSIX-format med skråstreg; en tom streng returnerer `'.'`.
- `realDir(path_str)`: Returnerer den normaliserede, faktiske mappesti efter opløsning af symbolske links. Hvis stien ikke findes, returneres den opløste absolutte sti.
- `isDir(path_str)`: Afgør, om stien findes og er en mappe.
- `isPathIn(parent, child)`: Afgør, om `child` ligger i `parent` eller er identisk med `parent`.
- `dirClean(dir)`: Sletter en mappe rekursivt og opretter derefter en tom mappe igen.
- `fileCopy(src, dst)`: Opretter målets overordnede mappe og kopierer filen.
- `sha(input, len = 12, enc = 'base64url')`: Beregner en afkortet SHA-256-hashværdi.
- `csvSplit(li = [])`: Opdeler en kommasepareret parameterliste og fjerner dubletter og tomme elementer.
- `pkgVerRead(dir, fallback = '0.1.0')`: Læser versionsnummeret i `package.json` i målmappen.

Importér `attrEsc(val)`, `htmlEsc(val)` og `xmlEsc(val)` fra `@webc.site/compile/escape.js`; de bruges til at escape henholdsvis attributværdier, HTML-tekst og XML-tekst. Alle tre escaper `&`, `<`, `>` og `"`, og de to sidste omskriver apostroffer til henholdsvis `&#39;` og `&apos;`.

Importér typeafgørelsesfunktionerne `isStr(val)`, `isArr(val)`, `isBuf(val)` og `isObj(val)` fra `@webc.site/compile/type.js`. De afgør grundtyperne ud fra konstruktoren og bruger hverken `typeof` eller tværs-af-realm-checks.

### Værktøjer til scanning og AST

Importér fra `@webc.site/compile/scan.js`:

- `dirSubList(dir)`：Returnerer en liste over underkatalognavne i `dir`, sorteret efter navn og uden elementer, der starter med et punktum.
- `walkFiles(dir, skip_name = '')`：Gennemgår rekursivt alle filer i `dir` og returnerer deres stier. Topniveau-elementer med det angivne navn kan udelades.
- `compScan(ui_root)`：Gennemgår komponentkataloger, der indeholder `_.js` eller `_.styl`, og returnerer en liste med `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：Slår sprogkoder fra komponenter og ekstra kataloger sammen og returnerer en sorteret liste uden dubletter. Eventuelle eksisterende `compScan`-resultater kan overføres via `comp_li` for genbrug.

Importer fra `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`：Anvender oxc til at analysere ESM og returnerer programmets AST. Ved syntaksfejl kastes `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`：Gennemgår AST'en som en oxc `Visitor`, hvor `handlers` er et objekt med nodetyper som nøgler.

### compileNt

Importer `compileNt` og `checkNt` fra `@webc.site/compile/nt.js`. Kataloglisten angives som den første parameter. Hvert kald læser konfigurationen uafhængigt, så kompilering kan foretages parallelt.

`await compileNt(dir_li, options)` gennemsøger `i18n/<sprog>/_.nt`-opslag i den angivne mappe og kompilerer dem til sprogpakker via [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) og [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- `options` kan udlades. `cwd` bruger standardværdien for nuværende arbejdsmappe, `from_lang` er standard `zh`, `mode` er standard `prod`, `suffix` er standard `.js`.
- `accept(dir)` afgør, om der skal scanse, før man træder ind i kataloget. Hvis `dict_map` medsendes, kan allerede analyserede ordbøger bevares pr. katalog og genbruges i samme build. Siden navngiver ressourcer ud fra deres endelige byteindhold; sæt `suffix: null` for at springe hashberegningen af mellemliggende filnavne over.
- Demonstration hoppes over som standard. Brug `include_demo: true` for at inkludere demonstration, eller `demo_only: true` for kun at kompilere demonstration. Ved kun-demonstration-kompilering er det tilladt at mangle demonstration-ordbog, hvorved en tom manifest og tom ressourceliste returneres. I andre tilstande gives en fejl, hvis kildeordbogen ikke findes.
- Udgiver ESM-moduler med HTML-escape indbygget efter behov. Hver `manifest`-post indeholder komponent-id `id`, kortning fra nøglenavn til indeks `keys` og sprogliste `lang_li`. Ordboogen bevarer alle kilde-sprog-nøgler, ordnet efter kildefilens rækkefølge.
- `dev` udgiver nøgleobjekter pr. komponent og understøtter indsætning og omordning af opslagsposter ved varm opdatering. `comp` udgiver arrays der læses ved indeks for uafhængige komponenter og online-demo. Begges filsti er `<comp_key>/<lang>.js`.
- `prod` samler hovedkomponent-array pr. sprog og bruger de første 12 tegn af SHA-256 base64url som filnavn. Manglende opslagsposter udfyldes automatisk med kilde-sprog-fallback og logges i `diag_li`
- Returnerer `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` tjekker komponent- og demonstration-ordbøger. Når arbejdsmappe udlades, bruges den nuværende mappe. Når kilde-sprog udlades, tjekkes alle sprog; når angivet, tjekkes kun det pågældende sprog.

- Kræver højst én `_.nt`-fil pr. sprogmappe, at nøglenavne overholder identifikatorspecifikationen og at værdier begrænses til strenge eller strengarrays, samt validerer [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) variablerammer

### Scanning og kontrol af afhængigheder

Importer fra `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` returnerer den relative sti, det fulde modulnavn samt, hvorvidt der findes exports og en default-export, og genkender statiske imports, re-exports samt dynamiske imports der bruger strenger eller templates uden interpolation.
- `importScan(code, file_path = 'input.js')`: Fortolker statiske `import`-sætninger og litterale dynamiske `import()`-kald, returnerer `{ rel_li, pkg_li }`, fjerner automatisk duplikater og filtrerer de indbyggede `node:`- og `bun:`-protokoller fra

Importér `depGraph` og `depWalk` fra `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` angiver rodkatalogerne for lokale og eksterne komponenter. `alias_root` er det katalog, som `@webc.site/ui/` peger på. Symboliske links bevarer den logiske sti inden for projektet.
- `scan(file)` parser kun samme fil én gang ved hver bygning, bevarer reference- og eksportoplysninger og frigiver syntakstræet. `expand(spec, follow)` kan supplere med filer, der svarer til virtuelle moduler og framework-aliaser.
- `dependencies(dir, demo = false, entry_li = [])` scanner kataloget og yderligere indgangspunkter og returnerer en kortlægning fra komponentkataloger til mellemliggende stier. Standardmæssigt springes demokataloger over, men demonstrationsfiler, der importeres eksplicit, medtages stadig i kontrollen.
- `depWalk` kalder `check(dir, chain)`, hver gang den når et nyt katalog. Resultaterne sorteres, så afhængigheder kommer først. Scanningen dækker statiske importeringer, re-eksporteringer, dynamiske importeringer, ressourceadresser samt inklusioner af styles og skabeloner. Dynamiske importeringer, der ikke er bogstavelige, skal eksplicit markeres som indlæsning ved køretid.

### SVG-ressourceværktøjer

- `@webc.site/compile/svgDataUrl.js` eksporterer som standard `svgDataUrl(source)`: komprimerer mellemrum og anførselstegn i enkle SVG'er og returnerer en `data:image/svg+xml,`-adresse, der kan skrives direkte i CSS. Hvis der er tekst, CDATA eller blandede anførselstegn, bevares den oprindelige struktur.
- `@webc.site/compile/svgShare.js` eksporterer som standard `svgShare(css_map, share)`: `css_map` er en mapping fra ressource-nøgler til CSS-tekst, og `share(hash, definition, owner_set)` modtager hashen for en delt SVG-definition, definitionen af `--w_<hash>`-variablen og mængden af tilhørende ressource-nøgler. Når en enkelt ressource genbruges, bliver definitionen i dens eget stilark; definitioner, der deles af flere ressourcer, overlades til callback-funktionen, og funktionen ændrer `css_map` på stedet.

### Fejlkoder og konstanter

Importeret fra `@webc.site/compile/const.js`:

- Numeriske fejlkoder: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Tilstandskonstanter: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
