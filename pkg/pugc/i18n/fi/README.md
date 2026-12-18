# Pugin isomorfinen käännös ja inkrementaalinen DOM-päivitys

Käännä Pug-mallit palvelinpuolen HTML-renderöintifunktioksi ja selainpuolen hienojakoiseksi DOM-päivitysmoduuliksi. Selainversio ei sisällä Pug-jäsentäjää, vaan tukeutuu vain kevyeen ajonaikaiseen kirjastoon.

## Käyttö

Demo on peräisin tiedostosta [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Sama Pug-malli tuottaa samanaikaisesti sekä palvelinpuolen HTML:n että selainpuolen inkrementaalisen päivitysmoduulin
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['Komponentti', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Rajapinta

### ssrCompile

Tuo `ssrCompile` ja `ssrCompileFile` moduulista `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kääntää Pug-lähdekoodin ja palauttaa `(...args) => html` -renderöintifunktion. `filename`-parametria käytetään suhteellisten `include`-viittausten ratkaisemiseen, `basedir` on sisällytyspolkujen perushakemisto ja `param_li` määrittää renderöintifunktion parametrien nimet.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` lukee ja kääntää mallitiedoston suoraan; jos `basedir` on tyhjä, käytetään mallitiedoston hakemistoa.
- Oletusparametrit ovat `['p', 's', 'c', 'h']`; mallissa voidaan käyttää `- const [...] = p` sivudatan poimimiseen. Dynaaminen teksti ja attribuutit escapataan automaattisesti, `!=` tulostaa raakaa HTML:ää. Tukee tunnisteita, attribuutteja, ehtoja, `each`-silmukoita ja `include`-sisällytyksiä.
- Generoitu funktio riippuu vain ajonaikaisista apufunktioista eikä lataa Pug-moduulia. Mallin jäsennysvirhe heittää `ERR_PUGC_PARSE`-virheen, ja vielä tukemattoman solmutyypin kohdalla heitetään `ERR_PUGC_UNSUPPORTED`.

### domCompile

Tuo `domCompile` ja `domCompileFile` oletusportista `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kääntää itsenäiseksi ESM-moduulimerkkijonoksi. `filename` ja `basedir` ratkaisevat `include`-viittaukset, `rt_spec` määrittää ajonaikaisen moduulin spesifikaattorin ja `param_sig` määrittää moduulin oletusviennin funktion parametriallekirjoituksen.
- Moduuli vie oletuksena `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` on suoraan sivulle liitettävä dokumenttifragmentti, `node_li` on staattinen runkosolmu, `patch(...args)` päivittää paikan päällä tekstit, attribuutit, ehdot ja listat, ja `unmount()` siivoaa alisolmut.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` lukee ja kääntää mallitiedoston; kun `basedir` on tyhjä, käytetään mallitiedoston hakemistoa.
- Luettelon kääntämisen jälkeen solmuja käytetään uudelleen avaimen perusteella; virtuaalista DOMia ei ole, ja ajon aikana tuodaan vain apufunktiot.

### pugAstParse ja pugFileParse

Tuo `pugAstParse` ja `pugFileParse` tiedostosta `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` jäsentää lähdekoodimerkkijonon ja laajentaa `include`-lauseet `pug-load`-kirjaston avulla, palauttaa litistetyn Pug AST:n ja heittää jäsennyksen epäonnistuessa virheen `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` lukee ja jäsentää mallitiedoston; kun `basedir` on tyhjä, `pug-load` käyttää mallitiedoston hakemistoa.

### Attribuutti- ja ehtoapufunktiot

Tuo tiedostosta `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: HTML-tekstin ja attribuuttiarvojen escapaus.
- `attrHtml(name, val)`: luo yksittäisen HTML-attribuuttifragmentin. `null`, `undefined` ja `false` palauttavat tyhjän merkkijonon, `true` tulostaa vain attribuutin nimen, ja muut arvot escapataan ja kirjoitetaan lainausmerkkien sisään.
- `attrParts(attr_li = [], strip_key = false)`: pilkkoo `{ name, val }` -attribuuttiluettelon staattisiin fragmentteihin ja dynaamisiin lausekkeisiin, palauttaa `[parts, dynamic_class_li]` ja säilyttää attribuuttien järjestyksen. `strip_key` ohittaa `key`-attribuutin.

Tuo tiedostosta `@webc.site/pugc/analyze.js` funktio `condChain(node)`: se laajentaa sisäkkäiset Pug-ehtosolmut muotoon `[[test, block], ...]`; viimeinen `else`-haara käyttää tyhjää merkkijonoa testilausekkeena.

### Suoritusympäristö ja vakiot

- `@webc.site/pugc/rt.js` tarjoaa käännetyn tulosteen käyttämät funktiot `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` ja `$rmBlock`.
- `$tpl(html)` palauttaa fragmentin kloonausfunktion, jonka kutsuminen palauttaa `[frag, node_li]`. `$f(node)` ja `$n(node)` lukevat ensimmäisen lapsisolmun ja seuraavan sisarsolmun. `$t(node, val)` päivittää tekstin, `$a(el, key, val)` päivittää attribuutin, `$cls(...parts)` yhdistää luokkanimet, `$c(el, val)` asettaa `className`-arvon ja `$h(el, html)` asettaa luotetun HTML:n.
- `$if(anchor, branch_li)` palauttaa `[update, unmount]`, `update(index, arg_li)` vaihtaa alkuperäisessä kohdassa ja käyttää ehdollisen haaran uudelleen; `branch_li`-listan jokainen alkio on funktio, joka palauttaa renderöintiesimerkin. `$each(anchor, itemMake, keyFn)` palauttaa `[update, unmount]`, `update(list, outer_li)` käyttää listakohtia uudelleen avaimen perusteella; jos `keyFn(item, index)` jätetään pois, käytetään indeksinumeroa. `$rmBlock(node_li, un_li)` suorittaa siivousfunktiot peräkkäin ja poistaa solmulistan.
- `@webc.site/pugc/const.js` vie ulos `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` ja `VOID_TAG_SET`.
- Kääntämisohjekoodit `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) ja `OP_EACH` (6) välittävät välikieliesityksen tiedostojen `analyze.js` ja `dom.js` välillä.
