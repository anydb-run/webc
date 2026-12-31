# Compilació isomòrfica de Pug i actualització incremental del DOM

Compila les plantilles Pug en funcions de renderització HTML per al servidor i en mòduls d'actualització granular del DOM per al navegador. El producte per al navegador no inclou el analitzador de Pug i només depèn d'un temps d'execució lleuger.

## Ús

L'exemple prové de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// La mateixa plantilla Pug genera simultàniament HTML per al servidor i un mòdul d'actualització incremental per al navegador
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['component', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Interfície

### ssrCompile

Importa `ssrCompile` i `ssrCompileFile` des de `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` compila el codi font Pug i retorna una funció de renderització `(...args) => html`. `filename` s'utilitza per resoldre els `include` relatius, `basedir` és el directori base de les rutes d'inclusió i `param_li` especifica els noms dels paràmetres de la funció de renderització.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` llegeix i compila directament el fitxer de plantilla; si `basedir` és buit, utilitza el directori on es troba la plantilla.
- Els paràmetres predeterminats són `['p', 's', 'c', 'h']`. A la plantilla pots extreure les dades de la pàgina mitjançant `- const [...] = p`. El text i els atributs dinàmics s'escapen automàticament, mentre que `!=` produeix HTML brut. Admet etiquetes, atributs, condicions, `each` i `include`.
- La funció generada només depèn de les funcions auxiliars del temps d'execució i no carrega el mòdul Pug. Si l'anàlisi de la plantilla falla, es llança `ERR_PUGC_PARSE`; si es troba un tipus de node no compatible, es llança `ERR_PUGC_UNSUPPORTED`.

### domCompile

Importa `domCompile` i `domCompileFile` des del punt d'entrada predeterminat `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` compila el codi en una cadena de mòdul ESM independent. `filename` i `basedir` s'utilitzen per resoldre els `include`, `rt_spec` especifica el descriptiu del mòdul de temps d'execució i `param_sig` especifica la signatura dels paràmetres de la funció exportada per defecte pel mòdul.
- El mòdul exporta per defecte `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` és un fragment de document que es pot inserir directament a la pàgina, `node_li` conté els nodes estàtics de l'esquelet, `patch(...args)` actualitza in situ el text, els atributs, les condicions i les llistes, i `unmount()` neteja els nodes fills.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` llegeix i compila el fitxer de plantilla; si `basedir` és buit, utilitza el directori on es troba la plantilla.
- Després de compilar una llista, els nodes es reutilitzen per clau; no hi ha cap DOM virtual i el temps d'execució només importa funcions auxiliars.

### pugAstParse i pugFileParse

Importa `pugAstParse` i `pugFileParse` des de `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` analitza la cadena de codi font i expandeix els `include` mitjançant `pug-load`. Retorna l'AST de Pug aplanat i, si l'anàlisi falla, llança `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` llegeix i analitza el fitxer de plantilla; si `basedir` és buit, `pug-load` utilitza el directori on es troba la plantilla.

### Auxiliars per a atributs i condicions

Importa des de `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: escapa text i valors d'atributs HTML.
- `attrHtml(name, val)`: genera un fragment d'atribut HTML. `null`, `undefined` i `false` retornen una cadena buida; `true` només inclou el nom de l'atribut; els altres valors s'escapen i s'escriuen entre cometes dobles.
- `attrParts(attr_li = [], strip_key = false)`: divideix una llista d'atributs `{ name, val }` en fragments estàtics i expressions dinàmiques i retorna `[parts, dynamic_class_li]`, conservant l'ordre dels atributs. Si `strip_key` és `true`, omet l'atribut `key`.

Importa `condChain(node)` des de `@webc.site/pugc/analyze.js`: descompon els nodes de condició anidats de Pug en `[[test, block], ...]`; l'última branca `else` utilitza una cadena buida com a expressió de prova.

### Temps d'execució i constants

- `@webc.site/pugc/rt.js` proporciona `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` i `$rmBlock`, utilitzats pels productes compilats.
- `$tpl(html)` retorna una funció que clona el fragment i, en executar-se, retorna `[frag, node_li]`. `$f(node)` i `$n(node)` llegeixen, respectivament, el primer node fill i el node germà següent. `$t(node, val)` actualitza el text, `$a(el, key, val)` actualitza un atribut, `$cls(...parts)` fusiona noms de classes, `$c(el, val)` estableix `className` i `$h(el, html)` estableix HTML de confiança.
- `$if(anchor, branch_li)` retorna `[update, unmount]`; `update(index, arg_li)` alterna i reutilitza la branca condicional a la posició original; cada element de `branch_li` és una funció que retorna una instància renderitzada. `$each(anchor, itemMake, keyFn)` retorna `[update, unmount]`; `update(list, outer_li)` reutilitza els elements de la llista segons la clau; quan s'omet `keyFn(item, index)`, s'utilitza l'índex. `$rmBlock(node_li, un_li)` executa seqüencialment les funcions de neteja i elimina la llista de nodes.
- `@webc.site/pugc/const.js` exporta `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` i `VOID_TAG_SET`.
- Els codis d'instruccions de compilació `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）i `OP_EACH`（6）s'utilitzen per transmetre la representació intermèdia entre `analyze.js` i `dom.js`.
