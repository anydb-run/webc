# @webc.site/compile

Frontendilise koostamisaja tööriistakogu, mis põhineb [oxc-parser](https://www.npmjs.com/package/oxc-parser) ja [magic-string](https://www.npmjs.com/package/magic-string) peal.

Teostab kolm põhilist koostamistehtust: komponentide sisesete `$i18n` heliste ümberkirjutamine, `.nt` tõlketermide kontrollimine ja pakendamine kompaktseks keelepakkiks, lähtekoodi suhteliste ja kolmande osapoole pakkude sõltuvuste skaneerimine.

## Kasutus

Näide pärineb [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '@webc.site/web'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// Muudab $i18n tagasikutsufunktsioonid tootmisrežiimi massiivi indeksipääsuks ja genereerib source mapi
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Ekstrahhib lähtekoodi suhtelised mooduli asukohad ja kolmande osapoole npm pakkude nimed
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Kontrollib ja koostab eraldi Web ESM ja Lynx JSON keelepakkude
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Tere, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## Liides

### i18nTransform

Eksporditakse `@webc.site/compile` vaikimisi sissekanalist, signatuur `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Asendab `@webc.site/i18n` päritolu `$i18n` importide ja helide `i18nReg`（tootmisrežiim）või `i18nDev`（arendusrežiim）järgi
- Kontrollib, et tagasikutsu peab olema noolefunktsioon ja kogu parameetrid peavad olema puhtad identifikaatorid; kirjutab turvaliselt ümber varjatamata parameetrid viited määratlusahelas（toetab objektide lühendatud omaduslaiendusi nagu `{ hello }` -> `{ hello: _l[0] }`）
- Tagastab `{ code, map, changed }`; kui `$i18n` ei ole seotud, tagastab originaalsena `changed: false`

### Sõltumatu komponenti pakkimine ja teisendamine

Eksporditakse samuti `@webc.site/compile` vaikimisi sissekanalist:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: kirjutab `$i18n(...)` ümber sõltumatuks ESM runtime'i heliks `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: kirjutab esimese etapi tulemusest `cssLoad` ja `../` suhtelised importid ümber avaldamise juurasukoha struktuuri, sisestab kompressitud CSSi ja dedupeeritud `./svg/<hash>.js` viited ning suunab ümber `./i18n/<comp>/`

### Faili asukoha tööriistad

Importitakse `@webc.site/compile/fs.js` failist:

- `posNorm(path_str)`: teisendab ühtseselt POSIX sirge kaldkriipsuga asukohaks
- `realDir(path_str)`: normaliseerib ja lahendab sümboolse lingi järgi tegeliku kausta asukoha
- `isDir(path_str)`: kontrollib, kas asukoht eksisteerib ja on kaust

### compileNt

Importitakse `@webc.site/compile/nt.js` failist, skaneerib määratud kaustas olevad `i18n/<keel>/_.nt` tõlketermid ning koostab [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ja [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) abil keelepakkude:

- Võtab vastu seadistuse `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- Toetab `target: 'web'`（väljastab vaikimisi ekspordi ESM massiivi ja noolefunktsioonimoodulid, vajadusel sisaltab minimalistliku HTML paogenemise）ja `target: 'lynx'`（väljastab kompaktse JSON fragmentide massiivi）
- Arendusrežiimis väljastab ühe komponenti paki `<comp_key>/<lang>.js` kujul; tootmisrežiimis koostab kõik komponendid keele kaupa ning kasutab failinimena SHA-256 esimese 12 base64url sammu, puuduvaid termeid täidab automaatselt allikeelse keele varuna ja registreerib need `diag_li`
- Tagastab `{ manifest, asset_li, diag_li }`

### checkNt

Importitakse `@webc.site/compile/nt.js` failist, teostab staatilise struktuuri ja süntaksi eelkontrolli:

- Võtab vastu seadistuse `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Jõuab iga keelekavus olema maksimaalselt üks `_.nt` fail, koodinimede peavad vastama identifikaatorite normidele ja väärtused peavad olema stringid või stringimassiivid, ning valideerib [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) muutujapaigade kehtivust

### importScan

Importitakse `@webc.site/compile/deps.js` failist, `importScan(code, file_path = 'input.js')` lahendab staatilised `import` ja kirjelduslikud dünaamilised `import()`:

- Tagastab `{ rel_li, pkg_li }`, automaatselt dedupeerib ja filtreerib `node:` ja `bun:` sisseehitatud protokolled, kasutatakse `webc add` komponentide sõltuvuste rekursiivseks lahendamiseks ja pakkude nimede kogumiseks

### Veakoodid ja konstandid

Importitakse `@webc.site/compile/const.js` failist:

- Numerilised veakoodid: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Režiimi ja sihtmärgi konstandid: `MODE_DEV`、`MODE_PROD`、`TARGET_WEB`、`TARGET_LYNX`、`IDENT_RE`
