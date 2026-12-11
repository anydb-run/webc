# @webc.site/rsbuild

WebC:lle suunnattu [Rsbuild](https://rsbuild.dev/)-käännöslisäosa, tyylien tarkistaja ja yhteinen aloituskoodin generaattori.

Vastaa Stylus-käännöksen liittämisestä ja komponenttien välistä tyylin rajoituksia tarkistamisesta, muokkaa `$i18n`-makroja komponentti- ja esittelyrajauksen mukaisesti, tarjoaa kehitysvaiheessa kielipaketteja tarpeen mukaan sekä SSE-palautusrajapinnan ja luo ajoajan polkukartan sekä aloituskoodin.

## Käyttö

Esimerkki on peräisin tiedostosta [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Luo WebC-Stylus- ja $i18n-käännöslisäosia sisältävä konfiguraatio
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Tarkista komponenttien tyylisäännöt (kielletty komponenttien väliset @import-käytöt _.styl-tiedostoissa)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Rajapinnat

### rsbuildConf

`rsbuildConf(opts)` luo täydellisen Rsbuild-määritysobjekti:

- Yleiset asetukset: `cwd`, `entry`, `out_dir` (oletusarvo `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Tulostus- ja sivuasetukset: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, tapahtumavirtapolku `I18N_WATCH_PATH` (`'/_i18n_watch'`) ja apufunktiot `compDirFind` sekä `devLangLoad` viedään oletuslähteestä:

- Suoritetaan `stylCheck` ennen `.styl`-tiedostojen muuntamista
- Kun käännetään `$i18n`-sisältöisiä `.js`-moduuleja, etsitään ylöspäin lähin `i18n/<from_lang>/_.nt`-tiedosto (rajaus tapahtuu automaattisesti `demo/`-hakemiston reunalle, jotta esittelytiedostot eivät käytä vahingossa komponentin omia merkityksiä)
- Tuotantotilassa pääpaketin merkitykset käännetään `manifest`-tiedoston avulla muotoon `i18nReg` ja esittelypaketin merkitykset `demo_manifest`-tiedoston avulla muotoon `i18nComp`; kehityspalvelimessa on sisäänrakennettu `/_i18n/<comp_key>/<lang>.js`-rajapinta tarpeen mukaan käännettäviksi tiedostoiksi sekä `.nt`-tiedostojen kuunteluun perustuva SSE-päivitysvirta

### boot ja runtimeMapBuild

Tuodaan moduulista `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: analysoi `@webc.site/i18n`:n ja sisäisen CSS-injektio-ohjelman todelliset polut sekä palauttaa synkronisesti Rsbuildin `alias`-asetukset ja `dl`-rakentamiseen tarkoitettu `dl_map`
- `i18nBootCode(opts)`: luo jaetun `langConf`-konfiguraation sekä `/_i18n_watch`-kehityskirjauksen aloituskoodin

### stylCheck ja stylCompile

Tuo moduulista `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: tarkistaa, sisältävätkö kaikki `/_.styl`-päätyiset tiedostot `@import`-sääntöjä; jos komponenttien välinen viittaus havaitaan, heitetään strukturoitu virhe, joka ohjeistaa tuomaan moduulin `_.js`-tiedostoon
- `stylCompile(code, file_path, compress = false)`: suorittaa ensin `stylCheck`in ja kääntää sitten tiedoston puhtaaksi CSS-merkkijonoksi [Stylus](https://stylus-lang.com/)-kääntimellä
