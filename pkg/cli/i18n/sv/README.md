# @webc.site/cli

`webc` är ett kommandoradstool som sköter generering av komponentgeräster, felsökning med liveuppdatering, tvåstegsbyggnad av fristående webbkomponenter, komponentsynkronisering via Git och relativa symboliska länkar, kompilering av flerspråkiga översättningar samt byggnad av statiska visningssajter.

Byggskriptet använder webbplatsens API via `@webc.site/site`. Projektkonfigurationen för kontroll importeras från `@webc.site/cli/knip.js`.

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
# Steg 1: Kompilera ui/ till nedladdningsbara komponenter (dist/dl) som är läsbara, använder relativa sökvägar och behåller nödvändiga externa beroenden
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

# Bygg och förhandsgranska den statiska webbplatsen
webc site --preview
```

## Kommandoradsargument

### Skapa webbplatsen

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Använd `--local /path/to/webc` för att koppla till det lokala verktygspaketet. Komponenterna mjukkopplas från samma källkod; kör `bun run add --no-pull` när du är offline. Lägg till `ui` i `--pages` om du behöver komponentlistan och detaljsidorna. Nya komponenter är som standard utkast och kan först felsökas med `webc dev Alert`.

### `new <name>`

Första bokstaven bestämmer skaffoldtypen. Befintliga kataloger skrivs inte över.

- `webc new motionCurve` använder liten kamelcase-namngivning, genererar en ren skriptinngång `_.js` samt uppskjuten publicering av `i18n/<from>/README.md`.
- `webc new Alert` använder stor kamelcase-namngivning, genererar komponentinngång, stilar, dokumentation, komponentpost och en separat demo.

- `<name>`: Obligatoriskt positionsargument, komponentnamn
- `--ui-dir`: Rotmapp för komponentbiblioteket, standard `ui`
- `--from`: källspråk; standardvärdet är webbplatsens `from`, och `zh` används om det inte är konfigurerat
- `--cat`：Skriver in kategorinamnet i `site/compGroup.js`. Som standard placeras verktyg med camelCase i `cat_js` och komponenter med PascalCase i `cat_ui`. `.api`-adaptern följer komponenten med samma namn.

### `check`

`webc check` och commit-hooken delar kontroller för stilenheter, kodstandarder, komponentberoenden, mjuka länkar och Knip. Komponentdemonstrationssidan kontrollerar om publika komponenter och deras demonstrationer beror på utkast. Vid både skapande och kontroll av komponenter läses `GROUP_LI`-arrayen i `site/compGroup.js` in; namn i kommentarer räknas inte som registrerade.

- `import-cycle` listar slutna kretsar som bildas av statiska import- och återexportanrop. Dynamiska importer, `require`-anrop och resurser som läses in enligt originaltext eller adress ingår inte i bedömningen.
- `import-layer` pekar på referenser över lagergränser. Komponenter får inte referera till webbplatsen, backenden eller byggverktygen; webbplatsen får inte direkt referera till backenden; verktygspaket får inte referera till webbplatsprojektet eller backenden. Dynamiska importer följer också dessa gränser.

Projektets rotkatalog `knip.config.js` importerar den delade konfigurationen från `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` registrerar faktiskt befintliga bygg-ingångar och vyer som aktiveras av routningen. Knip identifierar tester via `bun test` i `package.json`. Först när komponentvisning är aktiverad listas komponenter och demo-ingångar som separata moduler. Verktygsfunktioner måste fortfarande ha en faktisk anropare.

### `dev [comp]`

Starta en isolerad felsöknings- eller utvecklingsserver för en enskild komponent eller för demonstrationssidan. Om `--from` inte anges används webbplatsens källspråk; ett fristående komponentbibliotek använder som standard `zh`.

- `[comp]`: Valfritt komponentnamn; om det utelämnas startas hela presentationswebbplatsen
- `--ui-dir`: Rotmapp för komponentbiblioteket, standard `ui`
- `--site-dir`: Källkodsmapp för presentationswebbplatsen, standard `site`
- `--conf, -c`: Sökväg till webbplatsens konfigurationsfil, standardvärdet är `<site-dir>/site.nt`
- `--from`: källspråk; standardvärdet är webbplatsens `from`, och `zh` används om det inte är konfigurerat
- `--port`: Webbplatsens felsökningsport, standard `3000`
- `--host`: Värdadress att lyssna på, standard `127.0.0.1`

### `dl`

Publiceringsstatus avgörs utifrån `i18n/<from>/README.md` i källspråket. Komponenter med `publish: false` inkluderas inte i nedladdningspaketet. Om en publik komponent direkt eller indirekt beror på ett utkast rapporterar kommandot ett fel och listar beroendekedjan innan utdatakatalogen rensas.

Kompilera publicerbara komponenter till läsbara, fristående ESM-kataloger som behåller nödvändiga externa beroenden (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, den delade runtime-mappen `_/` samt `manifest.json`).

- `--ui-dir`: Rotmapp för komponentbiblioteket, standard `ui`
- `--from`: källspråk; standardvärdet är webbplatsens `from`, och `zh` används om det inte är konfigurerat
- `--out`: Utdatamapp, standard `dist/dl`
- `--tran`: Utför inkrementell översättning med `tran` före byggning, standard `false`

### `pub`

Läs nedladdningspaketet baserat på filnamn och sammanfattningar i `dl/manifest.json` och ignorera filer som inte finns med i listan. Avbryt om en fil saknas, sökvägen är ogiltig eller sammanfattningen inte stämmer. Generera ett tvånivåpubliceringspaket med en rotkatalog som innehåller komprimerade `<Comp>.js` (med inbäddad CSS, deduplicerad och uppdelad `svg/<hash>.js`, samt `i18n/<Comp>/<lang>.js` per komponent) och en underkatalog `dl/`.

- `--dl`: Mapp för resultatet från första byggsteget, standard `dist/dl`
- `--out`: Utdatamapp för publiceringspaketet, standard `dist/pub`
- `--name`: Paketnamn i den genererade `package.json`, standard `@webc.site/ui`
- `--ver`: Ange paketversion; om den utelämnas läses versionen från `package.json` i den aktuella arbetsmappen, annars `0.1.0`

### `add [comp..]`

I värdprojektets överordnade katalog klonas eller görs en fast-forward-hämtning av `webc`-förrådet automatiskt (standard `../webc`), projektets källkod, konfigurerade stilar och aktiverade inbyggda vyer genomsöks, och nödvändiga komponenter samt deras transitiva beroenden länkas symboliskt med relativa sökvägar till `ext`-katalogen i `site.nt`. Vid rensning av symboliska länkar används samma uppsättning ingångar. Om arbetsytan har ej incheckade ändringar hoppas hämtningen över. Om hämtningen misslyckas uppstår ett fel; `--no-pull` kan användas för att uttryckligen välja en lokal kopia.

- `[comp..]`: valfri positionell parameter; vid utelämnande skannas projektets referenser automatiskt, vid angivning skapas symboliska länkar för de angivna komponenterna och deras transitiva beroenden
- `--ext, --out`: målkatalog, åsidosätter webbplatsens `ext`, och `ext/webc` används om det inte är konfigurerat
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
- `page` distribuerar hela `page/` till webbplatsens rotkatalog. Servern måste mappa `/zh/doc/dev` till `/zh/doc/dev.html`. Interna länkar laddar JSON vid behov. 404-sidan, RSS, webbplatskarta och ikoner bevaras. En `/c/`-komponentpaketering genereras endast om komponentdemonstrationen är aktiverad och det finns publicerbara komponenter.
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
- I `page` kan du ange `cdn_out` för att specificera en separat utdatakatalog för resurser. Utdatakatalogen tolkas relativt arbetsytan. Använd en dedikerad katalog; efter en lyckad byggning ersätts den helt.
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

Produktionsbygget filtrerar lokala och externa komponenter enligt källspråksbeskrivningen och utesluter även utkast vid genomsökning av projektets rotkatalog. Om en utkastkatalog anges uttryckligen uppstår ett fel. Utvecklingsordlistan får innehålla utkast men kan inte laddas upp. Kommandot matar ut mappningen mellan språk och filnamn.

- `--dir`: Array med mappar att skanna, standard `['ui']`
- `--from`: källspråk; standardvärdet är webbplatsens `from`, och `zh` används om det inte är konfigurerat
- `--mode`: kompileringsläge, stöder `prod`, `comp` och `dev`, standard `prod`
- `--suffix`: Suffix för produktionspaketets filnamn; om det lämnas tomt skrivs endast hashnamnet, standard `.js`
- `--out`: lokal utdatakatalog. Standard är `.cache/i18n` i utvecklingsläge och `dist/i18n` i övriga lägen.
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

När `webc i18n --s3` körs laddas språkpaketen upp baserat på innehållshash med hjälp av [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Använd `--suffix` för att bestämma om de ska skrivas som objekt med filändelse eller utan ändelse.
