# @webc.site/compile

Bruk OXC til å analysere JS, bruk eslint-scope til å identifisere importerte bindinger, og bruk MagicString til å skrive om kildekoden og generere kildekart.

Utfører tre sentrale kompileringsoppgaver: omskriving av `$i18n`-anrop i komponenter, validering og pakking av `.nt`-oversettelsesposter til kompakte språkpakker, samt skanning av relative og tredjepartsavhengigheter i kildekoden.

## Bruk

Eksemplet er hentet fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

Importer fra `@webc.site/compile`. Kompilatoren gjenkjenner `$i18n` som importeres relativt fra `$i18n/_.js`, og støtter importaliaser. Parametere eller lokale variabler med samme navn i en innebygd funksjon beholdes som de er. Makroer kan bare kalles direkte og tar én piltrefunksjon. Å tildele makroen til en annen variabel, sende inn flere argumenter eller bruke destrukturering utløser `ERR_MACRO_ARG`. Parameternavnene må finnes i kildeordboken.

- I `i18nFile(code, file_path, root, from_lang, options)` er `code` modulens kildekode, `file_path` modulens absolutte sti, `root` komponentens rotkatalog, og `from_lang` kildespråket. `options` inneholder `mode`, `manifest` og `demo_manifest`. `mode` kan være `dev`, `prod` eller `comp`, og de to siste er manifestene som genereres av `compileNt`. Hvis ingen makroer importeres, returneres `undefined`, og anropende kode beholder originalteksten. Når en makro treffes, returneres `{ code, map }`. I uavhengig komponentmodus `comp` genereres det ikke noe kildekart, og `map` er `null`.
- Kompilatoren søker oppover fra den aktuelle modulen etter kildeordboken, helt til den når `demo/` eller prosjektets rotkatalog. Samme regel gjelder for komponentinnganger og hjelpemoduler i underkataloger.
- I utviklingsmodus `dev` valideres nøkkelnavnene direkte mot kildeordboken, og de destruktureres etter nøkkelnavnene. `i18nDev` importeres automatisk fra `$i18n/dev.js`. Varmoppdatering kan endre rekkefølgen på oppføringene. `devLangCode` kompilerer bare den forespurte komponenten og språket.
- I produksjonsmodus destruktureres tilbakekallene etter de numeriske indeksene i kildeordboken. Hvis `copy` har indeks 0 og `failed` har indeks 2, kompileres tilbakekallet `(failed, copy) => …` til `({2:failed,0:copy}) => …`.
- I produksjonsmodus `prod` genereres `i18nReg` ut fra `manifest`, og `i18nDemo` genereres for nettbaserte demonstrasjoner ut fra `demo_manifest`. I uavhengig komponentmodus `comp` brukes `i18nComp(import.meta.url, …)` til å lokalisere komponentens eget språkpakke.

Fra `@webc.site/compile/intl/compile.js` importeres hjelpefunksjonen for språkkompilering:

- `devLangCode(comp_dir, from_lang, lang)` leser komponentens kildeordbok og oppføringene for det angitte språket, og returnerer modulkode for språkpakken i utviklingsmodus. Hvis målspråket mangler, brukes kildespråket som fallback.
- `compRead(dir, from_lang)` leser alle språkene i komponenten og returnerer `{ keys, lang_li, fb_li, lang_map }`. Hvis det ikke finnes noen kildeordbok, returneres `undefined`. `keys` er en kartlegging fra nøkkelnavn til numeriske indekser, og `lang_map` er en kartlegging fra språk til ordbokobjekter.

### Publisering av uavhengige komponenter

`webc dl` leser direkte fra hver komponent sin egen ordbok og gjenbruker `compAssets` til å generere språkpakker, slik at rekursiv skanning og inkorporering av oppføringer fra underkataloger unngås.

Importer `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` fra `@webc.site/compile/pub.js`. `code` er kildekoden til modulen som skal publiseres, `comp` er komponentnavnet – hvis det utelates, behandles modulen som en delt blokk, `min_css` er stilteksten som settes inn i anropet til `cssLoad`, og `svg_hash_li` er en liste over hashverdier for delte SVG-er som må importeres i toppen av modulen. Funksjonen returnerer den omskrevne kildekoden som en streng. Den endrer relative stier i nedlastningsversjonen til CDN-stier, injiserer CSS og delte SVG-er, og peker anropet til `i18nComp` mot `./i18n/<comp>/`.

Den globale standardkonfigurasjonen for en komponent legges i `default.js` i samme mappe. `webc dl` behandler redigerbar kildekode og samler avhengigheter, mens `webc pub` publiserer inngangspunktet som `komponentnavn.default.js` og skriver samtidig om relative import til `./_.js` og andre komponenter.

### Fil- og typeverktøy

Importeres fra `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Normaliserer til POSIX-baner med skråstjerner; tom streng returneres som `'.'`.
- `realDir(path_str)`: Løser symbolske lenker og returnerer den faktiske mappebanen. Hvis banen ikke eksisterer, returneres den absolutte løste banen.
- `isDir(path_str)`: Sjekker om banen eksisterer og er en mappe.
- `isPathIn(parent, child)`: Sjekker om `child` ligger inne i `parent` eller er identisk med `parent`.
- `dirClean(dir)`: Sletter mappen rekursivt og oppretter deretter en tom mappe.
- `fileCopy(src, dst)`: oppretter målforeldrekatalogen og kopierer filen.
- `sha(input, len = 12, enc = 'base64url')`: beregner et avkortet SHA-256-sammendrag.
- `csvSplit(li = [])`: deler opp en kommaadskilt parameterliste og fjerner duplikater og tomme elementer.
- `pkgVerRead(dir, fallback = '0.1.0')`: leser versjonsnummeret i `package.json` i målkatalogen.

Importer `attrEsc(val)`, `htmlEsc(val)` og `xmlEsc(val)` fra `@webc.site/compile/escape.js`, henholdsvis for escaping av attributtverdier, HTML-tekst og XML-tekst. Alle tre escaper `&`, `<`, `>` og `"`, og de to siste escaper enkeltanførselstegn som henholdsvis `&#39;` og `&apos;`.

Importer typekontrollfunksjonene `isStr(val)`, `isArr(val)`, `isBuf(val)` og `isObj(val)` fra `@webc.site/compile/type.js`. De avgjør grunnleggende typer ut fra konstruktoren og bruker verken `typeof` eller tverrgående realm-kontroll.

### Skannings- og AST-verktøy

Importer fra `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: Returnerer en liste over underkatalognavn i `dir`, sortert etter navn og uten elementer som begynner med punktum.
- `walkFiles(dir, skip_name = '')`: Går rekursivt gjennom `dir` og returnerer stier til alle filer. Toppelementet med det angitte navnet kan utelates.
- `compScan(ui_root)`: Skanner komponentkataloger som inneholder `_.js` eller `_.styl`, og returnerer en liste med `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: Slår sammen språkkoder fra komponenter og ekstra kataloger og returnerer en sortert liste uten duplikater. `comp_li` kan mottas som eksisterende `compScan`-resultater for gjenbruk.

Importerer fra `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: Parser ESM med oxc og returnerer program-AST-en. Ved syntaksfeil kastes `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: Går gjennom AST-en med oxc `Visitor`. `handlers` er et objekt der nøklene er nodetyper.

### compileNt

Importerer `compileNt` og `checkNt` fra `@webc.site/compile/nt.js`. Kataloglistene legges som første parameter. Hvert kall leser konfigurasjonen uavhengig, slik at parallell kompilering er mulig.

`await compileNt(dir_li, options)` skanner `i18n/<språk>/_.nt`-oppføringer i de angitte katalogene og kompilerer dem til språkpakker via [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) og [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- `options` kan utelates. `cwd` bruker som standard den aktuelle arbeidskatalogen, `from_lang` er som standard `zh`, `mode` er som standard `prod`, og `suffix` er som standard `.js`.
- `accept(dir)` avgjør om mappen skal skannes før den går inn i den. Ved å sende inn `dict_map` kan allerede analyserte ordbøker lagres per mappe og gjenbrukes i samme bygging. Nettstedet navngir ressurser basert på de endelige byteene; sett `suffix: null` for å hoppe over hashberegningen av mellomliggende filnavn.
- Demoer utelates som standard. Bruk `include_demo: true` for å inkludere dem, eller `demo_only: true` for bare å kompilere demoer. Når bare demoer kompileres, er det tillatt at det ikke finnes noen demoordbok; da returneres en tom liste og en tom ressursliste. I andre moduser oppstår en feil hvis kildeordboken ikke finnes.
- Outputer ESM-moduler med HTML-escape integrert ved behov. Hvert `manifest`-element inneholder komponent-ID-en `id`, en kartlegging fra nøkkelnavn til indeks `keys` og en språkliste `lang_li`. Ordboken beholder alle nøkler fra kildespråkene og ordner dem i samme rekkefølge som i kildefilene.
- `dev` outputer nøkkelnavn-objekter per komponent og støtter innsetting og omordning av oppføringer under varm oppdatering. `comp` outputer indekserte tabeller for uavhengige komponenter og nettbaserte demoer. For begge er filstien `<comp_key>/<lang>.js`.
- `prod` samler hovedkomponentene per språk og bruker de første 12 tegnene i SHA-256-hashen, kodet med base64url, som filnavn. Manglende oppføringer fylles automatisk med kildespråket og registreres i `diag_li`
- Returnerer `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` kontrollerer komponent- og demoordbøker. Hvis arbeidskatalogen utelates, brukes den aktuelle katalogen. Hvis kildespråket utelates, kontrolleres alle språk; ellers kontrolleres bare det angitte språket.

- Pålegger at det maks kan finnes én `_.nt`-fil per språkkatalog, at nøkkelnavn oppfyller identifikatorreglene, og at verdier er begrenset til strenger eller strengarrayer. Validerer også gyldigheten til [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-variabelsporer

### Skanning og kontroll av avhengigheter

Importer fra `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` returnerer relativ sti, fullt modulnavn, om det finnes eksporter og om det finnes en standardeksport, og identifiserer statiske import, re-eksport samt dynamiske import som bruker strenger eller maler uten interpolasjon.
- `importScan(code, file_path = 'input.js')`: Analyserer statiske `import`-uttalelser og dynamiske `import()`-kall skrevet som literaler, returnerer `{ rel_li, pkg_li }`. Fjerner automatisk duplikater og filtrerer ut innebygde protokoller som `node:` og `bun:`

Importer `depGraph` og `depWalk` fra `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` lister opp rotkatalogene for lokale og eksterne komponenter. `alias_root` er katalogen som `@webc.site/ui/` peker til. Symbolske lenker bevarer den logiske stien innenfor prosjektet.
- `scan(file)` analyserer den samme filen bare én gang per bygging, beholder referanse- og eksportinformasjon og frigjør syntakstreet. `expand(spec, follow)` kan supplere med filer som svarer til virtuelle moduler og rammeverksaliaser.
- `dependencies(dir, demo = false, entry_li = [])` skanner katalogen og eventuelle ekstra inngangspunkter og returnerer en mapping fra komponentkataloger til mellomliggende stier. Demokataloger hoppes over som standard, men demofiler som importeres eksplisitt, inngår likevel i kontrollen.
- `depWalk` kaller `check(dir, chain)` hver gang den kommer til en ny katalog. Resultatene ordnes med avhengighetene først. Skanningen dekker statisk import, videreeksport, dynamisk import, ressursadresser samt inkludering av stil og mal. Dynamisk import som ikke er et literal, må eksplisitt markeres som lasting ved kjøretid.

### Verktøy for SVG-ressurser

- `@webc.site/compile/svgDataUrl.js` eksporterer som standard `svgDataUrl(source)`: Komprimerer mellomrom og anførselstegn i enkle SVG-er og returnerer en `data:image/svg+xml,`-adresse som kan skrives direkte inn i CSS. Hvis SVG-en inneholder tekst, CDATA eller blandede anførselstegn, beholdes den opprinnelige strukturen.
- `@webc.site/compile/svgShare.js` eksporterer som standard `svgShare(css_map, share)`: `css_map` er en kartlegging fra ressursnøkler til CSS-tekst. `share(hash, definition, owner_set)` tar imot hashen til en delt SVG-definisjon, definisjonen for `--w_<hash>`-variabelen og settet av ressursnøkler som eier definisjonen. Dersom én ressurs brukes flere ganger, beholdes definisjonen i sitt eget stilark. Definisjoner som deles av flere ressurser overlates til callback-funksjonen, som endrer `css_map` på stedet.

### Feilkoder og konstanter

Importeres fra `@webc.site/compile/const.js`:

- Numeriske feilkoder: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Moduskonstanter: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
