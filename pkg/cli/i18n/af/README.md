# @webc.site/cli

Die `webc`-opdragsreel-instrument, verantwoordelik vir komponent-skeletopbou, warm-herlaadjouting, tweestap onafhanklike Web-komponentbou, Git- en relatiewe-pad-simboolkoppel-gesinkomponentsinkronisering, multitaal-vertalingkompilering en statiese vertoonwerf-opbou.

Elke subopdrag word gelyktyds as 'n module per pad geëksporteer en kan programmaties in Node- of Bun-skripte aangeroep word.

## Installasie

Installeer die globale opdraglyninstrument (vereis eers [Bun](https://bun.sh/) te installeer):

```sh
bun i -g @webc.site/cli
```

## Gebruik

Skep en voorskou 'n enkele komponent of 'n volledige demonstrasiewerf:

```sh
# Genereer komponent, styl, terme en demonstrasietemplate onder ui/Alert
webc new Alert

# Begin die volledige biblioteek-demonstrasiewerf-ontwikkelingsserver
webc dev

# Begin die ontfoutingsbediener vir 'n enkele komponent
webc dev Copy
```

Bou onafhanklike komponente in twee stappe, of sinkroniseer simboolkoppelkomponente van die ouer-map se `webc`-hulpbron.

```sh
# Stap een: Kompileeer ui/ na leesbare, relatiewe-pad, nul-npm-afhanklikheid laaibare komponente (dist/dl)
webc dl

# Stap twee: Genereer vir CDN/npm-publikasie gecomprimeerde en online-URL-impoarteerbare produkte vanaf dist/dl (dist/pub)
webc pub

# Kloon of werk ../webc in die ouer-map op, skandeer projekverwysings en koppel komponente en hul transitiewe afhanklikhede met simboolkoppels na ext/webc
webc add

# Koppel spesifieke komponente eksplisiet met simboolkoppels, of slaan git pull oor om die plaaslike hulpbron te hergebruik
webc add Copy --no-pull
```

Vertaal en bou 'n vertoonste of talepakket:

```sh
# Verifieer .nt-sintaks en voer inkriementale vertaling uit via @i18n.site/sdk
webc tran

# Kompileer slegs die taalpakket na dist/i18n
webc i18n

# Bou 'n onafhanklike vertoonste (gelyktydig /c/ onlyn-komponentpakket en per-komponent vertraag-laaiing-demonstrasietalepakket uitvoer), kan 'n plaaslike voorskou begin
webc site --preview
```

## Opdraglynargumente

### `new <name>`

Die eerste letter bepaal die skelettipe. Bestaande gese word nie oorskryf nie.

- `webc new motionCurve` gebruik camelCase-benoeming en genereer 'n suiwer skrip-invoerpunt `_.js` en 'n `i18n/<from>/README.md` met 'n uitgestelde vrystelling.
- `webc new Alert` gebruik PascalCase-benoeming en genereer 'n komponent-invoer, style, dokumentasie, komponent-inskrywing en 'n onafhanklike demo.

- `<name>`: vereiste posisieparameter, komponentnaam
- `--ui-dir`: komponentbiblioteek-wortelmap, verstek `ui`
- `--from`: brontaalkode, verstek `zh`
- `--cat`: Skryf die kategorie-naam in `site/compGroup.js` (lower camelCase, standaard `cat_js`)

### `check`

Voer stile-eenheidskontroles, stasiese reëls-wagters vir die reeks, `ext/webc`-simboelkoppel-validasie (indien voorhanden, geverifieer teen ouermap `../webc/ui`) en `knip` op 'n uniforme wyse uit. Tred by 'n uitsondering af met 'n nie-nul-status.

### `dev [comp]`

Begin 'n enkele-komponent-geïsoleerde foutopsporing of vertoonste-ontwikkelingserver.

- `[comp]`: kiesbare komponentnaam, begin die volledige webwerf-demonstrasiediens wanneer weggelaat
- `--ui-dir`: komponentbiblioteek-wortelmap, verstek `ui`
- `--site-dir`: demonstrasiewerf-bronkode-map, verstek `site`
- `--conf, -c`: webwerf-konfigurasielêerpas, leeskonsiglik by verstek `<site-dir>/site.nt`
- `--from`: brontaalkode, verstek `zh`
- `--port`: Web-ontfoutingspoort, verstek `3000`
- `--host`: luistergasheer-adres, verstek `127.0.0.1`

### `dl`

Eerste stap-bou: kompileeer die komponentmap na 'n leesbare, nul-npm-afhanklikheid onafhanklike ESM-map (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, gedeelde runtye `_/` en `manifest.json`).

- `--ui-dir`: komponentbiblioteek-wortelmap, verstek `ui`
- `--from`: brontaalkode, verstek `zh`
- `--out`: uitvoermap, verstek `dist/dl`
- `--tran`: voer `tran`-inkriementale vertaling uit voor bou, verstek `false`

### `pub`

Tweede stap-bou: lees slegs die `dl`-uitvoermap, genereer 'n wortelmap wat gecomprimeerde `<Comp>.js` (inline CSS, de-dupliseer opgebreekte `svg/<hash>.js`, enkele komponentmap `i18n/<Comp>/<lang>.js`) en `dl/`-submap twee-laag publikasiepakkette bevat.

- `--dl`: eerste stap-boutekenmap, verstek `dist/dl`
- `--out`: publikasiepak-uitvoermap, verstek `dist/pub`
- `--name`: gegenereerde `package.json`-paknaam, verstek `@webc.site/ui`
- `--ver`: spesifiseer die pakweergawe, lees die huidige werkmap se `package.json` wanneer weggelaat of val terug op `0.1.0`

### `add [comp..]`

Kloon of trek outomaties die `webc`-hulpbron (standaard `../webc`) vinnig-vorentoe in die gasprojek se ouer-map, skandeer projekbronkode en ingeboude aansigte wat in `site.nt` geaktiveer is, en koppel die vereiste komponente en hul transitiewe afhanklikhede met relatiewe pade na `ext/webc`. As die werkruimte ongesirkte veranderinge bevat of aflynen is, word die plaaslike kopie behou en die simboolkoppelsinkronisering gaan voort.

- `[comp..]`: Verkiesbare posisieparameter; word weggelaat, word projekverwysings outomaties gescandeer; word opgee, word simboolkoppels geskep vir die gegewe komponente en hul transitiewe afhanklikhede
- `--ext, --out`: Doel-eksterne komponentmap, standaard `ext/webc`
- `--from`: Gee 'n plaaslike `ui`-map direk op, slaan `git clone` en `git pull` oor
- `--repo`: Die Git-hulpbronadres wat gebruik word om `webc` te kloon, standaard `https://atomgit.com/anydb/webc.git`
- `--site-dir`: Gebruik om werfkonfigurasie en ingangmap met geaktiveerde ingeboude aansigte te skandeer, standaard `site`
- `--pull` / `--no-pull`: Of `git pull` uitgevoer word wanneer die ouer-map reeds 'n `webc`-hulpbron bevat, standaard `true`
- `--list`: Lis die simboolgeoppelde komponente en statusse
- `--check`: Kontroleer of daar hangende, foute of konflikte simboolkoppels is; eindig met 'n nie-nul status by abnormiteit
- `--prune`: Maak simboolkoppels op wat nie meer deur projekbronkode of transitiewe afhanklikhede verwys word nie

Multitaal komponente is via relatiewe importe afhanklik van `$i18n/_.js`. `webc dl` kompileer die komponentingang, die hulp-JS-module wat die ingang verwys, en die `$i18n`-makro in `default.js`. `webc add` koppel outomaties hierdie module en sy transitiewe afhanklikhede; gebruik `webc add '$i18n'` om dit apart te koppel; na publikasie na CDN is die ooreenstemmend `default.js`-ekwivalent `$i18n.js`.

### `site [mode]`

Kies 'n boumodus met `webc site app`, `webc site page` of `webc site s3`. Indien weggelaat, word `page` gebou. Binne die argief kan `bun site` `webc site` vervang.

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

- `app` is geskik vir mobiele WebView. Die toegangspunt gebruik roetes in die vorm `#/zh/doc/dev`. Al die bladsydata, demonstrasies, inskrywings en kodeafhanklikhede word in een JS-lêer ingebed. Styl word binne die pakket ingebed en stelselskrifte word gebruik. Die sake-koppelvlakke word steeds deur die toepassing verskaf.
- `page` plaas die hele `page/` in die webwerf-wortel. Die bediener moet `/zh/doc/dev` karteer na `/zh/doc/dev.html`. Webwerfinterne oorgange laai JSON op aansoek. Bewaar 404, RSS, webwerf-kaart, ikone en `/c/`-komponentpakkette.
- `s3` word slegs in die geheue gebou. Die resinsiedomein verskaf gehas-hulpmiddels en die `<hash>.md`-inhoud; die hoofwebwerf verskaf webblaaie, 'n indeks en 'n sitewys. Die resinsiedomein moet kruisdomeine-lees vir die hoofwebwerf toelaat. Die tuisblad gebruik `index.html`; ander blaaie gebruik direk objeksklues soos `zh`, `zh/doc/dev` ens. Ou skakels na `/zh/` word met 'n 301-omleiding na `/zh` hergelei, met behoud van queryparameters.

Beide aanlyn-modusse publiseer [llms.txt](https://llmstxt.org/) en `sitemap.xml` in die webwerf se wortelgids. Die model kies 'n taal uit `/llms.txt`, en soek dan die ooreenkomende Markdown-hoofstuk in `/zh/llms.txt` op. Soekenjins hoef slegs `/sitemap.xml` in te dien, wat die gzip-fragmente vir elke taal oplys. Die hoofstukadres vir `page` het die vorm `/zh/doc/dev.md`; die hoofstukadres vir `s3` word saamgestel uit `s3.prefix` en die lêernaam. Verseker asseblief dat die hoofstuk publiek gelees kan word.

Skryf die publikasie-instellings na `site/site.nt`, waarin `url` gebruik word om kanonieke adresse en absolute skakels in die indeks te genereer.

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

- `out` spesifiseer die uitvoerwortelmap vir `page` en `app`. `from` spesifiseer die bronstaal wat gebruik word by blaaie-inskandering en vertaling.
- `lang.default` is die taal wat gebruik word wanneer die besoeker se taal nie ooreenstem nie, verstel is `en`, en moet 'n taal wees wat deur die webwerf ondersteun word; `lang.order` bepaal die voorkeurregeling van die taalmenu.
- Wanneer vertalings van gepubliseerde blaaie ontbreek, leeg is of as konsep gemerk is, lys die bouproses alle ontbrekende items in een gang en bewaar die vorige publikasiedirectory.
- `page.prefix` spesifiseer die hulpbronpad, met `/a/` as verstek. Wanneer dit na `/static/` verander word, word hulpbronne ook na `page/static/` geskryf.
- Vul `s3.prefix` in met die afsonderlike hulpbron-domein en pad. Vervang die voorbeelddomein voordat u vrystel. Stel `s3.extensionless` op `false` om die oorspronklike uitbreidings van verskillende lêertipes te behou.
- `page` kan `cdn_out` instel om 'n aparte bronne-uitvoermap te spesifiseer. Uitvoermaps word relatief aan die werkligging opgelos en word tydens opbou opgeskoon; gebruik 'n gewyde map.
- Wanneer `tran: true` op die hoogste vlak ingestel word, word inkrementele vertaling voor die plaaslike opbou uitgevoer. S3-modus lees slegs bestaande vertalings.

`publish.js` en `site.nt` is in dieselfde gids en word by die bouproses gelaai. Die onderstaande voorbeeld laat Page die afhanklikhede bundel en S3 'n spesifieke weergawe van `lang` van jsDelivr laai. As Page dieselfde toewysing gebruik, voeg `page: { importmap }` by die geëksporteerde objek.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Sleutels in `importmap` kan modules presies ooreenstem, of pakketvoorvoegsels wat met `/` eindig kan gebruik word om subpaaie ooreen te stem. Die waarde van 'n voorvoegseltoewysing moet ook met `/` eindig. Indien geen toewysing opgegee word nie, word plaaslike afhanklikhede ingepak. App pak altyd afhanklikhede in.
- Stel `s3.publish(assets, pages)` in in `publish.js`. Die bouer versamel die volledige lys in geheue en wag totdat die publikasie-terugroep voltooi is. Beide groepe voorwerpe gebruik 'n padnaam as sleutel en `[Buffer, MIME-tipe]` as waarde. As geen terugroep ingestel is nie, word slegs gebou.
- S3 genereer en komprimeer HTML per taal. Bladsye laai styl, import-map en applikasieskripte via die vaste `/B.js`. Meertalige skakels word in die sitokaart geskryf.
- By publikasie word `Content-Type` volgens objekstipe ingestel. Laai eers die gehashde bronne op. By die eerste aansluiting: skryf eers `B.js`, dan die gewone blaaie en die tuisblad. In latere publikasies word `B.js` na die tuisblad omgeskakel. Stel `Cache-Control: no-store` vir `/B.js` in, en laat die CDN en dienstwerkersdraad die stoor oorslaan.
- `webc site s3 --preview` verskaf bladsye en statiese hulpbronne direk uit geheue en skuif die publikasie-terugroep oor. Behalwe die wortelpad word adresse met 'n skuinsstreep aan die einde met 'n 301-oorgang na die ooreenstemmende adres sonder skuinsstreep omgelei, en queryparameters word behou.
- Die hulpbronnaam word bepaal deur die hash van die finale inhoud. Die bouer verwerk eers die verwysde lêers, herskryf dan die verwysings en bereken die hash van die oorkoepelende lêer. Indien 'n lus deur die verwerking van blokke ontstaan, misluk die bouproses en word die verwysingsketting gelys.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` of `-c` spesifiseer die sitekonfigurasie-lêer; standaard word `site/site.nt` gelees.
- `--preview` start ná die bouproses 'n voorskou-diens. Die luisteradres word deur `preview.host` en `preview.port` bepaal.

### `i18n`

Skandeer alle komponenttermes in die map, kompilieer en genereer ontwikkelingsmodus-per-komponent-module of produksiemodus-inhoud-hash-geaggegregeerde taalpakkette.

- `--dir`: skandeermap-reeks, verstek `['ui']`
- `--from`: teruggreep-brontaalkode, verstek `zh`
- `--mode`: kompileeermodus, ondersteun `prod` en `dev`, verstek `prod`
- `--suffix`: produksiepak-lêersnaamsuffiks, wanneer op 'n leë string gestel, output naakte hashingnaam, verstek `.js`
- `--out`: plaaslike uitvoermap, verstek `dist/i18n`
- `--s3`: laai produksietaalpakkette op na objek-opberging en skryf teruggegewe skakels in `lang_map`, verstek `false`
- `--tran`: roep `tran` aan om terme te vertaal voor kompilering, verstek `false`
- `--include-demo`: of terme onder die `demo`-map in te sluit, verstek `false`

### `tran`

Gebruik eers [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) om enkellaag `.nt`-sintaks en interpolasielaes te verifieer, en roep dan [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) aan om terme en dokumentasie te vertaal.

- `--dir`: te-vertaal map-reeks, wanneer leeg en `i18n.nt` bestaan, voer uit volgens konfigurasielêer-reëls
- `-c, --conf`: spesifiseer taakkonfigurasielêer-pad
- `--from`: brontaalkode, verstek `zh`
- `-t, --to`: spesifiseer teikentaalkode-reeks, ondersteun komma-geskeie of herhaalde parameteroordrag
- `--api-conf`: model-koppelvlak-konfigurasielêer-pad (verstek lees `I18N_API_CONF` of stelselkonfigurasie-map `i18n.site/api.nt`)
- `-j, --jobs`: globale vertalingskonkurrensie-beperking
- `--theirs`: wanneer Git-konflikmarke bestaan, gun die inbringkant voorrang, verstek `false`
- `--purge`: maak die teikenmap-vertaalkas leeg en tree uit, versoek nie die vertaaling-API nie, verstek `false`
- `--check`: voer `.nt`-struktuurverifikasie uit voor vertaling, kan met `--no-check` oorgeslaan word, verstek `true`
- `--plain`: geforceerde per-lyn vertalingsvordering-uitvoer, verstek verfris outomaties die vorderingsbalk in die terminal, verstek `false`
- `--quiet`: deaktiveer reëltijd-vertalingsvordering-uitvoer, verstek `false`
- `--retry`：Aantal outomatiese hervattingrondes vir omtaling wanneer sommige lêers misluk, standaard `3`

## Programmeer-koppelvlak

Elke subopdragmodule is in `@webc.site/cli/cmd/` geleë; die standaard geëksporteerde funksie neem 'n opsie-objek of posisionele parameters, en die parametername is die slangvorm van die ooreenstemmende opdragreëlopsie。

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` genereer 'n komponentkatalogus en gee die absolute pad daarvan terug。
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, verstek `comp` leeg, `port` `3000`, `host` `127.0.0.1`. Gee terug `{ web, url }`; die volledige-webwerfmodus sluit ook die genormaliseerde `conf` in.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`; standaard word na `dist/dl` uitgegee en `{ out_dir, comp_li, manifest }` word teruggegee。
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`; lees standaard `dist/dl` en gee na `dist/pub` uit; die pakketnaam is `@webc.site/ui`; gee `{ out_dir, name, version, comp_li }` terug。
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, kloon of trek die ouer-map `webc`-hulpbron en koppel komponente en transitiewe afhanklikhede met relatiewe pade, retour `{ created, skipped, repo, action }`; gee ook `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` en statuskonstantes `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN` uit.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`; skandeer standaard `['ui']`, modus `prod` en uitvoer `dist/i18n`; gee `{ manifest, lang_map, asset_li, diag_li }` terug。
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`。Wanneer `clear` waar is, word `{ cleared }` teruggegee; andersins word die SDK se vertaalresultaat teruggegee。`on_progress(ev)` ontvang vorderingsgebeurtenisse; die gebeurtenisveld sluit `kind`, `done`, `total`, `hit`, `fail`, `out` en `msg` in。Die module eksporteer ook `progressRender(plain, out)`, wat 'n terugroepfunksie vir vorderingsvertoning teruggee。
- `cmd/site.js`: `site(cwd)` gee 'n webwerf-bou-taak terug wat reeds met die vertaal-terugroep en komponentpubliseer-terugroep gekonfigureer is; verdere instellings kan kettingsgewys gedoen word en dan kan `build()` aangeroep word。

Standaardwaers van opsies is gekonsentreer in `@webc.site/cli/const.js`, insluitend `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` en `DEFAULT_RETRY`.

## Konfigurasielêers

### Vertaallys-konfigurasie `i18n.nt`

Wanneer `webc tran` uitgevoer word sonder `--dir` gespesifiseer, soek `i18n.nt` in die werkmap:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: te-skanseer `i18n`-map-pad of wyldkaartpatroon
- `from`: brontaalkode
- `to`: teikentaalkodelys, wanneer weggelaat word na alle ondersteunde tale vertaal

Model-koppelvlak-konfigurasie `api.nt`, termlys `i18n.term.nt` en vertaalkas-meganisme word uniform bestuur deur [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Objek-opberging-oplaai-omgewingsveranderlikes

Wanneer `webc i18n --s3` uitgevoer word, word taalpakkette volgens die inhouds-hash met behulp van [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) opgelaai. Gebruik `--suffix` om te bepaal of die data na 'n objek met 'n uitbreiding of na 'n objek sonder 'n uitbreiding geskryf word.
