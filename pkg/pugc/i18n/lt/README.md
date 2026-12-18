# Pug izomorfus kompiliavimas ir inkrementinis DOM atnaujinimas

Pug šablonai kompiliuojami į serverio pusės HTML atvaizdavimo funkciją ir naršyklės pusės smulkios granuliavimo DOM atnaujinimo modulį. Naršyklės išvestyje nėra Pug analizatoriaus – priklauso tik nuo lengvo paleidimo laiko modulio.

## Naudojimas

Pavyzdys iš [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Tas pats Pug šablonas vienu metu generuoja serverio HTML ir naršyklės inkrementinio atnaujinimo modulį
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['komponent
console.log(domCompile(src).split('\n')[0])
```

## Sąsaja

### ssrCompile

Iš `@webc.site/pugc/ssr.js` importuokite `ssrCompile`, `ssrCompileFile`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompiliuoja Pug šaltinio kodą ir grąžina `(...args) => html` atvaizdavimo funkciją. `filename` naudojamas santykiniams `include` išanalizuoti, `basedir` – bazinis katalogas įtraukimams, o `param_li` nurodo atvaizdavimo funkcijos parametrų pavadinimus.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` tiesiogiai perskaito šabloną ir jį kompiliuoja; kai `basedir` tuščias, naudojamas šablono katalogas.
- Numatytieji parametrai – `['p', 's', 'c', 'h']`; šablone puslapio duomenis galima išgauti naudojant `- const [...] = p`. Dinaminis tekstas ir atributai automatiškai eskapuojami, o `!=` išveda žalią HTML. Palaikomos žymos, atributai, sąlygos, `each` ir `include`.
- Generuojama funkcija priklauso tik nuo paleidimo metu naudojamų pagalbinų funkcijų ir neiškelia Pug modulio. Nepavykus išanalizuoti šabloną, išmetama `ERR_PUGC_PARSE`; aptikus kol kas nepalaikomo mazgo tipo – `ERR_PUGC_UNSUPPORTED`.

### domCompile

Iš numatytojo įėjimo `@webc.site/pugc` importuokite `domCompile`, `domCompileFile`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kompiliuoja į atskiro ESM modulio eilutę. `filename` ir `basedir` naudojami `include` išanalizavimui, `rt_spec` nurodo paleidimo modulio specifikatorių, o `param_sig` – modulio numatytojo eksporto funkcijos parametrų signatūrą.
- Modulis numatytai eksportuoja `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` – dokumento fragmentas, kurį galima tiesiogiai įterpti į puslapį, `node_li` – statiniai pagrindo mazgai, `patch(...args)` vietoje atnaujina tekstą, atributus, sąlygas ir sąrašus, o `unmount()` pašalina vaikų mazgus.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` perskaito šabloną ir jį kompiliuoja; kai `basedir` tuščias, naudojamas šablono katalogas.
- Sąrašai po kompiliavimo mazgus pakartoja pagal raktą; virtualaus DOM nėra – paleidimo metu importuojamos tik pagalbinės funkcijos.

### pugAstParse ir pugFileParse

Iš `@webc.site/pugc/parse.js` importuokite `pugAstParse`, `pugFileParse`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` išanalizuoja šaltinio eilutę ir, pasitelkdama `pug-load`, išskleidžia `include`, grąžindama suplokštintą Pug AST; nepavykus išanalizuoti, išmetama `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` perskaito ir išanalizuoja šabloną; kai `basedir` tuščias, `pug-load` naudoja šablono katalogą.

### Atributų ir sąlygų pagalbinės priemonės

Iš `@webc.site/pugc/attr.js` importuokite:

- `htmlEsc(val)` – HTML teksto ir atributų verčių eskapavimas.
- `attrHtml(name, val)` – generuoja vieno HTML atributo fragmentą. `null`, `undefined` ir `false` grąžina tuščią eilutę, `true` išveda tik atributo pavadinimą, o kitos reikšmės paskestos ir įrašomos tarp dvigubų kablynių.
- `attrParts(attr_li = [], strip_key = false)` – išskaido `{ name, val }` atributų sąrašą į statinius fragmentus ir dinamines išraiškas, grąžindama `[parts, dynamic_class_li]` ir išlaikant atributų tvarką. `strip_key` praleidžia `key` atributą.

Iš `@webc.site/pugc/analyze.js` importuokite `condChain(node)`: išskleidžia įsmeigtus Pug sąlygų mazgus į `[[test, block], ...]`, paskutinėms `else` šakoms kaip testo išraiška naudojama tuščia eilutė.

### Paleidimas ir konstantos

- `@webc.site/pugc/rt.js` suteikia kompiliavimo rezultate naudojamus `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` ir `$rmBlock`.
- `$tpl(html)` grąžina fragmento klonavimo funkciją, kuri iškviečiama ir grąžina `[frag, node_li]`. `$f(node)` ir `$n(node)` atitinkamai grąžina pirmąjį vaikų mazgą ir kitą brolinį mazgą. `$t(node, val)` atnaujina tekstą, `$a(el, key, val)` atnaujina atributą, `$cls(...parts)` sujungia klasių pavadinimus, `$c(el, val)` nustato `className`, `$h(el, html)` nustato patikimą HTML.
- `$if(anchor, branch_li)` grąžina `[update, unmount]`, `update(index, arg_li)` vietoje pakeičia ir pernaudoja sąlygines šakas, kiekvienas `branch_li` elementas yra funkcija, grąžinanti atvaizdavimo instanciją. `$each(anchor, itemMake, keyFn)` grąžina `[update, unmount]`, `update(list, outer_li)` pernaudoja sąrašo elementus pagal raktą, kai `keyFn(item, index)` ne nurodyta, naudojamas indeksas. `$rmBlock(node_li, un_li)` nuosekliai atlieka valymo funkcijas ir pašalina mazgų sąrašą.
- `@webc.site/pugc/const.js` eksportuoja `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` ir `VOID_TAG_SET`.
- Kompiliavimo instrukcijų kodai `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) ir `OP_EACH` (6) naudojami perduoti tarpinę reprezentaciją tarp `analyze.js` ir `dom.js`.
