# @webc.site/compile

Llibreria d'eines de compilació en temps de compilació per a front-end basada en [oxc-parser](https://www.npmjs.com/package/oxc-parser) i [magic-string](https://www.npmjs.com/package/magic-string).

Completa tres tasques de compilació nuclear: reescriure les crides a `$i18n` dins dels components, validar i empaquetar les entrades de traducció `.nt` en un paquet de llenguatge compacte, i escanejar les dependències relatives i de tercers paquets del codi font.

## Ús

Demostració presa de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Converteix les funcions de retorn de $i18n en accés per índex d'array en mode de producció, i genera un source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Extreu les rutes relatives de mòduls i els noms de paquets npm de tercers del codi font
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Verificar i construir el paquet d'idioma Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Hola, $[name]\n'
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

## Interfície

### i18nTransform

Exportat des de l'entrada per defecte de `@webc.site/compile`, amb la signatura `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Substitueix la importació i les crides de `$i18n` de `@webc.site/i18n` per `i18nReg` (mode de producció) o `i18nDev` (mode de desenvolupament)
- Valida que el retorn sigui una fletxa i que els paràmetres formals siguin identificadors purs, i reescriu de manera segura les referències de paràmetres no ombrejades dins de la cadena d'abast (admet l'expansió d'atributs simplificada d'objectes, p. ex. `{ hello }` -> `{ hello: _l[0] }`)
- Retorna `{ code, map, changed }`; quan no hi ha `$i18n`, retorna sense canvis `changed: false`

### Empaquetat i transformació de components independents

També exportat des de l'entrada per defecte de `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`：reescriure `$i18n(...)` com una crida independent a l'entorn d'execució ESM `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`：reestructurar les importacions relatives `cssLoad` i `../` del producte de la primera etapa perquè s'ajustin a l'estructura del directori arrel de publicació, injectar CSS comprimit i referències sense duplicats a `./svg/<hash>.js`, i redirigir `./i18n/<comp>/`

### Lectura d'eines i versions

importar des de `@webc.site/compile/fs.js`:

- `posNorm(path_str)`：convertir uniformement a camins amb barres POSIX
- `realDir(path_str)`：normalitzar i resoldre el camí real del directori després de processar els enllaços simbòlics
- `isDir(path_str)`：determinar si el camí existeix i és un directori
- `sha(input, len = 12, enc = 'base64url')`: calcula un resum SHA-256 truncat
- `csvSplit(li)`: separa una llista de paràmetres separats per comes i elimina duplicats i valors buits
- `pkgVerRead(dir, fallback = '0.1.0')`: llegeix la versió del fitxer `package.json` del directori especificat

### compileNt

importar des de `@webc.site/compile/nt.js` per escanejar les entrades `i18n/<idioma>/_.nt` del directori especificat i compilar-les en paquets d'idioma mitjançant [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) i [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Acepta la configuració `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- L'exportació per defecte és un array ESM amb un mòdul de funció fletxa; s'inclou una escapada HTML mínima només si cal; cada entrada del `manifest` també registra `lang_li`
- En mode desenvolupament o `demo_only`, es generen paquets independents de components/demostració amb el format `<comp_key>/<lang>.js`; en mode producció, s'agrupen els components principals per idioma i s'utilitzen els 12 primers caràcters base64url del SHA-256 com a nom de fitxer; les entrades que faltin s'omplen automàticament amb la llengua d'origen com a valor predeterminat i es registren a `diag_li`
- Torna `{ manifest, asset_li, diag_li }`

### checkNt

Importa des de `@webc.site/compile/nt.js` i executa una precomprovació de l'estructura estàtica i la sintaxi:

- Acepta la configuració `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Imposa que dins de cada directori d'idioma només hi pugui haver un únic fitxer `_.nt`, que els noms de les claus respectin les normes dels identificadors i que els valors siguin exclusivament cadenes o arrays de cadenes; a més, comprova la validesa dels espais reservats per a variables de [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Escaneig i comprovació de dependències

S'importa des de `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: analitza les importacions estàtiques `import` i les importacions dinàmiques escrites com a literals `import()`, i retorna `{ rel_li, pkg_li }`; elimina automàticament duplicats i filtra els protocols integrats `node:` i `bun:`
- `bareImportFind(out_dir, skip_name = '')`: escaneja recursivament els fitxers `.js` del resultat de la construcció i retorna la primera parella `[rel, pkg_li]` que encara conté importacions de paquets npm sense camí (si s'eliminen totes, retorna `null`)

### Codis d'error i constants

Importa des de `@webc.site/compile/const.js`:

- Codis d’error numèrics: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- Constants de mode: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
