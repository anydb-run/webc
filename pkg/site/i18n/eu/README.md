# Gunearen eraikuntza-interfazea

Gunearen konfigurazioa, Markdown dokumentuak, osagaien demoak eta baliabide publikoak deskargatzeko prest dauden gune estatikoetan bihurtzen ditu, eta, beharrezkoa denean kargatzen diren interaktibo-irlak, hizkuntza-paketeak, gune-mapiak eta ikonoak sortzen ditu. `page`, `app` eta `s3` hiru modu onartzen ditu.

Importatu `init` `@webc.site/site`-tik, eta pasatu proiektuaren arbaso-direktorioa. `init(cwd)` bakoitzak zeregin independente bat sortzen du. Behar bezala deitu `setXxx` metodoei, eta ondoren exekutatu `await job.build()`. Berez, `site/site.nt` irakurtzen du, eta eraikuntza-modua `page` da. Ezarpen-metodo guztiek uneko zeregina itzultzen dute, eta kateka deitu dakieke.

## Erabilera

Demoa [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js) fitxategitik dator:

```js
import { init } from '@webc.site/site'

// Gune estatiko baten irteera eraiki, itzulpenik edo historikoaren idazketarik egin gabe
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Zereginaren metodoak

### Sarrerak eta eraikuntza-moduak

- `init(cwd = process.cwd())` metodoak eraikuntza-zeregin independente bat sortzen du.
- `setConf(path)` metodoak gunearen konfigurazio-fitxategia zehazten du; aipatu ezean, `site/site.nt` irakurtzen du.
- `setSiteDir(dir)` metodoak gunearen direktorioa zehazten du; berez, `site` da.
- `setUiDir(dir)` metodoak osagaien direktorioa zehazten du; aipatu ezean, konfigurazioko `ui_dir` edo `ui` erabiltzen du.
- `setFromLang(lang)` metodoak iturburu-hizkuntza zehazten du; aipatu ezean, konfigurazioko `from` edo `zh` erabiltzen du.
- `setMode(mode)` metodoak `page`, `app` edo `s3` aukeratzen du; berez, `page` da.
- `setOut(dir)` metodoak irteeraren arbaso-direktorioa zehazten du; aipatu ezean, konfigurazioko `out` erabiltzen du. Benetako irteera `<out>/<mode>`-n dago, eta `s3` moduan, gainera, haren barruko `www`-n. Eraikuntzak uneko moduaren irteera-direktorioa garbitzen du.
- `setCacheDir(dir)` metodoak txantiloien arbaso-direktorioa zehazten du; berez, `.cache/webc-site` da.
- `setExt(ext)` metodoak orrialdeen eruteko hedapena ezartzen du; berez, kate hutsa da, eta `app` moduan ez du inoiz hedapenik gehitzen.
- `setImportmap(enable = true)` metodoak konfigurazioko inportazio-mapak erabiltzen diren ala ez kontrolatzen du; berez, aktibatuta dago.
- `setExtensionless(enable)` metodoak baliabide estatikoen hedapena utzita geratzen den ala ez kontrolatzen du; aipatu ezean, konfigurazioko balioa erabiltzen du, eta `s3` moduan, berez, utzita geratzen da.
- `setTran(enable)` metodoak itzulpenaren atzera-deia eraikuntza aurretik deitu behar den ala ez kontrolatzen du; aipatu ezean, konfigurazioko `tran` erabiltzen du.
- `setWriteHistory(enable = true)` metodoak orrialdeen historikoa idatzi behar den ala ez kontrolatzen du; desgaituta dagoenean, dagoeneko existitzen den historikoa baino ez du irakurtzen.

### Baliabide estatikoak

- `setCdnOut(dir)` metodoak baliabideen irteera-direktorioa ezartzen du.
- `setCdnPrefix(prefix)` metodoak baliabideen helbideen aurrizkia ezartzen du, eta amaierako barra osatzen du.
- `setSuffix(suffix)` metodoak sufiji bateratua zehazten du; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` eta `setBinSuffix` metodoek baliabide mota bakoitza bereizita gainidazten dute.
- `setEmit(emit)` metodoak baliabideen idazketa pertsonalizatzen du. `emit(buf, kind, ext, hash)` metodoak baliabidearen edukia, mota-zenbakia, hedapena eta edukiko hash-a jasotzen ditu, eta baliabidearen gakoa itzultzen du. Aipatu ezean, baliabideak irteera-direktorioan idazten dira; `s3` moduan, gainera, `upload(key, buf, mime)` deitzen da.
- `setConcurrency(n = 16)` metodoak baliabideak aldi berean idazteko kudeaketa kopurua ezartzen du.

### Aurrebista eta atzera-deiak

- `setPreview(enable)` metodoak aurrebista-zerbitzu lokal bat abiarazten du eraikuntza amaitu ondoren.
- `setHost(host)` eta `setPort(port)` metodoek aurrebistaren entzute-helbidea eta ataka zehazten dituzte; aipatu ezean, konfigurazioko `preview.host` eta `preview.port` erabiltzen dira.
- `setTranslate(translate)` metodoak itzulpen-funtzio bat erregistratzen du. Itzulpena aktibatuta dagoenean, `translate(conf)` deitzen da eraikuntza aurretik.
- `setPublish(publish)` metodoak osagaiak argitaratzeko funtzio bat erregistratzen du. `page` moduan, `publish(conf, cacheDir, version)` deitzen da.

## Eraikuntza-emaitzak

`await job.build()` metodoak eraikuntza honen laburpena itzultzen du:

- `mode`: uneko eraikuntza-modua.
- `out_dir` eta `cdn_out_dir`: gunearen arbaso-direktorioaren eta baliabide estatikoen direktorioaren bide absolutuak.
- `comp_li`: eraikuntzan parte hartzen duten osagaien izenen zerrenda.
- `lang_li`: eraikuntzan erabilitako hizkuntzen zerrenda.
- `route_li`: orrialdeen irteera-bideen zerrenda, hizkuntza-aurrizkiak kenduta.
- `lang_hash_li`: hizkuntza bakoitzerako `[i18n_hash, data_hash]` baliabide-hash-en zerrenda.
- `pfx_li`: `[asset, data, i18n, font]` lau baliabide-motaren aurrizkiak.
- `font_math_key`: formula duten orrialdeek erabilitako letra-tipo matematikoaren helbidea; formula ez badago, kate hutsa da.
- `emit_cnt` eta `dedup_cnt`: idatzitako eta bikoiztasunik gabe utzitako baliabideen kopuruak.
- `page_count`: orrialde estandarizatuen kopurua, hizkuntza-kopioak eta birbideratze-orrialdeak kenduta.
- `any_math`: letra-tipo matematikoak kargatu behar dituzten orrialderik dagoen ala ez.
- `favicon_generated`: gunearen ikonoa berriro sortu den ala ez oraingoan.
- Aurrebista aktibatuta dagoenean, `url` eta `server` ere itzultzen dira; `server.stop()` erabiliz itxi daiteke zerbitzua.

## Gunearen konfigurazioa

Konfigurazio berezkoa `site/site.nt`-tik dator. Oinarrizko atalak:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` gunearen arbaso-helbidea da; `name` eta `author` orrialdeen metadatan erabiltzen dira.
- `from`, `out`, `ui_dir` eta `ext` atalek eraikuntzarako balio bereziak ematen dituzte, eta zereginaren metodoek gainidaz ditzakete.
- `pug`, `view`, `i18n`, `entry`, `history` eta `public` atalek gunearen direktorioarekiko edo proiektuaren arbasoarekiko kokalekuak adierazten dituzte.
- `doc_comp` atalak Markdown dokumentuetan erabiltzen diren osagaiak zehazten ditu; berez, `Code`, `H1`, `Md` eta `O` dira.
- `css` atalak estilo-orri globalen zerrenda adierazten du; `app` moduak baztertzen du.
- `math.font` formulaak dituzten orrialdeetarako kargatzen den letra-tipoen estilo-orria da; `md` dokumentuko estekak, edukiontzia, irudien oinarri-helbidea eta kanpoko estekak leiho berrian irekitzeko portaera kontrolatzen ditu.
- `favicon` webgunearen ikonoaren iturri-fitxategia, atzeko kolorea, marjina, izena eta gaiko kolorea kontrolatzen ditu; `app` moduan ez da ikonorik sortzen.
- `preview.host` eta `preview.port` aurrebistako zerbitzuko balio lehenetsiak dira.
- `not_found.view` 404 orriaren ikuspegia zehazten du; baztertuta geratzen bada, `pug/404.pug` fitxategia existitzen den egiaztatzen da.

### Helburuko konfigurazioa eta argitalpena

`page`, `app` eta `s3` atalek, hurrenez hurren, dagokien moduko konfigurazioa gainidazten dute; `publish`-ek seinalatzen duen JS modulua, lehenetsiz, `{ page, app, s3 }` objektua esportatzen du, eta dagokion helburuko konfigurazioan batzen da.

- `prefix` baliabide estatikoen helbidearen aurrizkia ezartzen du; `page`-k lehenetsiz `/a/` erabiltzen du, eta `s3`-k webgunearekin jatorri desberdineko helbide bat izan behar du.
- `cdn_out` baliabide estatikoen irteera-direktorioa ezartzen du; `suffix` baliabideen sufijoa ezartzen du, eta `ext` orrialdeen bide-estentsioa.
- `extensionless` baliabideen sufijoa baztertu edo ez kontrolatzen du.
- `importmap` kanpoko mendekotasunen mapaketa ezartzen du. Izeneek nahiz helbideek `/`-kin amaitu behar dute, edo biek ez dute `/`-rik izan behar. `app` moduan mendekotasun guztiak aldez aurretik paketu behar dira; inportazio-maparik ezin da utzi.
- `s3.upload` baliabidearen gakoa, edukia eta MIME mota jaso eta baliabide estatikoak igo ditu; baztertuta geratzen bada, fitxategiak tokiko direktorian bakarrik idazten dira.

### Nabigazioa eta bideak

`nav` nabigazio-elementuak definitzen ditu; elementu bakoitzak `key`, `href` eta aukerako `match` ditu. `key` itzulpen-gakoari dagokio, `href` helburuko orriaren irteera-bidea da, eta `match` egungo elementua nabarmendu behar den erabakitzeko erabiltzen da.

`route` orrialdeen iturria eta irteera definitzen ditu; elementu bakoitzaren atalak honako hauek dira:

- `src`: iturriko fitxategiaren txantiloia; `{lang}`, `{name}` eta `{path}` onartzen ditu. Baztertuta geratzen bada, irteera soilik duen orri gisa hartzen da.
- `out`: irteera-bidearen txantiloia; `src`-ko marka-eragile bera erabil daiteke.
- `view`: errendatze-ikuspegiaren izena; lehenetsiz `doc` da.
- `ignore`: baztertzeko fitxategi-izenen edo bide erlatiboen zerrenda.
- `rss`: `true` balioa emanez gero, RSS lehenetsia gehitzen da; kanalaren izena ere eska daiteke.
- `back`: itzulerako helburua; `out`, itzulpen-gakoaren `label` eta `mode` (`all` edo `mob`) ditu.
- `href_base`, `dir_base` eta `img_base`: dokumentuko esteken, edukiontziren eta irudien oinarri-helbideak gainidazten ditu.
- `ext_blank`: kanpoko estekak leiho berrian ireki behar diren gainidazten du.

Frontmatter-etan `publish: false` duten Markdown orriak baztertzen dira. Orriak irteera-bidearen arabera ordenatzen dira modu egonkorrean, eta irteera bera dutenetatik lehenengo iturri bakarrik mantentzen da.

## Fitxategi publikoak

Proiektuaren erroko `public/` webgunearen erro-bideri dagokio. Garapen-egoeran, Rsbuild-ek fitxategiak zuzenean eskaintzen ditu; `page` eta `s3` eraikitzean, webgunearen erroko direktoriora kopiatzen dira. `app` modu offlineak ez ditu fitxategi horiek barne hartzen.

- Webgunearen ikonoa, lehenetsiz, `site/logo.svg`-tik irakurtzen da; `favicon.src` erabil daiteke konfigurazio-fitxategiarekiko bide erlatibo bat zehazteko. Eraikuntzan, iturriko fitxategia jatorrizko moduan `public/favicon.svg` gisa kopiatzen da, eta `favicon.ico`, PNG eta aplikazio-zerrenda sortzen dira. Arakatzaileak `/favicon.ico`-tik irakurtzen du fitxaren ikonoa.
- Garapen-zerbitzariak ikonoaren iturri-fitxategia zaintzen du. Gorde bezain laster, ikonoa automatikoki berrsortzen da eta orria freskatzeko jakinarazpena bidaltzen da. SVGa aldi batean deskonposatu ezin bada, aurreko bertsioa mantentzen da, eta zuzendu ondoren eguneratzen jarraitzen da.
- Aplikazio-zerrendak 192 eta 512 pixeleko ikonoak eskaintzen ditu: bata gardenekoa eta bestea mozteko modukoa. Ikono moztuak eta Apple-ren ukipen-ikonoak `favicon.bg` erabiltzen dute atzeko kolore gisa. `favicon.pad` 64 unitateko koadroko alde bakarreko marjina adierazten du; lehenetsiz 12 da. Ikono moztuak gutxienez 14ko marjina izan behar du, forma karratuaren lau izkinak [eraztun seguruaren barruan](https://www.w3.org/TR/appmanifest/#icon-masks) geratzeko.
- Bidali ikonoaren iturri-fitxategia, webgunearen konfigurazioa eta eskuz mantentzen diren fitxategi publikoak. `public/`-n automatikoki sortutako ikonoak eta aplikazio-zerrendak ez dira bidali behar; fitxategi-izenak proiektuaren erroko `.gitignore`-n ageri dira.
- Lehen aldiz abiaraztean, falta den `robots.txt` sortzen da; ondoren, eskuz egindako aldaketak mantentzen dira. Domeinua aldatzean, eguneratu bere barruko webgune-maparen helbidea ere.
- Domeinuaren egiaztapen-fitxategia `public/`-n jar daiteke。 Webgune-mapa eta RSS bideen arabera sortzen dira, eta ez dute eskuz mantendu behar。

## Laguntza-esportazioak

Bidearen arabera inportatzean, eraikuntzarako ataraldi laguntzaile hauek ere eskuragarri jartzen dira:

- `@webc.site/site/conf.js`-ko `confLoad(options)`: parametroek `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` eta `importmap` jaso; webgunearen konfigurazio normalizatua itzultzen du.
- `@webc.site/site/dev.js`-k, lehenetsiz, garapen-zerbitzaria abiarazteko funtzioa esportatzen du; parametroek `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` eta `host` jaso.
- `@webc.site/site/route.js`-ko `routeScan(conf)`: `{ comp_li, lang_li, page_li }` itzultzen du.
- `@webc.site/site/public.js`-ko `publicCopy({ public_dir, out_dir, worker_file })` fitxategi publikoak kopiatzen ditu eta Service Worker bat eraikitzen du; `faviconWatch(conf, cache_dir, reload)` ikonoaren iturri-fitxategia zaintzen du.
- `@webc.site/site/history.js`-ko `historyRead(csv_path)` orrialdeen historia irakurtzen du; `historySync(csv_path, item_li, cwd, now_iso?)` historia bateratzen eta idazten du.
- [Komando-lerroko tresna](https://www.npmjs.com/package/@webc.site/cli) itzulpenetarako eta osagaien argitalpenetarako atzera-kateak konfiguratu ditu.
