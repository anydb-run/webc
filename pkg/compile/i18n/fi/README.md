# @webc.site/compile

Etendin käännösaikainen työkalukirjasto [oxc-parserin](https://www.npmjs.com/package/oxc-parser) ja [magic-stringin](https://www.npmjs.com/package/magic-string) pohjalta.

Toteuttaa kolme ydinkäännöstehtävää: uudelleenkirjoittaa komponenttien `$i18n`-kutsut, validoida ja paketoimaa `.nt`-käännöstermit kompakteiksi kielipakoiksi sekä skannata lähdekoodin suhteelliset ja kolmannen osapuolen pakiriippuvuudet.

## Käyttö

Esimerkki perustuu [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '../dom/_.js'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// Muuntaa $i18n-kallbackifunktion tuotantotilan tauluindeksikutsuksi ja generoi source mapin
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Uuttaa lähdekoodin suhteelliset moduulipolut ja kolmannen osapuolen npm-pakkausten nimet
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Tarkista ja rakenna Web ESM -kielipaketti
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: hei, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
    dir_li: ['ui'],
    cwd: work_dir,
    from_lang: 'zh'
  })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## Rajapinnat

### i18nTransform

Viedään ulos oletuslähtökohdasta `@webc.site/compile`, signatuuri `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`：

- Korvaa `@webc.site/i18n`-moduulista tulevan `$i18n`-moduulin tuonti ja käyttö `i18nReg`-moduuliin (tuotantotila) tai `i18nDev`-moduuliin (kehitystila)
- Tarkistuspalautteen on oltava nuolifunktio, ja sen parametrit saavat olla pelkkiä tunnisteita. Parametrien viittaukset muunnetaan turvallisesti käännösketjussa, jos niitä ei ole peitetty (tukee myös objektien lyhennettyä ominaisuuslaajennusta, kuten `{ hello }` -> `{ hello: _l[0] }`).
- Palauttaa `{ code, map, changed }`; jos `$i18n` ei ole mukana, palauttaa alkuperäisen `changed: false`

### Itsestään toimivan komponentin pakkausmuunnos

Samoin tuodaan oletuslähtökohdasta `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`：Kirjoita `$i18n(...)` uudelleen itsenäiseksi ESM-runtime-kutsuksi `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`：Muuttaa ensimmäisen vaiheen tuotoksissa esiintyvät `cssLoad`- ja `../`-suhteelliset tuonnit julkaisun juurihakemistorakenteeksi, lisää kompressoitua CSS:ää ja poistaa duplikaatit `./svg/<hash>.js`-viittaukset sekä ohjaa `./i18n/<comp>/`-polun uudelleen.

### Työkalujen ja versioiden lukeminen

Tuonti moduulista `@webc.site/compile/fs.js`:

- `posNorm(path_str)`：muuntaa yhtenäisesti POSIX-tyylisiksi, etumerkillä alkaviksi poluiksi
- realDir(path_str): palauttaa symbolisen linkin normalisoidun ja käsitellyn todellisen hakemistopolun
- isDir(path_str): tarkistaa, onko polussa oleva kohde olemassa ja onko se hakemisto
- `sha(input, len = 12, enc = 'base64url')`: laskee lyhennetyn SHA-256-yhteenvedon
- `csvSplit(li)`: hajottaa pilkulla erotellun paramettilistan ja poistaa päällekkäiset sekä tyhjät merkinnät
- `pkgVerRead(dir, fallback = '0.1.0')`: lukee kohdehakemiston `package.json`-version

### compileNt

Tuodaan moduulista `@webc.site/compile/nt.js`, skannataan määritellyssä hakemistossa olevat `i18n/<kieli>/_.nt`-termit ja käännetään ne kielipaketeiksi [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) - ja [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) -moduuleilla:

- Hyväksyy konfiguraation `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Tuottaa oletusarvoisesti ESM-taulukon ja nuolifunktio-moduulin sekä tarvittaessa minimalistisen HTML-merkkien siirron; jokainen `manifest`-kohta sisältää myös `lang_li`
- Kehitystilassa tai `demo_only`-tilassa tuottaa erilliset komponentti-/demopaketit muodossa `<comp_key>/<lang>.js`; tuotantotilassa kokoaa pääkomponentit kielten mukaan ja käyttää SHA-256:n 12 ensimmäisen merkin base64url-muotoa tiedostonimenä. Puuttuvat merkinnät täytetään automaattisesti lähdekielellä ja kirjataan `diag_li`-listaan
- Palauttaa `{ manifest, asset_li, diag_li }`

### checkNt

Tuodaan moduulista `@webc.site/compile/nt.js` ja suoritetaan staattisen rakenteen sekä kieliopin esitarkistus:

- Hyväksytään asetukset `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Pakotetaan jokaiselle kielihakemistolle enintään yksi `_.nt`-tiedosto, avainten nimien noudattamaan tunnistestandardia ja arvojen rajoittumaan merkkijonoihin tai merkkijonojen taulukoihin sekä tarkistetaan [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) -muuttujakohtien pätevyys

### Riippuvuuksien skannaaminen ja tarkistus

Importoidaan tiedostosta `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: analysoi staattiset `import`-lauseet ja kirjaimelliset dynaamiset `import()`-lauseet, palauttaa `{ rel_li, pkg_li }`. Poistaa automaattisesti päällekkäisyydet sekä suodattaa pois `node:`- ja `bun:`-sisäiset protokollat
- `bareImportFind(out_dir, skip_name = '')`: skannaa rekursiivisesti rakennettujen tuoteiden `.js`-tiedostot, palauttaa ensimmäisen `[rel, pkg_li]`-parin, jossa on vielä paljas npm-pakettien importti (jos kaikki on poistettu, palauttaa `null`)

### Virhekoodit ja vakiot

Tuodaan moduulista `@webc.site/compile/const.js`:

- Lukuarvoiset virhekoodit: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Reimivakiot: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
