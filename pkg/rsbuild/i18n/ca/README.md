# @webc.site/rsbuild

Plugin de compilació, inspector d'estils i generador d'inicialització compartida de [Rsbuild](https://rsbuild.dev/) per a webc.

S'encarrega de muntar la compilació de Stylus i la comprovació de restriccions d'estils entre components, reescriure les macros `$i18n` segons els límits de component/demostració, proporcionar paquets d'idioma sota demanda durant el desenvolupament i una interfície d'actualització en calent per SSE, i generar mapes de rutes d'execució i codi d'inicialització.

## Ús

La demostració prové de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genera una configuració amb els plugins de compilació de WebC Stylus i `$i18n`
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Valida les regles d'estil dels components (prohibit @import entre components a _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfície

### rsbuildConf

`rsbuildConf(opts = {})` genera un objecte de configuració complet de Rsbuild:

- `cwd`: directori arrel del projecte, per defecte `process.cwd()`.
- `entry`: objecte d'entrada de Rsbuild, per exemple `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: directori de sortida, relatiu a `cwd`, per defecte `'dist'`.
- `html_template`: ruta de la plantilla de pàgina; només té efecte quan el connector HTML no està desactivat.
- `asset_prefix`: prefix de les adreces dels recursos; si s'omet, s'utilitza el valor per defecte de Rsbuild.
- `clean_dist`: determina si s'ha de netejar el directori de sortida abans de la construcció; per defecte està activat en mode de producció.
- `flat_hash`: quan s'estableix a `true`, els recursos es distribueixen directament a l'arrel del directori de sortida mitjançant un hash de contingut de 12 caràcters i el sufix especificat per `flat_ext_li`. Aquest mode s'utilitza per a la vista prèvia de demostració i la construcció del lloc.
- `single_bundle`: quan s'estableix a `true`, desactiva els blocs de codi asíncrons i els estils en línia i converteix recursos com ara imatges en Data URL per generar un únic paquet offline.
- `imports`: mapeig de dependències externes; les claus són noms de mòduls o prefixos acabats en `/`. Les importacions coincidents es mantenen com a importacions externes ESM natives.
- `flat_ext_li`: llista de sufixos `[js, css, font, svg, png]` en el mode `flat_hash`; per defecte, `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: idioma d'origen, per defecte `zh`.
- `is_prod`: determina si s'ha d'activar el mode de producció; per defecte `false`. Quan s'activa, estableix `mode: 'production'` i ho transmet als connectors.
- `manifest` i `demo_manifest`: llistes de paquets d'idiomes en mode de producció, utilitzades per generar `i18nReg` i `i18nDemo`.
- `define`: taula de substitució de constants en temps de compilació.
- `disable_html`: quan s'estableix a `true`, desactiva el connector HTML.
- `emit_manifest`: quan s'estableix a `true`, genera el fitxer de manifest de Rsbuild.
- `onI18n`: callback d'actualització del diccionari `onI18n(comp_key)`; si s'omet, la actualització es difon mitjançant SSE.
- `extra_plugins`: llista de connectors de Rsbuild que s'afegeixen després dels connectors de WebC.
- `extra_alias`: alias de ruta que s'afegeixen després dels alias d'execució i que poden sobrescriure els mapejos integrats.

La configuració utilitza fixament l'entorn `web`; durant l'escolta, ignora `.git`, `node_modules` i qualsevol directori `i18n` de qualsevol nivell.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` s'exporta des de l'entrada per defecte. Tots els camps són opcionals: `cwd` per defecte és `process.cwd()`, `from_lang` per defecte és `zh`, `is_prod` per defecte és `false` i els manifestos per defecte són objectes buits.

El prefix de les sol·licituds de desenvolupament `DEV_I18N_PREFIX` i la ruta del flux d'esdeveniments `I18N_WATCH_PATH` s'exporten des de `@webc.site/rsbuild/const.js` i són, respectivament, `/_i18n/` i `/_i18n_watch`. El comportament del connector inclou:

- Abans de convertir fitxers `.styl`, s'executa `stylCheck` i després es compilen mitjançant `@1-/stylus`.
- Converteix plantilles `.pug` en mòduls d'actualització del DOM per al navegador.
- Mitjançant `i18nFile` de `@webc.site/compile`, converteix els mòduls que importen la macro `$i18n`, localitza el fitxer `i18n/<from_lang>/_.nt` més proper cap a dalt i el talla automàticament al límit del directori `demo/` per evitar que fitxers de demostració utilitzin incorrectament termes del cos d'un component d'un altre projecte.
- En mode de producció, els termes del paquet principal es compilen a partir de `manifest` per generar `i18nReg`, mentre que els del paquet de demostració es compilen a partir de `demo_manifest` per generar `i18nDemo`.
- El servidor de desenvolupament ofereix una interfície de compilació sota demanda a `/_i18n/<comp_key>/<lang>.js` i una difusió SSE a `/_i18n_watch`. Quan detecta canvis en fitxers `.nt`, crida `onI18n(comp_key)`; si s'omet, difon la actualització als clients SSE.

### boot i runtimeMapBuild

Importa des de `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: resol les rutes reals de `@webc.site/rsbuild/css.js` i `@webc.site/pugc/rt.js` i retorna `{ alias, dl_map }`. `alias` permet a Rsbuild resoldre les importacions d'execució, mentre que `dl_map` mapeja els noms de mòduls a `[nom_del_fitxer_de_descàrrega, ruta_absoluta]`.
- `i18nBootCode(opts)`: genera una cadena de codi d'inicialització d'idiomes. `opts` admet els camps següents:
  - `ui_root`: directori dels components, utilitzat per localitzar `ui/$i18n/_.js`.
  - `lang_li`: llista d'idiomes disponibles.
  - `from_lang`: idioma d'origen; per defecte, cadena buida.
  - `lang_expr`: cadena d'expressió que s'envia com a idioma inicial; si s'omet, el temps d'execució el detecta automàticament.
  - `lang_hash_li`: llista d'hashes dels paquets d'idiomes de tot el lloc; si s'envia, genera `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: prefix dels paquets d'idiomes; per defecte `'/'`.
  - `dev_watch`: quan s'estableix a `true`, importa `devWatch` des de `$i18n/dev.js` i el connecta al flux d'esdeveniments d'actualització en calent.

### stylCheck i stylCompile

S'importa de `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: comprova si els fitxers que acaben en `/_.styl` contenen regles `@import`. Si detecta referències entre components, llança un error estructurat `[10, message]` i indica que cal importar-los des del fitxer `_.js`.
- `stylCompile(code, file_path)`: executa primer `stylCheck` i després compila el codi mitjançant `@1-/stylus` per generar una cadena CSS que conserva la nidificació original. Aquest punt d'entrada s'utilitza tant per a la vista prèvia de desenvolupament com per a la construcció del lloc i la distribució de components.

### Injecció d'estils i flux d'esdeveniments

- Importat de `@webc.site/rsbuild/css.js`. Injecta el text d'estil al document especificat o al Shadow Root, elimina duplicats per contenidor i retorna el `CSSStyleSheet` o l'element `<style>` injectat; si és duplicat o no és vàlid, retorna `null`.
- Injecta al document un enllaç de fulla d'estils que apunta a `url`, elimina duplicats per adreça i retorna l'element `<link>` o `null`.
- `sseHub()`：Importat de `@webc.site/rsbuild/sse.js`, retorna `{ serve, broadcast, close }`. `serve(req, res)` assumeix la resposta SSE, `broadcast(data = 'reload')` difon un missatge i `close()` finalitza i buida tots els clients.
