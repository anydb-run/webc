# @webc.site/cli

`webc` opdragstreekstool, verantwoordelik vir komponent-raamwerkbou, warm-opdatering-ontwikkeling, twee-staps onafhanklike Web-komponentopbou, nul-npm komponent-aflading en -installasie, meertalige vertalingskompilasie en statiese vertoonstebou.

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

Voer `webc add api` uit om die verstekkonfigurasie vir siteversoeke, kaptchas en die aanmeldingskopskerm te installeer. Elke module wat aan die inisialisering deelneem, behou sy eie `default.js`. Plaaslike wysigings word behou wanneer die installasie herhaal word. `--force` sal plaaslike wysigings oorskry. Sien [Hele-site-inisialisering](https://webc.site/zh/ui/api) vir besonderhede.

Bou onafhanklike komponente in twee stappe en laai hulle na die teikenkatalogus af.

```sh
# Stap een: Kompileeer ui/ na leesbare, relatiewe-pad, nul-npm-afhanklikheid laaibare komponente (dist/dl)
webc dl

# Stap twee: Genereer vir CDN/npm-publikasie gecomprimeerde en online-URL-impoarteerbare produkte vanaf dist/dl (dist/pub)
webc pub

# Laai Copy en sy afhanklike komponente af van die verstek npm CDN na src/ui (sonder om package.json te verander)
webc add Copy

# Laai slegs die gespesifiseerde tale af soos vereis, en pas die bron of uitvoermap aan
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Genereer 'n suiwer funksionele komponent-raamwerk in die gespesifiseerde komponentgids en skep gelyktydig `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` en `demo/i18n/<from>/_.nt`.

- `<name>`: vereiste posisieparameter, komponentnaam
- `--ui-dir`: komponentbiblioteek-wortelmap, verstek `ui`
- `--from`: brontaalkode, verstek `zh`

### `dev [comp]`

Begin 'n enkele-komponent-geïsoleerde foutopsporing of vertoonste-ontwikkelingserver.

- `[comp]`: kiesbare komponentnaam, begin die volledige webwerf-demonstrasiediens wanneer weggelaat
- `--ui-dir`: komponentbiblioteek-wortelmap, verstek `ui`
- `--site-dir`: demonstrasiewerf-bronkode-map, verstek `site`
- `--conf, -c`: webwerf-konfigurasielêerpas, leeskonsiglik by verstek `<site-dir>/site.nt`
- `--from`: brontaalkode, verstek `zh`
- `--ext`: oorsteek die webwerf-roete-uitbreidingsnaam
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

### `add <comp..>`

Laai nul-npm-komponente en transistiewe afhanklikhede af van die eerste stap-`dl`-artefakte na die teikenmap, sonder om die gasheer se `package.json` te verander, en onderhoud `cache.csv` in die uitvoermap om plaaslik handgewysigde lêers te beskerm (plaaslike wysigings word verstek weggegaan, nie oorgeskryf nie).

- `<comp..>`: vereiste posisieparameter, ondersteun komponentnaam (`Copy`), pakbeperkte naam (`@scope/pkg@ver/Comp`) of online-URL
- `--from, --src`: komponentbron, ondersteun npm-paknaam, plaaslike gids of verre HTTP-adres, by verstek `@webc.site/ui`
- `-o, --out`: teiken-skrifmap, verstek `src/ui`
- `--lang`: spesifiseer die te-laai taalkodelys (teruggreep-brontaal word altyd behou; wanneer weggelaat, laai alle beskikbare tale af)
- `--force`: geforceerde oorsteek wanneer plaaslik handgewysigde lêers bestaan, verstek `false`

Komponente wat verskeie tale gebruik, is deur relatiewe invoer afhanklik van `$i18n/_.js`。`webc dl` kompileer die komponent se ingang, die hulp-JS-modules waarna die ingang verwys, en die `$i18n`-makro in `default.js`。`webc add` installeer hierdie module outomaties; by afsonderlike installasie gebruik `webc add '$i18n'`; nadat dit na 'n CDN gepubliseer is, stem dit ooreen met `$i18n.js`。

### `site [mode]`

Kies 'n boumodus met `webc site app`, `webc site page` of `webc site s3`. Indien weggelaat, word `page` gebou. Binne die argief kan `bun site` `webc site` vervang.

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

- `app` is geskik vir mobiele WebView. Die toegangspunt gebruik roetes in die vorm `#/zh/doc/dev`. Al die bladsydata, demonstrasies, inskrywings en kodeafhanklikhede word in een JS-lêer ingebed. Styl word binne die pakket ingebed en stelselskrifte word gebruik. Die sake-koppelvlakke word steeds deur die toepassing verskaf.
- `page` ontplooi die hele `page/`-katalogus na die wortelkatalogus van die site. Vir elke roete word standaard `index.html` in die ooreenstemmende katalogus gegenereer. Deur `/zh/doc/dev` te besoek, kan die voorafgerenderde dokumentasie gelees word. Interne oorgange laai JSON na gelang van die behoefte. 404, RSS, die sitemap, ikone en die `/c/`-komponentpakket word behou.
- `s3` laai eers die objekte onder `assets/` na 'n afsonderlike hulpbron-domein op volgens die Content-Type wat in `mime.json` aangedui word, en ontplooi dan `www/`. Die hulpbron-domein moet toegang vanaf die hoofsite toelaat, en die domeinbereik van die hoofsite se koekies moet die hulpbron-domein uitsluit. HTML- en SEO-lêers bly op die hoofsite.

Skryf die vrystellingsinstellings na `site/site.nt`. Wanneer die modus gewissel word, word slegs die modusnaam oorgedra.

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

- `out` is die gemeenskaplike uitvoer-wortelkatalogus vir die drie modusse. `ui_dir` spesifiseer die katalogus van die komponentbiblioteek, en `from` spesifiseer die brontaal.
- `page.prefix` spesifiseer die hulpbronpad, met `/a/` as verstek. Wanneer dit na `/static/` verander word, word hulpbronne ook na `page/static/` geskryf.
- Vul `s3.prefix` in met die afsonderlike hulpbron-domein en pad. Vervang die voorbeelddomein voordat u vrystel. Stel `s3.extensionless` op `false` om die oorspronklike uitbreidings van verskillende lêertipes te behou.
- Vir albei webbladmodusse kan `ext: .html` ingestel word om die bladsy-uitbreiding te behou, en `cdn_out` kan gebruik word om 'n afsonderlike uitvoerkatalogus vir hulpbronne aan te dui. Die uitvoerkatalogus word relatief tot die werkkatalogus ontleed; dit word tydens die bouproses skoongemaak, dus gebruik 'n spesiale katalogus.
- Stel `tran: true` op die hoogste vlak in om inkrementele vertaling voor die bouproses uit te voer; dit is standaard af.

`publish` verwys na die JS-konfigurasie-lêer in dieselfde katalogus as `site.nt` en word tydens die bouproses gelaai. Die volgende voorbeeld laat Page afhanklikhede inpak en S3 toelaat om 'n spesifieke weergawe van `icode` vanaf jsDelivr te laai. Indien Page dieselfde toewysing gebruik, voeg `page: { importmap }` by die uitvoerobjek.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Sleutels in `importmap` kan modules presies ooreenstem, of pakketvoorvoegsels wat met `/` eindig kan gebruik word om subpaaie ooreen te stem. Die waarde van 'n voorvoegseltoewysing moet ook met `/` eindig. Indien geen toewysing opgegee word nie, word plaaslike afhanklikhede ingepak. App pak altyd afhanklikhede in.
- Standaard word lêers slegs op skyf geskryf. Om dit tydens die bouproses op te laai, voeg `async upload(key, buf, mime)` by die JS-konfigurasie se `s3`. Skryf `buf` soos dit is na die objek wat met `prefix + key` ooreenstem, en stel die Content-Type op `mime`. Die bouer wag totdat die oplaai voltooi is; 'n mislukte oplaai moet 'n uitsondering veroorsaak. Die teruggawewaarde word nie vir naamgenerering gebruik nie.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`; standaard is `comp` leeg, `port` is `3000` en `host` is `127.0.0.1`。Gee `{ web, url }` terug; in die volle webwerfmodus word die genormaliseerde `conf` ook ingesluit。
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`; standaard word na `dist/dl` uitgegee en `{ out_dir, comp_li, manifest }` word teruggegee。
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`; lees standaard `dist/dl` en gee na `dist/pub` uit; die pakketnaam is `@webc.site/ui`; gee `{ out_dir, name, version, comp_li }` terug。
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`; standaard bron is `@webc.site/ui` en uitvoer is `src/ui`。`fetchFn` kan netwerkversoeke vervang; `cdn_li` spesifiseer die lys CDN-gashere。Gee `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }` terug。
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`; skandeer standaard `['ui']`, modus `prod` en uitvoer `dist/i18n`; gee `{ manifest, lang_map, asset_li, diag_li }` terug。
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`。Wanneer `clear` waar is, word `{ cleared }` teruggegee; andersins word die SDK se vertaalresultaat teruggegee。`on_progress(ev)` ontvang vorderingsgebeurtenisse; die gebeurtenisveld sluit `kind`, `done`, `total`, `hit`, `fail`, `out` en `msg` in。Die module eksporteer ook `progressRender(plain, out)`, wat 'n terugroepfunksie vir vorderingsvertoning teruggee。
- `cmd/site.js`: `site(cwd)` gee 'n webwerf-bou-taak terug wat reeds met die vertaal-terugroep en komponentpubliseer-terugroep gekonfigureer is; verdere instellings kan kettingsgewys gedoen word en dan kan `build()` aangeroep word。

Opsie-standaardwaardes is in `@webc.site/cli/const.js` gekonsentreer, insluitend `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` en `DEFAULT_RETRY`。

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
