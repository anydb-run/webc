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

Bi urratsean eraiki npm-eko mendekotasunik gabeko osagai independentea, eta deskargatu helburuko direktorioan:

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

### `site`

Eraiki argitaratzeko moduko osagaien erakusketa-estazio estatikoa; sortu hizkuntza anitzeko HTMLa, `/ls/<lang>.json`, osagai bakoitzaren erakusteko hizkuntza-pakete independentea `/i18n/demo/<Comp>/<lang>.js` formatuan, eta `/c/` lineako osagaien argitalpen-paketea.

- `--ui-dir`: Osagai-liburutegiaren erro-direktorioa, lehenetsita `ui`
- `--site-dir`：Webgunearen iturri-kodearen direktorioa, lehenetsia `site`
- `--conf, -c`: gunearen konfigurazio-fitxategiaren bidea; lehenetsiz, `<site-dir>/site.nt` irakurtzen du
- `--from`：Iturri-hizkuntzaren kodea, lehenetsia `zh`
- `--ext`: errepide-loturen luzapena (adibidez, `.html` edo kadena hutsa)
- `--out`：Irteera-direktorioa, lehenetsia `dist/site`
- `--suffix`：Eduki-sumaren hizkuntza-pakete fitxen izen-atzipena, lehenetsia `.js`
- `--s3`: gune nagusiaren ekoizpeneko hizkuntza-paketeak [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) bidez objektu-biltegira igotzea; lehenetsiz, `false`
- `--tran`: eraiki aurretik `tran` itzulpen handikagarria exekutatzea (errotako `i18n.nt` badago, haren arauen arabera itzulpen osoa egiten du); lehenetsiz, `false`
- `--preview`: eraiki ondoren tokiko HTTP aurrebista-zerbitzaria abiaraztea (404 itzulketa barne); lehenetsiz, `false`
- `--port`：tokiko aurrebistarako ataka, lehenespena `4173`
- `--host`：tokiko aurrebistarako ostalariaren helbidea, lehenetsiz `127.0.0.1`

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
- `--from`：Itzultze-iturriaren kodea, balio lehenetsia `zh`
- `-t, --to`：Helburuko hizkuntza-kodeen arraya zehazteko; konak bereizita edo parametroa behin eta berriz ematea onartzen du
- `--api-conf`：Modeloaren interfazaren konfigurazio-fitxategiaren bidea (lehenetsita `I18N_API_CONF` edo sistemaren konfigurazio-direktorioa `i18n.site/api.nt` irakurtzen du)
- `-j, --jobs`：Itzulpen globalaren paralelitate-muga
- `--theirs`：Git gatazka-markak daudenean, txertatze-alderdia lehenesten da, balio lehenetsia `false`
- `--purge`：Helburuko direktoriko itzulpen-almacuna garbitu eta irten, ez du itzulpen-interfazea deitzen, balio lehenetsia `false`
- `--check`：Itzulpena egin aurretik `.nt` egituraren egiaztapena egiten da, `--no-check` erabiliz gainda daiteke, balio lehenetsia `true`
- `--plain`：Itzulpenaren aurrerapena lerroka irteera behartzen du, balio lehenetsiz aurrerapen-barra terminalean automatikoki freskatzen da, balio lehenetsia `false`
- `--quiet`：Itzulpen aurrerapenaren erreal-orko irteera desaktibatzen du, balio lehenetsia `false`
- `--retry`：fitxategi batzuk huts eginbaztenean, itzulpen osagarriaren berr-saiaketa automatikoko bira-kopurua, lehenetsia `3`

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

`--s3` aktibatzean, [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) bidez igotzen dira hizkuntza-paketeak, edukien hasharen arabera; `--suffix` aukerak zehazten du hedadura duten objektuetan ala hedadurarik gabeko objektuetan idatzi behar diren.
