# @webc.site/cli

`webc`-kommandoradsverktyget, ansvarar för generering av komponentstomme, felsökning med het uppdatering, tvåstegsbyggning av fristående webbkompontenter, nedladdning och installation av komponenter utan npm, översättning och kompilering av flera språk samt byggning av statiska presentationswebbplatser.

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

Kör `webc add api` för att installera standardkonfigurationer för webbplatsförfrågningar, verifieringskoder och inloggningspopupfönster. Varje modul som deltar i initialiseringen behåller sin egen `default.js`. Om du installerar om efter lokala ändringar bevaras dessa ändringar. Använd `--force` för att skriva över lokala ändringar. Se [Hela webbplatsens initialisering](https://webc.site/zh/ui/api) för mer information.

Bygg en fristående komponent i två steg och ladda ner den till målmappen.

```sh
# Steg 1: Kompilera ui/ till en nedladdningsbar komponent med läsbar kod, relativa sökvägar och inga npm-beroenden (dist/dl)
webc dl

# Steg 2: Generera från dist/dl komprimerade produkter för CDN/npm-publikering med online-URL-import (dist/pub)
webc pub

# Ladda ner Copy och dess beroendekomponenter från standard-CDN för npm till src/ui (utan att ändra package.json)
webc add Copy

# Ladda vid behov endast angivna språk ner och anpassa källa eller utdatamapp
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Generera en stomme för enbart funktionella komponenter i den angivna komponentmappen, och skapa samtidigt `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` samt `demo/i18n/<from>/_.nt`.

- `<name>`: Obligatoriskt positionsargument, komponentnamn
- `--ui-dir`: Rotmapp för komponentbiblioteket, standard `ui`
- `--from`: Källspråkskod, standard `zh`

### `dev [comp]`

Starta en isolerad felsöknings- eller utvecklingsserver för en enskild komponent eller presentationswebbplats.

- `[comp]`: Valfritt komponentnamn; om det utelämnas startas hela presentationswebbplatsen
- `--ui-dir`: Rotmapp för komponentbiblioteket, standard `ui`
- `--site-dir`: Källkodsmapp för presentationswebbplatsen, standard `site`
- `--conf, -c`: Sökväg till webbplatsens konfigurationsfil, standardvärdet är `<site-dir>/site.nt`
- `--from`: Källspråkskod, standard `zh`
- `--ext`: Överskriv filändelsen för webbplatsens rutter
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

### `add <comp..>`

Ladda ner npm-fria komponenter och deras transitiva beroenden från `dl`-produkten i första steget till målmappen, utan att ändra värdprojektets `package.json`. Underhåll dessutom `cache.csv` i utdatamappen för att skydda lokalt manuellt ändrade filer (vid upptäckt av lokala ändringar hoppas processen som standard över och skriver inte över filerna).

- `<comp..>`: Obligatoriska positionsargument; stöder komponentnamn (`Copy`), paketidentifierare med scope (`@scope/pkg@ver/Comp`) eller online-URL
- `--from, --src`: Komponentkälla, stöder npm-paketsnamn, lokal mapp eller fjärr-HTTP-adress, standardvärdet är `@webc.site/ui`
- `-o, --out`: Målmappe för nedladdning, standard `src/ui`
- `--lang`: Ange en lista med språkkoder för nedladdning (källspråket behålls alltid; om inget anges laddas alla tillgängliga språk ner)
- `--force`: Tvinga skrivning även om lokalt manuellt ändrade filer finns, standard `false`

Komponenter som använder flera språk är beroende av `$i18n/_.js` via relativ import. `webc dl` kompilerar komponentens ingångspunkt, de hjälp-JS-moduler som ingångspunkten refererar till samt `$i18n`-makron i `default.js`. `webc add` installerar modulen automatiskt; vid separat installation används `webc add '$i18n'`. Efter publicering till CDN motsvaras den av `$i18n.js`.

### `site [mode]`

Välj byggläge med `webc site app`, `webc site page` eller `webc site s3`. Om inget anges byggs `page`. I ett arkiv kan `bun site` användas istället för `webc site`.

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

- `app` lämpar sig för WebView på mobiler. Ingångspunkten använder rutter i formatet `#/zh/doc/dev`. Siddata, demonstrationer, termer och kodberoenden packas alla i en enda JS-fil. Stilar bäddas in i paketet och systemtypsnitt används. Affärsgränssnitt tillhandahålls fortfarande av applikationen.
- `page` distribuerar hela `page/` till webbplatsens rotkatalog. Varje rutt genererar som standard en `index.html` i den underliggande mappen. Besöker du `/zh/doc/dev` kan du läsa den förrenderade dokumentationen. Interna länkar laddar JSON vid behov. 404-sidan, RSS, webbplatskarta, ikoner samt komponentpaketet i `/c/` behålls.
- `s3` laddar först upp objekten i `assets/` till en separat resursdomän med den Content-Type som anges i `mime.json` och publicerar därefter `www/`. Resursdomänen måste tillåta korsdomänåtkomst från huvudwebbplatsen, och huvudwebbplatsens cookies domänområde ska exkludera resursdomänen. HTML- och SEO-filer stannar kvar på huvudwebbplatsen.

Skriv publiceringsinställningarna till `site/site.nt`. Vid byte av läge skickas endast lägesnamnet.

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

- `out` är den gemensamma rotkatalogen för de tre lägena. `ui_dir` anger komponentbibliotekets katalog och `from` källspråket.
- `page.prefix` anger resursvägen, med `/a/` som standard. Om den ändras till `/static/` skrivs resurserna även till `page/static/`.
- Fyll i `s3.prefix` med resursdomänen och sökvägen. Ersätt exempel-domänen innan publicering. Om `s3.extensionless` sätts till `false` behålls de ursprungliga filändelserna för olika filtyper.
- I båda webblägena kan `ext: .html` användas för att behålla sidornas filändelse, och `cdn_out` kan ange en separat utdatakatalog för resurser. Utdatakatalogen tolkas relativt arbetsmappen och rensas vid byggning, så använd en dedikerad katalog.
- Ställ in `tran: true` på högsta nivå för att köra inkrementell översättning före byggning. Detta är avstängt som standard.

`publish` pekar på en JS-konfigurationsfil i samma katalog som `site.nt`, som laddas vid byggning. Exemplet nedan får Page att packa beroenden och S3 att ladda en specifik version av `icode` från jsDelivr. Om Page också använder samma mappning, lägg till `page: { importmap }` i exportobjektet.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Nycklarna i `importmap` kan matcha moduler exakt eller använda en paketprefix som slutar på `/` för att matcha undervägar. Värdet för en prefixmappning måste också sluta på `/`. Om ingen mappning anges används lokala beroenden vid packning. App packar alltid sina beroenden.
- Som standard skrivs filerna endast till disk. För att ladda upp dem vid byggning, lägg till `async upload(key, buf, mime)` till JS-konfigurationens `s3`. Skriv `buf` oförändrat till objektet som motsvarar `prefix + key` och ange `mime` som Content-Type. Byggaren väntar på att uppladdningen slutförs. Om uppladdningen misslyckas ska ett undantag kastas. Återvärdet påverkar inte namngivningen.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`, där `comp` som standard är tom, `port` är `3000` och `host` är `127.0.0.1`. Returnerar `{ web, url }`; i hela webbplats-läget inkluderas även en normaliserad `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, standardutdata är `dist/dl` och returnerar `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, läser som standard `dist/dl` och skriver ut till `dist/pub`, paketnamnet är `@webc.site/ui` och returnerar `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, standardkälla är `@webc.site/ui` och standardutdata är `src/ui`. `fetchFn` kan ersätta nätverksanrop och `cdn_li` anger en lista över CDN-värdar. Returnerar `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, skannar som standard `['ui']`, läget `prod` och utdata `dist/i18n`, returnerar `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. När `clear` är sant returneras `{ cleared }`, annars returneras SDK:ns översättningsresultat. `on_progress(ev)` tar emot förloppshändelser med fälten `kind`, `done`, `total`, `hit`, `fail`, `out` och `msg`. Modulen exporterar även `progressRender(plain, out)`, som returnerar en återkallningsfunktion för förloppsrendering.
- `cmd/site.js`: `site(cwd)` returnerar en webbplatsbyggnadsuppgift med konfigurerade återkallningsfunktioner för översättning och komponentpublicering, som kan konfigureras vidare med kedjeanrop och sedan anropa `build()`.

Alternativens standardvärden är samlade i `@webc.site/cli/const.js` och inkluderar `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` och `DEFAULT_RETRY`.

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
