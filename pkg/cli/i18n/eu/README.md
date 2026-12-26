# @webc.site/cli

`webc` komando-lerroko tresna osagarria; osagai-arkitektura sortzea, bero-eguneratzearen arakatzea, bi urratseko independente Web osagaiak eraikitzea, Git eta bide erlatiboetako zubi-esteketan oinarritutako osagai-sinkronizazioa, hamaizta hizkuntzako itzulpenen konpilazioa eta estatik erakusketa-guneak eraikitzea kudeatzen du.

Azpikomando bakoitza modulutzat esportatzen da aldi berean, bidearen arabera, eta programatik deitu daiteke Node edo Bun eskuizkribuetan.

## Instalazioa

Instalatu globalen komando-lerroko tresna ([Bun](https://bun.sh/) lehenik instalatu behar da):

```sh
bun i -g @webc.site/cli
```

## Erabilera

Sorta bakarra sortu eta aurrebistatu, edo erakutsi erakusketa osoa:

```sh
# Sortu osagai bat, estiloak, sarrera linguistikoak eta erakusteko txantiloia ui/Alert pean
webc new Alert

# Abiarazi liburutegi osoaren erakusketa-estazioaren garapen-zerbitzaria
webc dev

# Abiarazi osagai bakarreko depurazio-zerbitzaria
webc dev Copy
```

Bi urratsean osagai independenteak eraiki, edo guraso-karpetaetako `webc` biltegitik zubi-estekako osagaiak sinkronizatu.

```sh
# Lehen urratsa: ui/ direktorioa irakurgarri, bide erlatiboko eta npm-erantzunik gabeko deskargatzeko osagai bihurtzea (dist/dl)
webc dl

# Bigarren urratsa: dist/dl direktoriotik CDN/npm bidez argitaratzeko produktu konprimituak eta linean inportatzeko URLak sortzea (dist/pub)
webc pub

# Guraso-karpetan `../webc` klonatu edo eguneratu, proiektu-erreferentziak eskaneatu eta osagaiak eta haien menpeko menpekotasunak zubi-estekatu `ext/webc`-ra
webc add

# Osagai zehatzak zuzenean zubi-estekatu, edo `git pull` saltatuz gero biltegi lokala berrabildu
webc add Copy --no-pull
```

Itzuli eta eraiki erakusketa-estazioa edo hizkuntza-paketea:

```sh
# Egiaztatu .nt sintaxia eta exekutatu itzulpen inkrementala @i18n.site/sdk bidez
webc tran

# Itzulpen-paketeak soilik konpilatu dist/i18n direktoriora
webc i18n

# Eraiki erakusketa-estazio independente bat (bateratuta esportatzen ditu /c/ lineako osagai-paketeak eta osagai bakoitzaren arabera berandu kargatutako erakusteko hizkuntza-paketeak); tokiko aurrebista abiaraz daiteke
webc site --preview
```

## Komando-lerroko parametroak

### `new <name>`

Lehen letraren arabera zehazten da eskafaria mota. Direktorio existenteak ez dira gainidatziko.

- `webc new motionCurve` kameleoi txiki izendapena erabiltzen du, `_.js` sarrera purua eta argitaratze-atzeratuko `i18n/<from>/README.md` sortzen ditu.
- `webc new Alert` kameleoa handia izendatze erabiltzen du, osagai-sarrera, estiloak, azalpen-dokumentua, osagai-terminoa eta adibide independentea sortzen ditu.

- `<name>`: Beharrezko kokaleku-parametroa, osagaiaren izena
- `--ui-dir`：osagai-liburutegiaren erro-direktorioa, balio lehenetsia `ui`
- `--from`：Iturburu-hizkuntzaren kodea, lehenetsiz `zh`
- `--cat`: `site/compGroup.js`-n sartzeko kategoria-izena (camelCase txikia `cat_js`-ra lehenetsita)

### `check`

Estilo-unitateen egiaztaketa, erroil estatikoaren arau-zaintza, `ext/webc` lotura-sintetikoaren egiaztaketa (existitzen bada, guraso-direktorioaren `../webc/ui` araberan egiaztatuz) eta `knip` bateratuta exekutatzen dira. Akats gertatzen denean, zero ez den egoerarekin amaitzen du.

### `dev [comp]`

Abiarazi osagai bakarreko depurazio isolatua edo erakusketa-estazioaren garapen-zerbitzaria.

- `[comp]`: Osagai-izen aukeragarria; utzita, webgune osoaren erakusteko zerbitzua abiarazten da
- `--ui-dir`: Osagai-liburutegiaren erro-direktorioa, lehenetsita `ui`
- `--site-dir`：Webgunearen iturri-kodearen direktorioa, lehenetsia `site`
- `--conf, -c`: gunearen konfigurazio-fitxategiaren bidea; lehenetsiz, `<site-dir>/site.nt` irakurtzen du
- `--from`: Iturri-hizkuntzaren kodea, lehenetsita `zh`
- `--port`: Webeko depurazio-ataria, lehenetsita `3000`
- `--host`: Entzuteko ostalari-helbidea, lehenetsita `127.0.0.1`

### `dl`

Lehen urratseko konpilazioa: osagaien direktorioa irakurgarri, npm mendekotasunik gabeko ESM direktorio independente bihurtzen du (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, partekatutako exekuzio-denborakoa `_/` eta `manifest.json`).

- `--ui-dir`: Osagai-liburutegiaren erro-direktorioa, lehenetsita `ui`
- `--from`: Iturri-hizkuntzaren kodea, lehenetsita `zh`
- `--out`: Irteera-direktorioa, lehenetsita `dist/dl`
- `--tran`: Konpilatu aurretik `tran` itzulpen handikoa exekutatzen du, lehenetsita `false`

### `pub`

Bigarren urratseko konpilazioa: `dl` irteera-direktorioa soilik irakurtzen du, eta erro-direktorioan konprimatutako `<Comp>.js` (CSS txertatua, `svg/<hash>.js` desdupiduz banatua, osagai bakoitzeko `i18n/<Comp>/<lang>.js`) eta `dl/` azpidirektorioa dituen bi mailako argitalpen-paketea sortzen du.

- `--dl`: Lehen urratseko konpilazio-emaitzen direktorioa, lehenetsita `dist/dl`
- `--out`: Argitalpen-paketearen irteera-direktorioa, lehenetsita `dist/pub`
- `--name`: Sortutako `package.json` paketearen izena, lehenetsita `@webc.site/ui`
- `--ver`: Paketearen bertsio-zenbakia zehazten du; utzita, lan-direktorioko `package.json` irakurtzen du, edo `0.1.0`-ra itzultzen da

### `add [comp..]`

Ostalari-proiektuaren guraso-karpetan automatikoki klonatu edo aurreratzeko traket egin `webc` biltegia (lehenetsia `../webc`), proiektuaren iturburu-kodea eta `site.nt`-n gaitutako ikuspegi barnekoak eskaneatu ondoren, behar diren osagaiak eta haien menpeko menpekotasunak bide erlatiboetan zubi-estekatu `ext/webc`-ra. Lane-espazioan bidali gabe aldaketak daudenean edo offline moduan egonean, kopia lokala mantenduko da eta zubi-esteken sinkronizazioa jarraituko da.

- `[comp..]`: aukerako posizio-argumentua; galdezkean automatikoki eskaneatzen dira proiektu-erreferentziak, zehaztutakoan emandako osagaia eta haren menpeko menpekotasunak oinarritz zubi-estekak ezartzen dira
- `--ext, --out`: osagai kanpoko karpeta-helburua, lehenetsia `ext/webc`
- `--from`: zuzenean zehaztu `ui` karpeta lokala, `git clone` eta `git pull` saltatuz
- `--repo`: `webc` klonatzeko erabiltzen den Git biltegiaren helbidea, balio leia `https://atomgit.com/anydb/webc.git`
- `--site-dir`: ikusketa barnekoak gaitutako guneen konfigurazioak eta sarrera-direktorioak eskaneatzeko, balio leia `site`
- `--pull` / `--no-pull`: guraso-direktorian `webc` biltegia badago, `git pull` exekutatuko den edo ez, balio leia `true`
- `--list`: sinbolikoki lotutako osagaiak eta haien egoera zerrendatu
- `--check`: sinboliko lotura hutsak, aketsuak edo gatazkatsuak daudela egiaztatu; akatsa gertatzean zero ez den egoerarekin irten
- `--prune`: proiektuaren iturburu-kodexak edo menpekotasun transiboek berriki erreferentziarik ez dietuzten sinboliko loturak garbitu

Hizkuntza anitzetan lan egiten duten osagaiak erreferentzia erlatibo bidez `$i18n/_.js`-ri lotzen zaizkio. `webc dl`-k osagaiaren sarrera, sarrakak erreferentzia egiten dieten JS laguntza-moduluak eta `default.js`-ko `$i18n` makroak konpilatzen ditu. `webc add`-k automatikoki lotzen du modulua eta bere menpekotasun transiboak; berez lotzeko `webc add '$i18n'` erabiltzen da, eta CDN-era argitaratuta `$i18n.js` da.

### `site [mode]`

Hautatu eraikuntza-modua `webc site app`, `webc site page` edo `webc site s3` erabiliz. Aukerarik ez badago, `page` eraikitzen da. Biltegi barruan, `bun site` erabil daiteke `webc site`-ren ordez.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` modua egokia da mugikorreko WebViewetarako. Sartze-puntua `#/zh/doc/dev` formatuko biderik baten bidez adierazten da. Orrialdeko datuak, erakusketak, sarrerak eta kode-mendekotasunak JS fitxategi bakarrean bildu egiten dira. Estiloak pakete barruan barneratzen dira, eta sistemaren letra-tipoak erabiltzen dira. Negozio-interfazeak aplikazioak ematen jarraitzen du.
- `page`-k `page/` osoa webgunearen errolean publikatzen du. Zerbitzariak `/zh/doc/dev` `/zh/doc/dev.html`-ra mapatu behar du. Webgune barruko navigazioak JSON beharrean kargatzen du. 404, RSS, webguneko mapak, ikonoak eta `/c/` osagai-paketa mantentzen dira.
- `s3` memoria barruan bakarrik eraikitzen da. Baliabideen domeinuak baliabideen hashak eta `<hash>.md` testu osoa eskaintzen ditu; webgune nagusiak orrialdeak, indizea eta gune-mapa eskaintzen ditu. Baliabideen domeinuak webgune nagusiari domeinuz kanpoko irakurketa baimendu behar dio. Hasierako orrialdeak `index.html` erabiltzen du; gainerako orrialdeek zuzenean erabiltzen dituzte `zh`, `zh/doc/dev` eta antzeko objektu-klabeak. `/zh/` esteka zaharrak 301 bidez `/zh` helbidera bideratzen dira, bilaketa-parametroak mantenduta.

Bi online moduak webgunearen erroilean [llms.txt](https://llmstxt.org/) eta `sitemap.xml` argitaratuko dituzte. Modeloak `/llms.txt`-tik hizkuntza hautatzen du, eta gero `/zh/llms.txt`-tik dagokien Markdown edukiak bilatzen ditu. Bilaketa-motorrak `/sitemap.xml` soilik bidali behar du; hizkuntzen gzip zatiak zerrendatzen ditu. `page`-ren edukiaren helbidea `/zh/doc/dev.md` modukoa da; `s3`-ren edukiaren helbidea, aldiz, `s3.prefix` eta fitxategi-izenak osatzen dute. Ziurtatu edukiak publikoki irakur daitezkeela.

Publikazio-ezarpenak `site/site.nt`-n idatzi; `url`-k kanoniko-helbideak eta indeietako estiak absolutuak sortzen ditu.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` `page` eta `app`-ren irteeko oinarrizko direktorioa zehazten du. `from` orriak eskanatzean eta itzulketan erabiltzen den jatorrizko hizkuntza zehazten du.
- `lang.default` bisitarren hizkuntza ez bada bat etortzen erabiltzen den hizkuntza da, lehenetsia `en`; webguneak onartzen duen hizkuntza izan behar da; `lang.order` hizkuntza-menuaren lehentasun-ordua zehazten du.
- Argitaratutako orrialdeen itzulpena galdua, hutsa edo zirriborro gisa markatua badu, eraikitzean falta den guztia behin eta behin zerrendatzen du, aurreko publikazio-erroila mantenduz.
- `page.prefix`-k baliabideen bidea zehazten du; lehenetsiz, `/a/` da. `/static/` balioa emanez gero, baliabideak `page/static/` direktorioan ere idatziko dira.
- Idatzi `s3.prefix`-an baliabideen domeinu independentearen eta bidearen balioa. Argitaratu aurretik, ordezkatu adibideko domeinua. `s3.extensionless` `false` balioan jarriz gero, fitxategi mota bakoitzaren atzizki jatorria mantenduko da.
- `page`-k `cdn_out` ezarri dezake assetu-irteeko direktorio berezi bat zehazteko. Irteeko direktorioa lan-zenbakitik erlatiboki konputatzen da, eta eraikitzean garbitu egiten da; erabili, mesedez, direktorio zehatz bat.
- Goiko mailan `tran: true` ezarriz, itzulpen inkrementala exekutatzen da lokal-egitura aurretik. S3 moduak itzulpen existenteak irakurtzen ditu soilik.

`publish.js` eta `site.nt` direktorio berean daude eta eraikuntzakoan kargatzen dira. Beherako adibaketa Page-ek menpekotasunak paketatzea ahalbidetzen du eta S3k jsDelivrrik `lang`-en versio espezifikoa kargatzea ahalbidetzen du. Page-k ere mapeatze bera erabiltzen badu, esportazio-objektuan `page: { importmap }` gehitu.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap`-eko giltzek moduluak zehaztasunez pareka ditzakete, edo `/`-kin amaitzen diren pakete-prefijoak bide azpiak pareka ditzakete. Prefijo-mapaketaren balioak ere `/`-kin amaitu behar du. Mapaketarik ez badago, tokiko mendekotasunak paketatzen dira. App moduak mendekotasunak beti paketatzen ditu.
- `publish.js` fitxategian `s3.publish(assets, pages)` konfiguratu. Konpaindatzaileak zuzenean memorian manifestu osoa bildu du, eta argitalpen-itzulera amaitzeko itxaroten du. Bi objektu-multzoek bideak giltza gisa erabiltzen dituzte, eta `[Buffer, MIME mota]` balioa dute. Itzulera bat ezarri ezean, konpilazioa baino ez da egiten.
- S3 hizkuntza bidez HTMLa sortu eta konprimatzen du. Orriek finkatutako `/B.js` bidez estiloak, inportazio-mapak eta negozio-scriptak kargatzen dituzte. Hizkuntza anitzeko estiak sitemapean erregistratzen dira.
- Argitaratzean, ezarri `Content-Type` objektuaren motaren arabera. Lehenik, igo hash baliabideak. Lehen aldiz konektatzean, idatzi lehenik `B.js`, eta ondoren orrialde arruntak eta hasierako orrialdea. Ondorengo argitalpenetan, aldatu `B.js` hasierako orrialdearen ondoren. Ezarri `/B.js`-rako `Cache-Control: no-store`, eta egin dezala CDNak eta zerbitzariaren lan-hariak cache-a salbuespen.
- `webc site s3 --preview` zuzenean memorian orriak eta baliabide estatikoak ematen ditu, argitalpen-itzulera saltzen. Erro-bidea salbu, amaiera hara duen helbideek 301 bidekotzearekin amaiera hara gabeko helbidera bidaltzen dute, eta bilketa-argumentuak mantentzen dira.
- Baliabideen izenak azken edukiaren hashetik ateratzen dira. Eraikitzaileak lehenik erreferentziatutako fitxategiak prozesatzen ditu; ondoren, erreferentziak berridatzi eta goi-mailako fitxategien hashak kalkulatzen ditu. Blokeek ziklo bat eratuz gero, eraikuntza huts egiten du eta erreferentzia-katea zerrendatzen du.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` edo `-c` aukerak gunearen konfigurazio-fitxategia zehazten du; lehenetsiz, `site/site.nt` irakurtzen da.
- `--preview` aukerak aurrebistako zerbitzua abiarazten du eraikuntza ondoren; entzuteko helbidea `preview.host` eta `preview.port` balioek zehazten dute.

### `i18n`

Eskanatu direktorio barruko osagaien sarrera guztiak, eta konpilatu eta sortu garapen-egoerako hizkuntza-paketeak osagai-moduluen arabera edo ekoizpen-egoerako edukien hashen bidez laburbilduta.

- `--dir`：eskaneatu direktorioen arraya, balio lehenetsia `['ui']` da
- `--from`：Itzuli iturburu-hizkuntzaren kodea, lehenetsita `zh`
- `--mode`：konpilazio-modua; `prod` eta `dev` onartzen ditu, eta `prod` da lehenetsia
- `--suffix`：produkzio-paketearen fitxategi-izenaren atzizkia; kate huts gisa ezartzean, hash-izen hutsean ateratzen da; lehenetsita, `.js` da
- `--out`：Lokale irteera-direktorioa, balio lehenetsia `dist/i18n` da
- `--s3`：Kargatu ekoizpeneko hizkuntza-paketeak objektu-biltegira, eta idatzi itzultzen den esteka `lang_map`-era; balio lehenetsia `false` da
- `--tran`：konpilatu aurretik `tran` deitu terminoak itzultzeko, balioezina `false`
- `--include-demo`：`demo` direktorioaren barruko sarrerak barne hartu behar diren ala ez, lehenetsita `false`

### `tran`

Lehenik, erabili [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) `.nt` fitxategi bakar baten sintaxia eta interpolazio-aldagaiak egiaztatzeko; ondoren, deitu [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) sarrera eta dokumentazioa itzultzeko.

- `--dir`: itzuli beharreko direktorioen arraya; hutsik badago eta `i18n.nt` badago, konfigurazio-fitxategiaren arauen arabera exekutatuko da.
- `-c, --conf`：Zereginaren konfigurazio-fitxategiaren bidea adierazten du
- `--from`：Iturri-hizkuntzaren kodea, lehenetsia `zh`
- `-t, --to`：Helburuko hizkuntza-kodeen arraya zehazteko; konak bereizita edo parametroa behin eta berriz ematea onartzen du
- `--api-conf`：Modeloaren interfazaren konfigurazio-fitxategiaren bidea (lehenetsita `I18N_API_CONF` edo sistemaren konfigurazio-direktorioa `i18n.site/api.nt` irakurtzen du)
- `-j, --jobs`：Itzulpen globalaren paralelitate-muga
- `--theirs`：Git gatazka-markak daudenean, txertatze-alderdia lehenesten da, balio lehenetsia `false`
- `--purge`：Helburuko direktoriko itzulpen-almacuna garbitu eta irten, ez du itzulpen-interfazea deitzen, balio lehenetsia `false`
- `--check`：Itzulpena egin aurretik `.nt` egituraren egiaztapena egiten da, `--no-check` erabiliz gainda daiteke, balio lehenetsia `true`
- `--plain`：Itzulpenaren aurrerapena lerroka irteera behartzen du, balio lehenetsiz aurrerapen-barra terminalean automatikoki freskatzen da, balio lehenetsia `false`
- `--quiet`：Itzulpen aurrerapenaren erreal-orko irteera desaktibatzen du, balio lehenetsia `false`
- `--retry`：fitxategi batzuk huts eginbaztenean, itzulpen osagarriaren berr-saiaketa automatikoko bira-kopurua, lehenetsia `3`

## Programazio-interfazea

Azpikomando bakoitzaren modulua `@webc.site/cli/cmd/` direktorioan dago. Lehenetsiz esportatzen den funtzioak aukera-objektu bat edo posizioaren araberako parametroak onartzen ditu; parametroen izenak dagokion komando-lerroko aukeraren snake_case formakoak dira.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` funtzioak osagaiaren direktorioa sortzen du eta haren bide absolutua itzultzen du.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, lehenetsita `comp` hutsik, `port` `3000`, `host` `127.0.0.1`. `{ web, url }` itzultzen du; webgune-osoko moduan normalizaturiko `conf` ere badu.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. Lehenetsiz `dist/dl` ateratzen du eta `{ out_dir, comp_li, manifest }` itzultzen du.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Lehenetsiz `dist/dl` irakurtzen du eta `dist/pub` ateratzen du; paketearen izena `@webc.site/ui` da, eta `{ out_dir, name, version, comp_li }` itzultzen du.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, guraso-direktorioko `webc` biltegia klonatu edo berritu, eta helbide erlatibo bidez osagaiak eta menpekotasun transiboak sinbolikoki lotu; `{ created, skipped, repo, action }` itzultzen du; gainera, `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` eta egoera-konstanteak `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN` esportatzen ditu.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Lehenetsiz `['ui']` eskaneatzen du, modua `prod` da eta irteera `dist/i18n`; `{ manifest, lang_map, asset_li, diag_li }` itzultzen du.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. `clear` egiazkoa denean, `{ cleared }` itzultzen du; bestela, SDKren itzulpen-emaitza itzultzen du. `on_progress(ev)`-ek aurrerapen-gertaerak jasotzen ditu; gertaeraren eremuak `kind`, `done`, `total`, `hit`, `fail`, `out` eta `msg` dira. Moduluak `progressRender(plain, out)` ere esportatzen du, aurrerapenaren errendatze-atzera-deitzeko funtzioa itzultzen duena.
- `cmd/site.js`: `site(cwd)` funtzioak itzulpen-atzera-deitzeko funtzioak eta osagaien argitaratze-atzera-deitzeko funtzioak konfiguratuta dituen gunearen eraikuntza-zeregina itzultzen du; kateatze bidezko ezarpenak jarrai daitezke eta `build()` deitu.

Aukeren balio leiek `@webc.site/cli/const.js`-n pilatuta daude; barne hartzen ditu `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` eta `DEFAULT_RETRY`.

## Konfigurazio-fitxategia

### Itzulpen-zereginaren konfigurazioa `i18n.nt`

`webc tran` exekutatzean eta `--dir` adierazi gabe, lan-direktorioan `i18n.nt` bilatzen da:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: eskaneatu beharreko `i18n` direktorioaren bidea edo maskara
- `from`: iturburu-hizkuntzaren kodea
- `to`: helburu-hizkuntzen kodeen zerrenda; baztertu ezkero, onartutako hizkuntza guztietara itzultzen da

Modeloaren interfazearen konfigurazioa `api.nt`, terminologia-zerrenda `i18n.term.nt` eta itzulpen-almacenamenduaren mekanismoa [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) paketeak kudeatzen ditu batera.

### Objektu-biltegiratzearen igotzeko ingurune-aldagaiak

`webc i18n --s3` exekutatzean, [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) baliabidearen bidez hizkuntza-paketeak edukiaren hasharen arabera igotzen dira. `--suffix` aukerak zehazten du atzizkidun objektuak ala atzizkirik gabeko objektuak idatzi behar diren.
