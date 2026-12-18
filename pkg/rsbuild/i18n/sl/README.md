# @webc.site/rsbuild

Kompilacijski vtičnik, preverjevalec sloga in generator skupne inicializacije za webc, zasnovan za [Rsbuild](https://rsbuild.dev/).

Odgovarja za priklop kompilacije Stylus in preverjanje omejitev sloga med komponentami, predelavo makrov `$i18n` glede na meje komponent in predstavitev, zagotavljanje jezikovnih paketov po meri v razvoju ter vmesnika za SSE vroče osveževanje, ob tem pa ustvari preslikave poti v času izvajanja in inicializacijsko kodo.

## Uporaba

Predstavitev je na voljo v [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Ustvari konfiguracijo z vtičnikoma za kompilacijo WebC Stylus in $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Preveri pravila slogov komponent (prepoveduje @import med komponentami v datotekah _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Vmesniki

### rsbuildConf

`rsbuildConf(opts = {})` ustvari celoten konfiguracijski objekt za Rsbuild:

- `cwd`: korenski imenik projekta, privzeto `process.cwd()`.
- `entry`: vhodni objekt za Rsbuild, na primer `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: izhodni imenik, relativno glede na `cwd`, privzeto `'dist'`.
- `html_template`: pot do predloge strani, ki velja le, če vtičnik HTML ni onemogočen.
- `asset_prefix`: predpona naslova virov; če je izpuščena, se uporabi privzeta vrednost Rsbuild.
- `clean_dist`: ali je treba izhodni imenik počistiti pred gradnjo, privzeto je vklopljeno v produkcijskem načinu.
- `flat_hash`: če je nastavljeno na `true`, se viri razporedijo neposredno v korenski imenik izhoda, pri čemer se uporabljajo 12-mestna vsebinska hešna vrednost in končnica, določena s `flat_ext_li`. Predogled predstavitve in gradnja spletnega mesta uporabljata ta način.
- `single_bundle`: če je nastavljeno na `true`, se onemogočijo asinhroni bloki kode in vstavljene sloge, slike ter drugi viri pa se pretvorijo v Data URL, s čimer se ustvari en sam paket za uporabo brez povezave.
- `imports`: preslikava zunanjih odvisnosti; ključi so imena modulov ali predpone z znakom `/` na koncu, ujemajoči se uvozi pa se ohranijo kot izvorni zunanji uvozi ESM.
- `flat_ext_li`: seznam pripon `[js, css, font, svg, png]` v načinu `flat_hash`, privzeto `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: izvorni jezik, privzeto `zh`.
- `is_prod`: ali je omogočen produkcijski način, privzeto `false`. Po omogočitvi nastavi `mode: 'production'` in to vrednost posreduje vtičniku.
- `manifest` in `demo_manifest`: seznam jezikovnih paketov v produkcijskem načinu, ki se uporablja za ustvarjanje `i18nReg` in `i18nDemo`.
- `define`: tabela za nadomestitev konstant med prevajanjem.
- `disable_html`: če je nastavljena na `true`, se HTML vtičnik izklopi.
- `emit_manifest`: če je nastavljena na `true`, se ustvari datoteka s seznamom Rsbuild.
- `onI18n`: povratni klic za posodobitev slovarja `onI18n(comp_key)`; če je izpuščen, se osvežitev odda prek SSE oddajanja.
- `extra_plugins`: seznam vtičnikov Rsbuild, ki se doda za WebC vtičnik.
- `extra_alias`: potni psevdonimi, ki se dodajo za runtime psevdonime in lahko prekrijejo vgrajena preslikavanja.

Konfiguracija vedno uporablja okolje `web`; med poslušanjem se ignorirajo `.git`, `node_modules` in imeniki `i18n` na poljubni ravni.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` se izvozi iz privzetega vhoda, vsa polja so lahko izpuščena, `cwd` privzeto `process.cwd()`, `from_lang` privzeto `zh`, `is_prod` privzeto `false`, manifest privzeto prazn objekt.

Predpona razvojnega zahtevka `DEV_I18N_PREFIX` in pot pretoka dogodkov `I18N_WATCH_PATH` se izvozita iz `@webc.site/rsbuild/const.js`, in sicer `/_i18n/` oziroma `/_i18n_watch`. Obnašanje vtičnika vključuje:

- Pred pretvorbo `.styl` se izvede `stylCheck`, nato pa se datoteka prevede s `@1-/stylus`.
- Predloge `.pug` se prevedejo v module za posodabljanje DOM-a na strani brskalnika.
- S funkcijo `i18nFile` iz `@webc.site/compile` se pretvorijo moduli, ki uvažajo makro `$i18n`. Poišče se najbližja datoteka `i18n/<from_lang>/_.nt` navzgor, ob meji imenika `demo/` pa se iskanje samodejno ustavi, da se prepreči napačna uporaba izrazov iz osnovnih komponent v predstavitvenih datotekah.
- V produkcijskem načinu se izrazi glavnega paketa prevedejo prek `manifest` v `i18nReg`, izrazi predstavitvenega paketa pa prek `demo_manifest` v `i18nDemo`.
- Razvojni strežnik zagotavlja vmesnik za pretvorbo po potrebi `/_i18n/<comp_key>/<lang>.js` in SSE-potiskanje `/_i18n_watch`. Ob spremembi datoteke `.nt` se pokliče `onI18n(comp_key)`; če je izpuščena, se sporočilo odda vsem odjemalcem SSE.

### boot in runtimeMapBuild

Uvoz iz `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: razčleni dejanske poti `@webc.site/rsbuild/css.js` in `@webc.site/pugc/rt.js` ter vrne `{ alias, dl_map }`. `alias` uporablja Rsbuild za razčlenjevanje uvozov runtimea, `dl_map` pa imena modulov preslika v `[ime prenesene datoteke, absolutna pot]`.
- `i18nBootCode(opts)`: ustvari niz kode za usmerjanje jezika. `opts` podpira naslednja polja:
  - `ui_root`: imenik komponent, ki se uporablja za določitev poti `ui/$i18n/_.js`.
  - `lang_li`: seznam razpoložljivih jezikov.
  - `from_lang`: izvorni jezik, privzeto prazen niz.
  - `lang_expr`: niz izraza, ki se preda kot začetni jezik; če je izpuščen, ga zazna runtime.
  - `lang_hash_li`: seznam hešev jezikovnih paketov za celotno spletno mesto; če se preda, se ustvari `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: predpona jezikovnih paketov, privzeto `'/'`.
  - `dev_watch`: če je nastavljena na `true`, se iz `$i18n/dev.js` uvozi `devWatch` in poveže s pretokom dogodkov vročega posodabljanja.

### stylCheck in stylCompile

Uvozi iz `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: preveri, ali se v vseh datotekah, katerih ime se konča z `/_.styl`, pojavljajo pravila `@import`. Ob odkritju medkomponentnega sklica vrže strukturirano napako `[10, message]` in opozori na uvoz v `_.js`.
- `stylCompile(code, file_path)`: najprej izvede `stylCheck`, nato pa s `@1-/stylus` prevede v niz CSS, ki ohrani izvorno gnezdenje. Ta vhodna točka je skupna za razvojni ogled, gradnjo spletnega mesta in distribucijo komponent.

### Vstavljanje slogov in pretok dogodkov

- `css(txt, root = globalThis.document)`：Uvoženo iz `@webc.site/rsbuild/css.js`. Vstavi besedilo slogov v določeni dokument ali Shadow Root, odstrani podvojke glede na vsebnik in vrne vstavljeni `CSSStyleSheet` ali element `<style>`; če so slogi podvojeni ali neveljavni, vrne `null`.
- `cssLoad(url, doc = globalThis.document)`：V dokument vstavi povezavo do preglednice slogov, ki kaže na `url`, odstrani podvojke glede na naslov in vrne element `<link>` ali `null`.
- `sseHub()`：Uvoženo iz `@webc.site/rsbuild/sse.js`, vrne `{ serve, broadcast, close }`. `serve(req, res)` prevzame odziv SSE, `broadcast(data = 'reload')` posreduje sporočilo vsem odjemalcem, `close()` pa konča povezavo in očisti vse odjemalce.
