# @webc.site/cli

`webc` komando-lerroko tresna; osagaien zangailuak sortzeko, eguneratze-bero bidezko depuraziorako, bi urratseko Web osagai independenteen eraikuntzarako, npm-ik gabe osagaiak deskargatu eta instalatzeko, hizkuntza anitzeko itzulpenak konpilatzeko eta erakusketa-estazio estatikoak eraikitzeko arduraduna.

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

Exekutuatu `webc add api` gune-eskaeren, egiaztapen-kodeen eta saio-hasteko plexuen konfigurazio lehenetsiak instalatzeko. Hasieratzean parte hartzen duten modulu bakoitzak bere `default.js` gordetzen du; tokiko aldaketak egin ondoren instalazioa berriro eginez gero, aldaketa horiek mantenduko dira. `--force` erabiliz gero, tokiko aldaketak gainidatziko dira. Ikus [Gune osoaren hasieratzea](https://webc.site/zh/ui/api).

Bi urratsean eraiki osagai independenteak eta deskargatu helburuko direktorioan.

```sh
# Lehen urratsa: ui/ direktorioa irakurgarri, bide erlatiboko eta npm-erantzunik gabeko deskargatzeko osagai bihurtzea (dist/dl)
webc dl

# Bigarren urratsa: dist/dl direktoriotik CDN/npm bidez argitaratzeko produktu konprimituak eta linean inportatzeko URLak sortzea (dist/pub)
webc pub

# Deskargatu Copy eta haren mendekotasunak npm CDN lehenetsitik src/ui direktiora (package.json aldatu gabe)
webc add Copy

# Beharren arabera, deskargatu soilik nahi den hizkuntza, eta pertsonalizatu iturria edo irteera-direktorioa
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Sortu funtzio-puruko osagaien zangailua adierazitako osagai-direktorioan; sortu aldi berean `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` eta `demo/i18n/<from>/_.nt`.

- `<name>`: Beharrezko kokaleku-parametroa, osagaiaren izena
- `--ui-dir`：osagai-liburutegiaren erro-direktorioa, balio lehenetsia `ui`
- `--from`：Iturburu-hizkuntzaren kodea, lehenetsiz `zh`

### `dev [comp]`

Abiarazi osagai bakarreko depurazio isolatua edo erakusketa-estazioaren garapen-zerbitzaria.

- `[comp]`: Osagai-izen aukeragarria; utzita, webgune osoaren erakusteko zerbitzua abiarazten da
- `--ui-dir`: Osagai-liburutegiaren erro-direktorioa, lehenetsita `ui`
- `--site-dir`：Webgunearen iturri-kodearen direktorioa, lehenetsia `site`
- `--conf, -c`: gunearen konfigurazio-fitxategiaren bidea; lehenetsiz, `<site-dir>/site.nt` irakurtzen du
- `--from`: Iturri-hizkuntzaren kodea, lehenetsita `zh`
- `--ext`: gunearen errepideen luzapena ordeztea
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

### `add <comp..>`

Lehen urratseko `dl` emaitzetatik npm mendekotasunik gabeko osagaiak eta haien mendekotasun pasiboak helburu-direktiora deskargatzen ditu, ostalariaren `package.json` aldatu gabe, eta irteera-direktorioan `cache.csv` mantentzen du tokiko eskuz aldatutako fitxategiak babesteko (aldaketa tokikoak aurkitzen direnean lehenetsita saltatzen ditu, gainidatzi gabe).

- `<comp..>`: Beharrezko kokapen-argumentua; osagai-izena (`Copy`), paketearen izen mugatua (`@scope/pkg@ver/Comp`) edo lineako URL onartzen ditu
- `--from, --src`: osagaiaren jatorria; npm pakete-izenak, tokiko direktorioak edo urruneko HTTP helbideak onartzen ditu; lehenetsiz, `@webc.site/ui`
- `-o, --out`: Helburu idazketa-direktorioa, lehenetsita `src/ui`
- `--lang`: Deskargatzeko hizkuntza-kodeen zerrenda zehazten du (iturri-hizkuntza beti mantentzen da; utzita, erabilgarri dauden hizkuntza guztiak deskargatzen dira)
- `--force`: Tokiko eskuz aldatutako fitxategiak badaude, behartu gainidaztea, lehenetsita `false`

Hainbat hizkuntzako osagaiak inportazio erlatibozko mendekotasun gisa `$i18n/_.js` erabiltzen dute. `webc dl`-k osagaiaren sarrera, sarrera horrek erreferentziatzen duen laguntza-JS modulua eta `default.js`-ko `$i18n` makroa konpilatzen ditu. `webc add`-k modulu hori automatikoki instalatzen du; bereizita instalatzeko, erabili `webc add '$i18n'`. CDN batera argitaratu ondoren, dagokiona `$i18n.js` da.

### `site [mode]`

Hautatu eraikuntza-modua `webc site app`, `webc site page` edo `webc site s3` erabiliz. Aukerarik ez badago, `page` eraikitzen da. Biltegi barruan, `bun site` erabil daiteke `webc site`-ren ordez.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` modua egokia da mugikorreko WebViewetarako. Sartze-puntua `#/zh/doc/dev` formatuko biderik baten bidez adierazten da. Orrialdeko datuak, erakusketak, sarrerak eta kode-mendekotasunak JS fitxategi bakarrean bildu egiten dira. Estiloak pakete barruan barneratzen dira, eta sistemaren letra-tipoak erabiltzen dira. Negozio-interfazeak aplikazioak ematen jarraitzen du.
- `page` moduak `page/` osoa gunearen arauzko direktorioan despliegatzen du. Biderika bakoitzak, lehenetsiz, direktorio barruko `index.html` sortzen du; `/zh/doc/dev` helbidera sartzean, aurrez errenderizatutako dokumentazioa irakur daiteke. Gune barruko saltoek beharren arabera kargatzen dituzte fitxategi JSONak. 404, RSS, gune-mapa, ikonoak eta `/c/` osagai-paketeak mantentzen dira.
- `s3` moduak, lehenik, `assets/` barruko objektuak `mime.json`-ek adierazitako Content-Type baliotara igo ditu baliabideen domeinu independente batera; ondoren, `www/` argitaratzen du. Baliabideen domeinuak gune nagusiari erreferentziak irakurtzen uztea ahalbidetu behar dio, eta gune nagusiaren Cookieen eremuak baliabideen domeinua kanpoan utzi behar du. HTML eta SEO fitxategiek gune nagusian jarraitzen dute.

Argitaratze-konfigurazioa `site/site.nt` fitxategian idatzi; modua aldatzean, moduaren izena besterik ez zaio transmititzen.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` hiru moduek partekatutako irteera-direktorio nagusia da. `ui_dir`-k osagai-bibliotekaren direktorioa zehazten du, eta `from`-k iturburu-hizkuntza.
- `page.prefix`-k baliabideen bidea zehazten du; lehenetsiz, `/a/` da. `/static/` balioa emanez gero, baliabideak `page/static/` direktorioan ere idatziko dira.
- Idatzi `s3.prefix`-an baliabideen domeinu independentearen eta bidearen balioa. Argitaratu aurretik, ordezkatu adibideko domeinua. `s3.extensionless` `false` balioan jarriz gero, fitxategi mota bakoitzaren atzizki jatorria mantenduko da.
- Bi web-moduek `ext: .html` ezar dezakete orrialdeen atzizkia mantentzeko, eta `cdn_out` baliabideen irteera-direktorio bereizi bat zehazteko. Irteera-direktorioa lan-direktorioarekiko erlatibotzat hartzen da, eta eraikuntza egitean garbitzen da; erabili, beraz, bereizitako direktorio bat.
- Goi-mailan `tran: true` ezarriz gero, eraikuntza aurretik itzulpen partziala exekutatzen da; lehenetsiz, desaktibatuta dago.

`publish`-k `site.nt`-rekin direktorio bereko JS konfigurazio-fitxategia seinalatzen du, eraikuntza garaian kargatzeko. Hurrengo adibideak Page moduari mendekotasunak paketeatzeko agintzen dio, eta S3 moduari jsDelivr-etik `icode`-ren bertsio jakin bat kargatzeko. Page moduak mapaketa bera erabiltzen badu, gehitu `page: { importmap }` esportatutako objektuan.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- `importmap`-eko giltzek moduluak zehaztasunez pareka ditzakete, edo `/`-kin amaitzen diren pakete-prefijoak bide azpiak pareka ditzakete. Prefijo-mapaketaren balioak ere `/`-kin amaitu behar du. Mapaketarik ez badago, tokiko mendekotasunak paketatzen dira. App moduak mendekotasunak beti paketatzen ditu.
- Lehenetsiz, fitxategiak diskoan bakarrik gordetzen dira. Eraikuntza garaian igo nahi badira, gehitu JS konfigurazioaren `s3` atalari `async upload(key, buf, mime)` funtzioa. `buf` datuak `prefix + key`-ri dagokion objektuan jatorrizko moduan idatzi, eta Content-Type `mime` balioan ezarri. Eraikitzaileak igotzearen amaitzea itxarongo du; igotzeak huts eginez gero, salbuespen bat bota behar du. Itzulitako balioak ez du izendapenean parte hartzen.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`. Lehenetsiz, `comp` hutsik dago, `port` balioa `3000` da eta `host` balioa `127.0.0.1`. `{ web, url }` itzultzen du; gune osoaren moduan, gainera, normalizatutako `conf` barne hartzen du.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. Lehenetsiz `dist/dl` ateratzen du eta `{ out_dir, comp_li, manifest }` itzultzen du.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Lehenetsiz `dist/dl` irakurtzen du eta `dist/pub` ateratzen du; paketearen izena `@webc.site/ui` da, eta `{ out_dir, name, version, comp_li }` itzultzen du.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`. Lehenetsiz, iturria `@webc.site/ui` da eta irteera `src/ui`. `fetchFn`-ek sareko eskaera ordezka ditzake, eta `cdn_li`-k CDN ostalarien zerrenda zehazten du. `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }` itzultzen du.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Lehenetsiz `['ui']` eskaneatzen du, modua `prod` da eta irteera `dist/i18n`; `{ manifest, lang_map, asset_li, diag_li }` itzultzen du.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. `clear` egiazkoa denean, `{ cleared }` itzultzen du; bestela, SDKren itzulpen-emaitza itzultzen du. `on_progress(ev)`-ek aurrerapen-gertaerak jasotzen ditu; gertaeraren eremuak `kind`, `done`, `total`, `hit`, `fail`, `out` eta `msg` dira. Moduluak `progressRender(plain, out)` ere esportatzen du, aurrerapenaren errendatze-atzera-deitzeko funtzioa itzultzen duena.
- `cmd/site.js`: `site(cwd)` funtzioak itzulpen-atzera-deitzeko funtzioak eta osagaien argitaratze-atzera-deitzeko funtzioak konfiguratuta dituen gunearen eraikuntza-zeregina itzultzen du; kateatze bidezko ezarpenak jarrai daitezke eta `build()` deitu.

Aukeren balio lehenetsiak `@webc.site/cli/const.js` fitxategian biltzen dira: `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` eta `DEFAULT_RETRY`.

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
