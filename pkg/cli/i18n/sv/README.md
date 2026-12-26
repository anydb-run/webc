# @webc.site/cli

`webc` är ett kommandoradstool som sköter generering av komponentgeräster, felsökning med liveuppdatering, tvåstegsbyggnad av fristående webbkomponenter, komponentsynkronisering via Git och relativa symboliska länkar, kompilering av flerspråkiga översättningar samt byggnad av statiska visningssajter.

Varje underkommando exporteras samtidigt som en modul via sin sökväg och kan anropas programmatiskt i Node- eller Bun-skript.

## Installation

Installera det globala kommandoradsverktyget (kräver att [Bun](https://bun.sh/) är installerat först):

```sh
bun i -g @webc.site/cli
```

## Användning

Skapa och förhandsgranska en enskild komponent eller en komplett presentationswebbplats:

```sh
# Generera komponent, stil, termer och demomall under ui/Alert
webc new Alert

# Starta utvecklingsservern för hela bibliotekets presentationswebbplats
webc dev

# Starta felsökningsserver för en enskild komponent
webc dev Copy
```

Byggd av fristående komponenter i två steg, eller synkning av komponenter med symboliska länkar från `webc`-reposet i föräldraden.

```sh
# Steg 1: Kompilera ui/ till en nedladdningsbar komponent med läsbar kod, relativa sökvägar och inga npm-beroenden (dist/dl)
webc dl

# Steg 2: Generera från dist/dl komprimerade produkter för CDN/npm-publikering med online-URL-import (dist/pub)
webc pub

# Klona eller uppdatera ../webc i föräldraden, skanna projektets referenser och länka komponenter samt deras transitiva beroenden som symboliska länkar till ext/webc
webc add

# Länka uttryckligen en angiven komponent, eller hoppa över git pull och återanvända det lokala reposet
webc add Copy --no-pull
```

Översätt och bygg en presentationswebbplats eller språkpaket:

```sh
# Validera .nt-syntax och utför inkrementell översättning via @i18n.site/sdk
webc tran

# Kompilera endast språkpaketet till dist/i18n
webc i18n

# Bygg en fristående presentationswebbplats (exportera samtidigt /c/ onlinekomponentpaket och demospråkpaket med latensladdning per komponent), lokal förhandsgranskning kan startas
webc site --preview
```

## Kommandoradsargument

### `new <name>`

Första bokstaven bestämmer skaffoldtypen. Befintliga kataloger skrivs inte över.

- `webc new motionCurve` använder liten kamelcase-namngivning, genererar en ren skriptinngång `_.js` samt uppskjuten publicering av `i18n/<from>/README.md`.
- `webc new Alert` använder stor kamelcase-namngivning, genererar komponentinngång, stilar, dokumentation, komponentpost och en separat demo.

- `<name>`: Obligatoriskt positionsargument, komponentnamn
- `--ui-dir`: Rotmapp för komponentbiblioteket, standard `ui`
- `--from`: Källspråkskod, standard `zh`
- `--cat`: kategorinam som skrivs till `site/compGroup.js` (lowerCamelCase tilldelas som standard `cat_js`)

### `check`

Kör samlat: enhetskontroll för stilar, statisk specvakt för repositoryn, verifiering av `ext/webc`-symlink (om den finns, verifieras mot förälderkatalogen `../webc/ui`) och `knip`. Vid fel avslutas med icke-nollstatus.

### `dev [comp]`

Starta en isolerad felsöknings- eller utvecklingsserver för en enskild komponent eller presentationswebbplats.

- `[comp]`: Valfritt komponentnamn; om det utelämnas startas hela presentationswebbplatsen
- `--ui-dir`: Rotmapp för komponentbiblioteket, standard `ui`
- `--site-dir`: Källkodsmapp för presentationswebbplatsen, standard `site`
- `--conf, -c`: Sökväg till webbplatsens konfigurationsfil, standardvärdet är `<site-dir>/site.nt`
- `--from`: Källspråkskod, standard `zh`
- `--port`: Webbplatsens felsökningsport, standard `3000`
- `--host`: Värdadress att lyssna på, standard `127.0.0.1`

### `dl`

Första byggsteget: Kompilera komponentmappen till en läsbar, npm-fri fristående ESM-mapp (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, delad körtid `_/` och `manifest.json`).

- `--ui-dir`: Rotmapp för komponentbiblioteket, standard `ui`
- `--from`: Källspråkskod, standard `zh`
- `--out`: Utdatamapp, standard `dist/dl`
- `--tran`: Utför inkrementell översättning med `tran` före byggning, standard `false`

### `pub`

Andra byggsteget: Läs endast utdatamappen `dl` och generera ett tvålags publiceringspaket med en rotmapp som innehåller komprimerad `<Comp>.js` (med inbäddad CSS, deduplicerad och uppdelad `svg/<hash>.js`, komponentspecifik `i18n/<Comp>/<lang>.js`) samt en undermapp `dl/`.

- `--dl`: Mapp för resultatet från första byggsteget, standard `dist/dl`
- `--out`: Utdatamapp för publiceringspaketet, standard `dist/pub`
- `--name`: Paketnamn i den genererade `package.json`, standard `@webc.site/ui`
- `--ver`: Ange paketversion; om den utelämnas läses versionen från `package.json` i den aktuella arbetsmappen, annars `0.1.0`

### `add [comp..]`

Klonar automatiskt eller drar (fast-forward) `webc`-reposet (standard `../webc`) i föräldraden till värdprojektet. Efter skanning av projektkoden och inbyggda vyer aktiverade i `site.nt` skapas symboliska länkar med relativa sökvägar till de komponenter som krävs samt deras transitiva beroenden i `ext/webc`. Om arbetsområdet har olagrade ändringar eller är offline bevaras den lokala kopian och synkroniseringen av symboliska länkar fortsätter.

- `[comp..]`: valfri positionell parameter; vid utelämnande skannas projektets referenser automatiskt, vid angivning skapas symboliska länkar för de angivna komponenterna och deras transitiva beroenden
- `--ext, --out`: målkatalog för externa komponenter, standard `ext/webc`
- `--from`: anger direkt en lokal `ui`-katalog, hoppar över `git clone` och `git pull`
- `--repo`: Git-repositoryadressen som används vid kloning av `webc`, standard `https://atomgit.com/anydb/webc.git`
- `--site-dir`: sajtets konfiguration och inkapskatalog för skanning av aktiverade inbyggda vyer, standard `site`
- `--pull` / `--no-pull`: om `git pull` ska utföras när `webc`-reposet redan finns i föräldraden, standard `true`
- `--list`: listar komponenter med symboliska länkar och deras status
- `--check`: verifierar om det finns avhoppade, felaktiga eller kolliderande symboliska länkar; avslutar med icke-nollstatus vid fel
- `--prune`: rensar bort symboliska länkar som inte längre refereras av projektkoden eller transitiva beroenden

Komponenter som använder flera språk bero på `$i18n/_.js` via relativa importeringar. `webc dl` kompilerar komponentens inkap, de hjälpare JS-moduler som inkappen refererar till samt `$i18n`-makron i `default.js`. `webc add` länkar automatiskt modulen och dess transitiva beroenden; för att länka den separat används `webc add '$i18n'`. Efter publicering till CDN motsvarar den `$i18n.js`.

### `site [mode]`

Välj byggläge med `webc site app`, `webc site page` eller `webc site s3`. Om inget anges byggs `page`. I ett arkiv kan `bun site` användas istället för `webc site`.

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

- `app` lämpar sig för WebView på mobiler. Ingångspunkten använder rutter i formatet `#/zh/doc/dev`. Siddata, demonstrationer, termer och kodberoenden packas alla i en enda JS-fil. Stilar bäddas in i paketet och systemtypsnitt används. Affärsgränssnitt tillhandahålls fortfarande av applikationen.
- `page` deployar hela `page/` till sajtens rotkatalog. Servern måste mappa `/zh/doc/dev` till `/zh/doc/dev.html`. Navigeringar inom sajten laddar JSON efter behov. Behåll 404, RSS, sajtplan, ikoner samt `/c/`-komponentpaket.
- `s3` byggs endast i minnet. Resursdomänen levererar resurser med hash samt innehållet i `<hash>.md`, medan huvudsiteten tillhandahåller webbsidor, index och sitemap. Resursdomänen måste tillåta cross-origin-läsning från huvudsiteten. Forsidan använder `index.html`; övriga sidor använder direkt objektens nycklar, t.ex. `zh` och `zh/doc/dev`. Gamlänken `/zh/` omdirigeras med 301 till `/zh` och frågeparametrarna bevaras.

Båda online-lägena publicerar [llms.txt](https://llmstxt.org/) och `sitemap.xml` i webbplatsens rotkatalog. Modellen väljer språk från `/llms.txt` och hämtar sedan det motsvarande Markdowninnehållet från `/zh/llms.txt`. Sökmotorer behöver endast inlämna `/sitemap.xml`, som listar de gzip-komprimerade delarna för respektive språk. `page:s` innehålls-URL har formen `/zh/doc/dev.md`, medan `s3:s` innehålls-URL består av `s3.prefix` och filnamnet. Se till att innehållet kan läsas offentligt.

Skriv in publikationsinställningarna i `site/site.nt`, där `url` används för att generera kanoniska adresser och absolutlänkar i indexet.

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

- `out` anger rotkatalogen för utmatning av `page` och `app`. `from` anger källspråket som används vid skanning av sidor och översättning.
- `lang.default` är det språk som används när besökarens språk inte matchar, standard är `en`, måste vara ett språk som sajten stödjer; `lang.order` anger prioritetsordningen för språkmenyn.
- När översättningar av publicerade sidor saknas, är tomma eller är markerade som utkast, listar bygget alla saknade poster på en gång och behåller den tidigare publiceringskatalogen.
- `page.prefix` anger resursvägen, med `/a/` som standard. Om den ändras till `/static/` skrivs resurserna även till `page/static/`.
- Fyll i `s3.prefix` med resursdomänen och sökvägen. Ersätt exempel-domänen innan publicering. Om `s3.extensionless` sätts till `false` behålls de ursprungliga filändelserna för olika filtyper.
- För `page` kan `cdn_out` anges för att specificera en separat resursutdatakatalog. Utdatakatalogen tolkas relativt arbetskatalogen och rensas vid build – använd en dedikerad katalog.
- Om `tran: true` anges på toppnivå körs inkrementell översättning innan lokal build. S3-läget läser endast befintliga översättningar.

`publish.js` och `site.nt` finns i samma katalog och laddas under bygget. Exemplet nedan låter Page bunda beroendena och låter S3 ladda en specifik version av `lang` från jsDelivr. Om Page också använder samma mappning, lägg till `page: { importmap }` i exportobjektet.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Nycklarna i `importmap` kan matcha moduler exakt eller använda en paketprefix som slutar på `/` för att matcha undervägar. Värdet för en prefixmappning måste också sluta på `/`. Om ingen mappning anges används lokala beroenden vid packning. App packar alltid sina beroenden.
- Konfigurera `s3.publish(assets, pages)` i `publish.js`. Byggningsverktyget samlar in en komplett manifest i minnet och väntar på att publiceringskallebasken ska slutföras. Bägge objekten använder sökvägar som nycklar och `[Buffer, MIME-typ]` som värden. Om ingen kallebask är konfigurerad utförs endast bygget.
- S3 genererar och komprimerar HTML per språk. Sidorna laddar stilar, importmappning och affärsskript via den fasta `/B.js`. Flerspråkiga länkar skrivs till saidekartan.
- Ställ in `Content-Type` efter objekttyp vid publicering. Ladda upp hashade resurser först. Vid första anslutningen: skriv först `B.js`, därefter vanliga sidor och startsidan. Vid senare publiceringar byts `B.js` ut efter startsidan. Ställ in `Cache-Control: no-store` för `/B.js` och låt CDN och serviceworkers förbi cachen.
- `webc site s3 --preview` serverar sidor och statiska resurser direkt från minnet och slår över publiceringskallebasken. Förutom rotvägen omdirigeras adresser med avslutande snedstreck till motsvarande adress utan snedstreck via 301, med bevarade frågeparametrar.
- Resursnamnet baseras på hashen av det slutliga innehållet. Byggaren bearbetar först refererade filer, skriver sedan om referenserna och beräknar hashen för filerna på nästa nivå. Om en cykel uppstår vid uppdelning i delar misslyckas byggningen och referenskedjan listas.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` eller `-c` anger webbplatsens konfigurationsfil. Som standard läses `site/site.nt`.
- `--preview` startar en förhandsgranskningsserver efter byggning. Adressen som den lyssnar på bestäms av `preview.host` och `preview.port`.

### `i18n`

Skanna alla komponenttermer i mappen och kompilera dem till språkpaket för utvecklingsläge (modulbaserade per komponent) eller produktionsläge (sammanställda efter innehållshash).

- `--dir`: Array med mappar att skanna, standard `['ui']`
- `--from`: Källspråkskod som fallback, standard `zh`
- `--mode`: Kompileringsläge; stöder `prod` och `dev`, standard `prod`
- `--suffix`: Suffix för produktionspaketets filnamn; om det lämnas tomt skrivs endast hashnamnet, standard `.js`
- `--out`: Lokal utdatamapp, standard `dist/i18n`
- `--s3`: Ladda upp produktionsversionens språkpaket till objektlagring och skriv de returnerade länkarna till `lang_map`, standard `false`
- `--tran`: Anropa `tran` för att översätta termer före kompilering, standard `false`
- `--include-demo`: Ange om termer i `demo`-mappen ska inkluderas, standard `false`

### `tran`

Validera först enstaka `.nt`-satser och interpolationsvariabler med [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), och anropa sedan [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) för att översätta termer och dokumentation.

- `--dir`: Array med mappar som ska översättas; om den är tom och `i18n.nt` finns, körs processen enligt konfigurationsfilens regler
- `-c, --conf`: Ange sökväg till uppgiftskonfigurationsfil
- `--from`: Källspråkskod, standard `zh`
- `-t, --to`: Ange en array med målspråkkoder; kommateckenseparerade värden eller upprepade argument stöds
- `--api-conf`: Sökväg till konfigurationsfil för modellgränssnitt (läser som standard `I18N_API_CONF` eller systemkonfigurationsmappen `i18n.site/api.nt`)
- `-j, --jobs`: Maximalt antal parallella översättningsjobb globalt
- `--theirs`: Vid Git-konflikter prioritera den infogade sidan, standard `false`
- `--purge`: Rensa cachelagrad översättning i målmappen och avsluta utan att anropa översättningstjänsten, standard `false`
- `--check`: Utför strukturvalidering av `.nt` före översättning; använd `--no-check` för att hoppa över, standard `true`
- `--plain`: Tvingar fram utskrift av översättningsframsteg per rad. Som standard uppdateras en förloppsindikator automatiskt i terminalen. Standardvärde: `false`
- `--quiet`：Inaktiverar realtidsutmatning av översättningsframsteg, standard `false`
- `--retry`: Antal automatiska omtalningsrättor när vissa filer misslyckas, standard `3`

## Programmeringsgränssnitt

Varje underkommandomodul finns i `@webc.site/cli/cmd/`. Standardexporten är en funktion som tar emot ett optionsobjekt eller parametrar i positionsordning, där parameternamnen är motsvarande kommandoradsalternativ i snake_case.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` genererar en komponentkatalog och returnerar dess absoluta sökväg.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, med `comp` som standard tomt, `port` till `3000` och `host` till `127.0.0.1`. Returnerar `{ web, url }`; hel-sajt-läget inkluderar även den normaliserade `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, standardutdata är `dist/dl` och returnerar `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, läser som standard `dist/dl` och skriver ut till `dist/pub`, paketnamnet är `@webc.site/ui` och returnerar `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, klonar eller drar `webc`-reposet i föräldraden och länkar komponenter med transitiva beroenden via relativa symboliska länkar, returnerar `{ created, skipped, repo, action }`; exporterar även `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` samt statuskonstanterna `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, skannar som standard `['ui']`, läget `prod` och utdata `dist/i18n`, returnerar `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. När `clear` är sant returneras `{ cleared }`, annars returneras SDK:ns översättningsresultat. `on_progress(ev)` tar emot förloppshändelser med fälten `kind`, `done`, `total`, `hit`, `fail`, `out` och `msg`. Modulen exporterar även `progressRender(plain, out)`, som returnerar en återkallningsfunktion för förloppsrendering.
- `cmd/site.js`: `site(cwd)` returnerar en webbplatsbyggnadsuppgift med konfigurerade återkallningsfunktioner för översättning och komponentpublicering, som kan konfigureras vidare med kedjeanrop och sedan anropa `build()`.

Standardvärden för alternativ samlas i `@webc.site/cli/const.js`, inklusive `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` och `DEFAULT_RETRY`.

## Konfigurationsfiler

### Konfiguration för översättningsuppgifter `i18n.nt`

När `webc tran` körs utan `--dir` söks `i18n.nt` i arbetsmappen:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Sökväg till `i18n`-mapp eller mönster för skanning
- `from`: Källspråkskod
- `to`: Lista över målspråkkoder; om den utelämnas översätts till alla stödda språk

Modellgränssnittskonfigurationen `api.nt`, termlistan `i18n.term.nt` och cachelagringsmekanismen för översättning hanteras enhetligt av [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Miljövariabler för uppladdning till objektlagring

När `webc i18n --s3` körs laddas språkpaketen upp baserat på innehållshash med hjälp av [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Använd `--suffix` för att bestämma om de ska skrivas som objekt med filändelse eller utan ändelse.
