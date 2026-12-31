# Pug isomorfs kompilatsioon ja inkrementaalne DOM uuendus

Pug mallid kompilatakse serveri HTML-i renderdamisfunktsiooniks ja brauseri peenlahtise DOM uuendusmooduliks. Brauseri väljund ei sisalda Pug parsitajat, vaid sõltub ainult kergkaalulisest ajajasust.

## Kasutamine

Näide tuleneb [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Üks sama Pug mall genereerib korraga serveri HTML-i ja brauseri inkrementaalse uuenduse mooduli
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['komponent', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Liides

### ssrCompile

`@webc.site/pugc/ssr.js`-st importeeritakse `ssrCompile` ja `ssrCompileFile`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompilab Pug allikakoode ja tagastab renderdamisfunktsiooni `(...args) => html`. `filename` kasutatakse suhteliste `include`-ide lahendamiseks, `basedir` on kaasamiste baaskatal, `param_li` määrab renderdamisfunktsiooni parameetrite nimed.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` loeb mallifaili otse ja kompilab selle; kui `basedir` on tühi, kasutatakse malli asukoha kaala.
- Vaikimisi parameetriteks on `['p', 's', 'c', 'h']`; mallis saab lehe andmed välja võtta käsu `- const [...] = p` abil. Dünaamiline tekst ja atribuudid escapeeritakse automaatselt, `!=` väljastab algse HTML-i. Toetatakse sildu, atribuute, tingimusi, `each`i ja `include`i.
- Genereeritud funktsioon sõltub ainult ajaja abifunktsioonidest ega laadi Pug mooduleid. Kui malli parsimine ebaõnnestub, visatakse viga `ERR_PUGC_PARSE`; kui kohtatakse toetamata sõlme tüüpi, visatakse viga `ERR_PUGC_UNSUPPORTED`.

### domCompile

Vaikimisi sissepääsust `@webc.site/pugc` importeeritakse `domCompile` ja `domCompileFile`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kompilab sõltumatu ESM mooduli stringina. `filename` ja `basedir` kasutatakse `include`-ide lahendamiseks, `rt_spec` määrab ajaja mooduli selektori, `param_sig` määrab mooduli vaikimisi eksportfunksiooni parameetrite signatuuri.
- Mooduli vaikimisi eksportfunktsioon on `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` on dokumenti fragment, mida saab lehele otse sisestada; `node_li` on staatilised luustiku sõlmed; `patch(...args)` uuendab teksti, omadusi, tingimusi ja loendeid kohapeal; `unmount()` puhastab alasõlmed.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` loeb mallfaili ja kompileerib selle; kui `basedir` on tühi, kasutatakse malli asukohta.
- Pärast loendi kompileerimist kasutatakse sõlmi võtme järgi uuesti; virtuaalset DOM-i ei ole ja käitusajal imporditakse ainult abifunktsioone.

### pugAstParse ja pugFileParse

Impordi failist `@webc.site/pugc/parse.js` funktsioonid `pugAstParse` ja `pugFileParse`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` parsib lähtekoodi stringi ja laiendab `pug-load` abil `include`-id, tagastab tasandatud Pug AST-i; parsimise ebaõnnestumisel visatakse `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` loeb ja parsib mallifaili; kui `basedir` on tühi, kasutab `pug-load` malli asukohta.

### Atribuutide ja tingimuste abifunktsioonid

Impordi failist `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: HTML-teksti ja atribuutide väärtuste escimine.
- `attrHtml(name, val)`: loob ühe HTML-atribuudi fragmendi. `null`, `undefined` ja `false` tagastavad tühja stringi, `true` väljastab ainult atribuudi nime, muud väärtused escitakse ja kirjutatakse jutumärkide vahele.
- `attrParts(attr_li = [], strip_key = false)`: jagab `{ name, val }` atribuutide loendi staatilisteks fragmentideks ja dünaamilisteks avaldisteks, tagastab `[parts, dynamic_class_li]`, säilitades atribuutide järjekorra. `strip_key` jätab `key` atribuudi vahele.

Impordi failist `@webc.site/pugc/analyze.js` funktsioon `condChain(node)`: laiendab pesastatud Pug-i tingimussõlmed kujule `[[test, block], ...]`, viimase `else` haru testavaldistena kasutatakse tühja stringi.

### Käitusaeg ja konstandid

- `@webc.site/pugc/rt.js` pakub kompileeritud tulemuse jaoks `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` ja `$rmBlock`.
- `$tpl(html)` tagastab fragmendi kloonimisfunktsiooni, mille väljakutsumine tagastab `[frag, node_li]`. `$f(node)` ja `$n(node)` loevad esimest alamsõlme ja järgmist õesõlme. `$t(node, val)` uuendab teksti, `$a(el, key, val)` uuendab atribuute, `$cls(...parts)` ühendab klassinimesid, `$c(el, val)` määrab `className`, `$h(el, html)` määrab usaldusväärse HTML-i.
- `$if(anchor, branch_li)` tagastab `[update, unmount]`, `update(index, arg_li)` vahetab originaalpaigas tingimusliku haru, taaskasutades seda; iga `branch_li` element on funktsioon, mis tagastab renderdusinstantsi. `$each(anchor, itemMake, keyFn)` tagastab `[update, unmount]`, `update(list, outer_li)` taaskasutab loetluselemente võtme järgi; kui `keyFn(item, index)` on vahelejäänud, kasutatakse indeksi. `$rmBlock(node_li, un_li)` täidab järjest puhastusfunktsioonid ja eemaldab sõlmede nimekirja.
- `@webc.site/pugc/const.js` eksportib `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` ja `VOID_TAG_SET`.
- Kompileerimiskäsu koodid `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5） ja `OP_EACH`（6） edastavad vaheseose esituse `analyze.js` ja `dom.js` vahel.
