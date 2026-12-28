# @webc.site/compile

Använd OXC för att analysera JS, eslint-scope för att identifiera importbindningar samt MagicString för att skriva om källkoden och generera källkartor.

Utför tre centrala kompileringstjänster: skriv om `$i18n`-anrop i komponenter, validera och paketera `.nt`-översättningstermer till kompakta språkpaket samt skanna källkoden efter relativa beroenden och beroenden från tredjepartspaket.

## Användning

Exemplet kommer från [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

## Gränssnitt

### i18nFile

Importera från `@webc.site/compile`. Kompilatorn känner igen `$i18n` som importeras relativt från `$i18n/_.js` och stöder importaliaser. Parametrar eller lokala variabler med samma namn i inre funktioner behålls som de är. Makron kan endast anropas direkt och tar en pilfunktion. Att tilldela makrot till en annan variabel, skicka med flera argument eller använda destrukturering utlöser `ERR_MACRO_ARG`. Parameternamnen måste finnas i källordlistan.

- I `i18nFile(code, file_path, root, from_lang, options)` är `code` modulens källkod, `file_path` modulens absoluta sökväg, `root` komponentens rotkatalog och `from_lang` källspråket. `options` innehåller `mode`, `manifest` och `demo_manifest`. `mode` kan vara `dev`, `prod` eller `comp`, och de två sistnämnda är manifest som genererats av `compileNt`. Om inga makron har importerats returneras `undefined`, och anroparen behåller originaltexten. När ett makro matchas returneras `{ code, map }`. I läget `comp` för fristående komponenter genereras ingen källkodsavbildning, och `map` är `null`.
- Kompilatorn söker uppåt från den aktuella modulen efter källordlistan, fram till `demo/` eller projektets rotkatalog. Komponentens ingångsmodul och hjälpmoduler i underkataloger följer samma regel.
- I utvecklingsläget `dev` valideras nyckelnamnen direkt mot källordlistan, destrukturering sker efter nyckelnamn och `i18nDev` importeras automatiskt från `$i18n/dev.js`. Vid het uppdatering kan ordningen på posterna justeras. `devLangCode` kompilerar endast den efterfrågade komponenten och det efterfrågade språket.
- Callback-funktioner i produktionsläget destruktureras enligt källordlistans numeriska index. Om `copy` har index 0 och `failed` index 2 kompileras callback-funktionen `(failed, copy) => …` till `({2:failed,0:copy}) => …`.
- I produktionsläget `prod` genereras `i18nReg` utifrån `manifest`, medan `i18nDemo` genereras utifrån `demo_manifest` för onlinedemonstrationer. I läget `comp` för fristående komponenter används `i18nComp(import.meta.url, …)` för att lokalisera komponentens eget språkpaket.

Språkkompileringshjälpfunktioner importerade från `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: Läser komponentens källordlista och posterna för det angivna språket och returnerar koden för språkpaketsmodulen i utvecklingsläge. Om målspråket saknas används källspråket som reserv.
- `compRead(dir, from_lang)`: Läser komponentens samtliga språk och returnerar `{ keys, lang_li, fb_li, lang_map }`. Om ingen källordlista finns returneras `undefined`. `keys` är en mappning från nyckelnamn till numeriska index, och `lang_map` är en mappning från språk till ordlistobjekt.

### Publicering av fristående komponenter

`webc dl` läser direkt varje komponents egen ordlista och återanvänder `compAssets` för att generera språkpaket, vilket undviker rekursiv skanning och att poster från underkataloger

Importera `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` från `@webc.site/compile/pub.js`. `code` är källkoden för modulen som ska publiceras, `comp` är komponentnamnet (om det utelämnas behandlas den som ett delat block), `min_css` är stiltexten som infogas i anropet till `cssLoad`, och `svg_hash_li` är en lista över hashar för delade SVG-filer som måste importeras i modulens inledning. Funktionen returnerar den omformulerade källkoden som en sträng, ändrar relativa sökvägar i nedladdningsversionen till CDN-sökvägar, injicerar CSS och delade SVG-filer samt pekar anropet till importerad `i18nComp` mot `./i18n/<comp>/`.

Komponentens globala standardkonfiguration ligger i `default.js` i samma katalog. `webc dl` bevarar redigerbar källkod och samlar in dess beroenden, medan `webc pub` publicerar ingångspunkten som `komponentnamn.default.js` och synkront skriver om relativa import till `./_.js` och andra komponenter.

### Verktyg för filer och typer

Importeras från `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Konverterar enhetligt till en POSIX-sökväg med snedstreck. En tom sträng returnerar `'.'`.
- `realDir(path_str)`: Normaliserar och löser upp den faktiska katalogsökvägen efter symboliska länkar. Om sökvägen inte existerar returneras den upplösta absoluta sökvägen.
- `isDir(path_str)`: Avgör om sökvägen existerar och är en katalog.
- `isPathIn(parent, child)`: Avgör om `child` finns inom `parent` eller är identisk med `parent`.
- `dirClean(dir)`: Tar rekursivt bort en katalog och skapar sedan en ny tom katalog.
- `fileCopy(src, dst)`: Skapar målets föräldrakatalog och kopierar filen.
- `sha(input, len = 12, enc = 'base64url')`: Beräknar en trunkerad SHA-256-hash.
- `csvSplit(li = [])`: Delar upp en parameterlista separerad med kommatecken och tar bort dubbletter och tomma element.
- `pkgVerRead(dir, fallback = '0.1.0')`: Läser versionsnumret från `package.json` i målkatalogen.

Importera `attrEsc(val)`, `htmlEsc(val)` och `xmlEsc(val)` från `@webc.site/compile/escape.js`. De används för att escapa attributvärden, HTML-text respektive XML-text. Alla tre escapar `&`, `<`, `>` och `"`; de två sistnämnda escapar även enkelcitatstecken till `&#39;` respektive `&apos;`.

Importera typkontrollfunktionerna `isStr(val)`, `isArr(val)`, `isBuf(val)` och `isObj(val)` från `@webc.site/compile/type.js`. De avgör grundläggande typer baserat på konstruktorer och använder varken `typeof` eller cross-realm-kontroller.

### Verktyg för skanning och AST

Importera från `@webc.site/compile/scan.js`:

- `dirSubList(dir)`: Returnerar en lista över underkatalogsnamn i den angivna katalogen, sorterade efter namn och utan element som börjar med en punkt.
- `walkFiles(dir, skip_name = '')`: Returnerar rekursivt alla filsökvägar i den angivna katalogen, med möjlighet att hoppa över ett toppelement med ett specifikt namn.
- `compScan(ui_root)`: Skannar komponentkataloger som innehåller `_.js` eller `_.styl` och returnerar en lista med `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: Slår samman språkkoder från komponenter och extra kataloger och returnerar en sorterad lista utan dubbletter. `comp_li` kan skickas in med ett befintligt `compScan`-resultat för återanvändning.

Importera från `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: Tolkar ESM med oxc och returnerar programmets AST; vid syntaxfel kastas `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: Genomlöper AST:en med oxc `Visitor`, där `handlers` använder nodtyper som nycklar.

### compileNt

Importera `compileNt` och `checkNt` från `@webc.site/compile/nt.js`. Kataloglistan skickas som första parameter. Varje anrop läser konfigurationen separat, och kompilering kan ske parallellt.

`await compileNt(dir_li, options)` skannar efter `i18n/<språk>/_.nt`-termer i de angivna katalogerna och kompilerar dem till språkpaket med [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) och [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- `options` kan utelämnas. `cwd` är som standard den aktuella arbetsmappen, `from_lang` är som standard `zh`, `mode` är som standard `prod` och `suffix` är som standard `.js`.
- `accept(dir)` avgör om en katalog ska skannas innan den går in i den. Genom att skicka in `dict_map` kan redan analyserade ordböcker bevaras per katalog och återanvändas inom samma bygge. Webbplatsen namnger resurser efter deras slutgiltiga bytevärde; ställ in `suffix: null` för att hoppa över hashberäkning av mellanliggande filnamn.
- Demonstrationer hoppas över som standard. Använd `include_demo: true` för att inkludera demonstrationer, eller `demo_only: true` för att endast kompilera demonstrationer. Vid kompilering av enbart demonstrationer tillåts att ingen demonstrationsordlista finns; då returneras en tom lista och en tom resurslista. I andra lägen genereras ett fel om källordlistan inte hittas.
- Utmatning i ESM-moduler med HTML-escapning inbyggd vid behov. Varje `manifest`-post innehåller komponentnummer `id`, nyckel-till-index-mappning `keys` och språklängd `lang_li`. Ordboken behåller alla källspråkets nycklar i källfilernas ordning.
- `dev` utger nyckelnamnobjekt per komponent och stödjer insättning samt omordning av poster vid het uppdatering. `comp` utger indexbaserade arrayer för fristående komponenter och onlinedemonstrationer. Filvägen för båda är `<comp_key>/<lang>.js`.
- `prod` summerar huvudkomponentarrayer per språk och använder de första 12 tecknen av SHA-256 i base64url som filnamn; saknade poster fylls automatiskt in med källspråket som fallback och registreras i `diag_li`
- Returnerar `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` kontrollerar komponent- och demonstrationsordlistor. Om arbetsmappen utelämnas används den aktuella mappen. Om källspråket utelämnas kontrolleras alla språk; om ett språk anges kontrolleras endast det språket.

- Tvingar fram att högst en `_.nt`-fil får finnas i varje språkkatalog, att nyckelnamn följer identifierarkonventioner och att värden endast får vara strängar eller strängarrayer. Validerar även giltigheten hos [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)-variabelplatser

### Skanning och kontroll av beroenden

Importera från `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` returnerar relativ sökväg, fullständigt modulnamn samt om det finns export respektive standardexport. Den identifierar statiska import, vidareexport samt dynamiska import som använder strängar eller mallar utan interpolation.
- `importScan(code, file_path = 'input.js')`：Analyserar statiska `import`-sats och dynamiska `import()`-anrop skrivna som literaler, och returnerar `{ rel_li, pkg_li }`. Dubletter tas automatiskt bort och de inbyggda protokollen `node:` och `bun:` filtreras bort

Importera `depGraph` och `depWalk` från `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` listar rotkatalogerna för lokala och externa komponenter. `alias_root` är katalogen som `@webc.site/ui/` pekar på. Symboliska länkar bevarar de logiska sökvägarna inom projektet.
- `scan(file)` analyserar varje fil endast en gång per bygge, bevarar referens- och exportinformation och frigör syntaxträdet. `expand(spec, follow)` kan komplettera med filer som motsvarar virtuella moduler och ramverksalias.
- `dependencies(dir, demo = false, entry_li = [])` skannar katalogen och ytterligare ingångspunkter och returnerar en mappning från komponentkataloger till mellanliggande sökvägar. Demokataloger hoppas över som standard, men explicit importerade demofiler inkluderas i kontrollen.
- `depWalk` anropar `check(dir, chain)` varje gång en ny katalog nås. Resultaten sorteras så att beroenden kommer före. Skanningen täcker statiska importeringar, vidareexporteringar, dynamiska importeringar, resursreferenser, stilar och mallinkluderingar. Dynamiska importeringar som inte är literaler måste explicit markeras som körningstidsladdning.

### Verktyg för SVG-resurser

- `@webc.site/compile/svgDataUrl.js` exporterar som standard `svgDataUrl(source)`: Komprimerar blanksteg och citattecken i enkla SVG-filer och returnerar en `data:image/svg+xml,`-adress som kan skrivas direkt i CSS. Om SVG:n innehåller text, CDATA eller en blandning av citattecken behålls den ursprungliga strukturen.
- `@webc.site/compile/svgShare.js` exporterar som standard `svgShare(css_map, share)`: `css_map` är en mappning från resursnycklar till CSS-text. `share(hash, definition, owner_set)` tar emot hashvärdet för en delad SVG-definition, variabeldefinitionen `--w_<hash>` och en samling resursnycklar som äger den. Definitioner som upprepas inom en enskild resurs stannar i dess egen stilblad; definitioner som delas av flera resurser hanteras av callback-funktionen. Funktionen modifierar `css_map` på plats.

### Felkoder och konstanter

Importeras från `@webc.site/compile/const.js`:

- Numeriska felkoder: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Lägenkonstanter: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
