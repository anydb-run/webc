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

Bygg en npm-fri fristående komponent i två steg och ladda ner den till målmappen:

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

### `site`

Bygg en publicerbar statisk komponentpresentationswebbplats, med utdata i form av flerspråkig HTML, `/ls/<lang>.json`, fristående demospråkpaket för komponenter `/i18n/demo/<Comp>/<lang>.js` samt onlinekomponentpaket `/c/`.

- `--ui-dir`: Rotmapp för komponentbiblioteket, standard `ui`
- `--site-dir`: Källkodsmapp för presentationswebbplatsen, standard `site`
- `--conf, -c`: Sökväg till webbplatsens konfigurationsfil, standardvärdet är `<site-dir>/site.nt`
- `--from`: Källspråkskod, standard `zh`
- `--ext`: Filändelse för länkar i rutter (t.ex. `.html` eller en tom sträng)
- `--out`: Utdatamapp, standard `dist/site`
- `--suffix`: Suffix för filnamn på språkpaket med innehållshash, standard `.js`
- `--s3`: Ladda upp produktionspråkpaketet för huvudwebbplatsen till objektlagring med [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), standardvärdet är `false`
- `--tran`: Kör en inkrementell översättning med `tran` före byggning (om `i18n.nt` finns i rotmappen utförs en fullständig översättning enligt dess regler), standardvärdet är `false`
- `--preview`: Starta en lokal HTTP-förhandsgranskningstjänst efter byggning (inklusive 404-fallback), standardvärdet är `false`
- `--port`: Port för lokal förhandsgranskning, standard `4173`
- `--host`: Värdadress för lokal förhandsgranskning, standard `127.0.0.1`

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

När `--s3` aktiveras laddas språkpaketen upp till objektlagring med [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) baserat på innehållshash. `--suffix` avgör om objektet skrivs med filändelse eller utan.
