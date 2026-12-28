# @webc.site/compile

JS se razčlembuje z OXC, uvožene vezavi se prepoznajo z eslint-scope, virni kod pa se prerazpiše in izvorna mapa ustvari z MagicString.

Izvede tri jedrne naloge kompilacije: prepis klicev `$i18n` v komponentah, preverjanje in paketiranje `.nt` prevodnih stavkov v kompaktni jezikovni paket ter snemanje odvisnosti relativnih in tretjih paketov v izvorni kodi.

## Uporaba

Prikaz iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'Zdravo,'],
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

## Vmesnik

### i18nFile

Uvozi se iz `@webc.site/compile`. Kompilator prepozna `$i18n`, uvoženega relativno iz `$i18n/_.js`, in podpira preimena uvožev. Parametri ali lokalne spremenljivke s istim imenom v notranjih funkcijah ostanejo nespremenjeni. Makro se lahko samo neposredno pokliče in prejme eno puščično funkcijo. Dodeljevanje makra drugi spremenljivki, prenašanje več dejanskih parameter ali uporaba razgradljivih imenitnih parameter sproži `ERR_MACRO_ARG`. Imena parameter morajo biti v izvornem slovarju.

- V `i18nFile(code, file_path, root, from_lang, options)` je `code` virni kod modula, `file_path` absolutna pot do modula, `root` korenski katalog komponente, `from_lang` pa izvorni jezik. `options` vsebuje `mode`, `manifest` in `demo_manifest`; `mode` je lahko `dev`, `prod` ali `comp`, zadnija dva pa sta manifesti, ki ju generira `compileNt`. Če makro ni uvožen, vrne `undefined`, klicatelj pa obdrža izvirno vsebino. Po zadetku makra vrne `{ code, map }`; v samostojni način komponente `comp` se izvorna mapa ne ustvari, `map` je `null`.
- Kompilator išče izvorni slovar od trenutnega modula navzgor do `demo/` ali korenega projekta. Vhodna točka komponente in pomožni moduli v podkatalogih upoštevajo isto pravilo.
- Razvojni način `dev` preverja imena ključev neposredno z izvornim slovarjem, razgradnja poteka po imenu ključa, `i18nDev` pa se samodejno uvozi iz `$i18n/dev.js`. Vroče osveževanje omogoča prilagoditev vrstnega reda vnosov. `devLangCode` prevede samo zahtevano komponento in jezik.
- Klicni funkciji v produkcijskem načinu se razgradijo po številskih kazalnikih izvornega slovarja. Če ima `copy` kazalnik 0 in `failed` kazalnik 2, se klicna funkcija `(failed, copy) => …` prevede v `({2:failed,0:copy}) => …`.
- Produkcijski način `prod` na podlagi `manifest` ustvari `i18nReg`, na podlagi `demo_manifest` pa za spletno predstavitev ustvari `i18nDemo`. Samostojni način komponente `comp` z `i18nComp(import.meta.url, …)` poišče lastni jezikovni paket komponente.

Od `@webc.site/compile/intl/compile.js` uvožena pomožna funkcija za prevajanje jezikov:

- `devLangCode(comp_dir, from_lang, lang)`: prebere izvorni slovar komponente in vnose določenega jezika ter vrne kod jezikovnega paketa modula za razvojni način. Če ciljni jezik ni na voljo, se uporabi izvorni jezik.
- `compRead(dir, from_lang)`: prebere vse jezike komponente in vrne `{ keys, lang_li, fb_li, lang_map }`; brez izvornega slovarja vrne `undefined`. `keys` je preslikava imen ključev na številne kazalnike, `lang_map` pa preslikava jezikov na objekte slovarjev.

### Objava samostojne komponente

`webc dl` neposredno prebere slovar posamezne komponente, s ponovno uporabo `compAssets` ustvari jezikovne pakete ter izogiba rekurzivnemu pregledovanju in mešanju vnosov iz podkatalogov.

Iz `@webc.site/compile/pub.js` se uvozi `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. `code` je virni kod modula za objavo, `comp` je ime komponente, če ni navedeno, se obravnava kot skupni blok, `min_css` je stilsko besedilo, vključeno v klic `cssLoad`, `svg_hash_li` pa je seznam deljenih SVG hashih, ki jih je treba uvoziti v glavi modula. Funkcija vrne prerazpisan virni kod, ki relativne poti prenosne različice prerazpiše v CDN poti, vstavi CSS in skupni SVG ter preklopi uvožen klic `i18nComp` na `./i18n/<comp>/`.

Globalne privzete nastavitve komponente so v `default.js` v istem katalogu. `webc dl` ohrani urejevalen virni kod in zbere njegove odvisnosti, `webc pub` pa vhodno točko objavi kot `imeKomponente.default.js` ter sinhrono prerazpiše relativne uvoze proti `./_.js` in drugim komponentam.

### Orodja za datoteke in tipe

Uvoženo iz `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: normalizira pot v POSIX pot s poševnicami, prazna vrstica vrne `'.'`.
- `realDir(path_str)`: normalizira dejansko pot kataloga po razrešitvi simboličnih povezav, če pot ne obstaja, vrne razrešeno absolutno pot.
- `isDir(path_str)`: preveri, ali pot obstaja in je katalog.
- `isPathIn(parent, child)`: preveri, ali je `child` znotraj `parent` ali enak `parent`.
- `dirClean(dir)`: rekurzivno izbriše katalog in ga ponovno ustvari praznega.
- `fileCopy(src, dst)`: ustvari nadrejni katalog cilja in kopira datoteko.
- `sha(input, len = 12, enc = 'base64url')`: izračuna odsek povzetka SHA-256.
- `csvSplit(li = [])`: razdeli seznam parametrov, ločenih z vejicami, odpravi podvojitve in prazne vnose.
- `pkgVerRead(dir, fallback = '0.1.0')`: prebere številko različice iz `package.json` v ciljnem katalogu.

Iz `@webc.site/compile/escape.js` se uvozijo `attrEsc(val)`, `htmlEsc(val)` in `xmlEsc(val)`, ki se uporabljajo za ukanjanje vrednosti atributov, HTML besedila oziroma XML besedila. Vse tri funkcije ukanejo `&`, `<`, `>` in `"`; zadnji dve enodatnik ukanita oziroma v `&#39;` in `&apos;`.

Iz `@webc.site/compile/type.js` uvozite funkcije za prepoznavo tipov `isStr(val)`, `isArr(val)`, `isBuf(val)` in `isObj(val)`. Te prepoznavajo osnovne tipe po konstruktorju in ne uporabljajo `typeof` niti preverjanj med različnimi področji (realm).

### Orodja za pregled in AST

Iz `@webc.site/compile/scan.js` se uvozijo:

- `dirSubList(dir)`: vrne seznam imen podimenikov v imeniku `dir`, razporejenih po imenu, pri čemer so prezrti elementi, ki se začnejo s piko.
- `walkFiles(dir, skip_name = '')`: rekurzivno vrne poti vseh datotek v imeniku `dir` in omogoča preskok vrhnjih elementov z določenim imenom.
- `compScan(ui_root)`: pretraži imenike komponent, ki vsebujejo `_.js` ali `_.styl`, in vrne seznam `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: združi jezikovne kode iz komponent in dodatnih imenikov ter vrne urejen seznam brez podvojkov. V `comp_li` je mogoče predati obstoječ rezultat `compScan` za ponovno uporabo.

Uvoz iz `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: s pomočjo oxc razparsa ESM in vrne AST programa; ob sintaktični napaki vrže `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: z oxc `Visitor`em prečka AST; `handlers` so preslikava, kjer so ključi tipi vozlišč.

### compileNt

Uvoz `compileNt` in `checkNt` iz `@webc.site/compile/nt.js`. Seznam imenikov se poda kot prvi parameter. Vsak klic samostojno prebere konfiguracijo, zato je mogoča vzporedna kompilacija.

`await compileNt(dir_li, options)` pretraži zapise `i18n/<jezik>/_.nt` v navedenih imenikih in jih prek [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ter [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) prevede v jezikovne pakete:

- `options` je mogoče izpustiti. `cwd` privzeto uporabi trenutni delovni imenik, `from_lang` privzeto `zh`, `mode` privzeto `prod`, `suffix` privzeto `.js`.
- `accept(dir)` pred vstopom v imenik odloči, ali naj se ta skenira. Če predate `dict_map`, lahko po imenikih hranite že razčlenjene slovarje za ponovno uporabo v isti izgradnji. Spletno mesto poimenuje vire po končnih bajtih; z nastavitvijo `suffix: null` preskočite izračun heša za vmesna imena datotek.
- Privzeto se preskoči predstavitve. Z `include_demo: true` jih vključite, z `demo_only: true` pa kompilirajte samo predstavitve. Pri zgolj kompiliranju predstavitv je dovoljena odsotnost slovarja predstavitve; vrneta se prazen seznam in prazen seznam virov. V drugih načinih se ob neuspešnem iskanju izvornega slovarja pojavi napaka.
- Izpise module ESM in po potrebi vgradi HTML-pobeg. Vsak element `manifest` vsebuje identifikator komponente `id`, preslikavo ključev v indekse `keys` in seznam jezikov `lang_li`. Slovar o
- `dev` izpiše objekte s ključi po komponentah in podpira vstavljanje in prerazporejanje vnosov med vročim posodabljanjem. `comp` za samostojne komponente in spletne predstavitve izpiše polja, ki se berejo po indeksih. Datotečna pot obeh je `<comp_key>/<lang>.js`.
- `prod` po jezikih združi polja glavnih komponent in kot ime datoteke uporabi prvih 12 znakov SHA-256 v obliki base64url; manjkajoče vnose samodejno zapolni z izvorno jezikovno različico in jih zabeleži v `diag_li`
- Vrne `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` preveri komponente in slovarje predstavitev. Če je delovni imenik izpuščen, se uporabi trenutni imenik. Če je izvorni jezik izpuščen, se preverijo vsi jeziki; če je naveden, se preveri le ta jezik.

- Zahteva, da v vsaki jezikovni mapi obstaja največ ena datoteka `_.nt`, da imena ključev ustrezajo pravilom za identifikatorje in da vrednosti izključno zajemajo niz ali polje nizov, ter preveri veljavnost spremenljivskih mest [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Skeniranje in preverjanje odvisnosti

Uvozi iz `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` vrne relativno pot, polno ime modula ter podatek o tem, ali obstaja izvoz in ali obstaja privzeti izvoz; prepozna statične uvoze, ponovne izvoze ter dinamične uvoze, ki uporabljajo niz ali predlogo brez interpolacije.
- `importScan(code, file_path = 'input.js')`: Analizira statične `import` in literalne dinamične `import()`; vrne `{ rel_li, pkg_li }`, samodejno odstrani podvojenke in filtrira vgrajena protokola `node:` in `bun:`

Uvozi `depGraph` in `depWalk` iz `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` navaja korenske imenike lokalnih in zunanjih komponent. `alias_root` je imenik, na katerega usmeri `@webc.site/ui/`. Mehke povezave ohranjajo logične poti znotraj projekta.
- `scan(file)` v vsaki gradnji razčleni isto datoteko le enkrat, pri čemer ohrani informacije o sklicevanjih in izvozih ter sprosti sintaktično drevo. `expand(spec, follow)` lahko doda datoteke, ki ustrezajo navideznim modulom in psevdonimom ogrodja.
- `dependencies(dir, demo = false, entry_li = [])` pregleda imenik in dodatne vhodne točke ter vrne preslikavo iz imenikov komponent na vmesne poti. Privzeto izpusti imenike demonstracij; datoteke demonstracij, ki so izrecno uvožene, se vključijo v preverjanje.
- `depWalk` ko doseže nov imenik, pokliče `check(dir, chain)`. Rezultati so razporejeni tako, da so odvisnosti navedene prej. Pregled zajema statične uvoze, ponovne izvoze, dinamične uvoze, naslove virov ter vključitve slogov in predlog. Dinamični uvozi, ki niso literalni, jih je treba izrecno označiti kot naložljive v času izvajanja.

### Orodja za vire SVG

- `@webc.site/compile/svgDataUrl.js` privzeto izvaža `svgDataUrl(source)`: stisne presledke in narekovaje pri preprostih SVG in vrne naslov `data:image/svg+xml,`, ki ga je mogoče neposredno zapisati v CSS. Če vsebuje besedilo, CDATA ali mešane narekovaje, ohrani prvotno strukturo.
- `@webc.site/compile/svgShare.js` privzeto izvaža `svgShare(css_map, share)`: `css_map` je preslikava ključev virov v besedilo CSS, `share(hash, definition, owner_set)` pa sprejme heš skupne definicije SVG, definicijo spremenljivke `--w_<hash>` in množico ključev virov, ki ji pripada. Kadar se posamezen vir uporabi večkrat, ostane v lastnem slogovnem listu; definicije, ki si jih deli več virov, se predajo povratnemu klicu. Funkcija na mestu prepiše `css_map`.

### Koda napak in konstante

Uvoženo iz `@webc.site/compile/const.js`:

- Številčne kode napak: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Konstante načinov: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
