# @webc.site/cli

Kommandolinjeværktøjet `webc` til generering af komponentstillas, hot-reload-fejlfinding, to-trins bygning af selvstændige Web-komponenter, download og installation af komponenter uden npm, kompilering af flersprogede oversættelser samt bygning af statiske præsentationswebsteder.

Alle underkommandoer eksporteres også som moduler via sti og kan kaldes programmatically i Node- eller Bun-skripte.

## Installation

Installer det globale kommandolinjeværktøj (kræver at [Bun](https://bun.sh/) er installeret først):

```sh
bun i -g @webc.site/cli
```

## Brug

Opret og forhåndsvis en enkelt komponent eller et komplet udstillingswebsted:

```sh
# Generer komponent, stilark, oversættelsesposter og demoshabel under ui/Alert
webc new Alert

# Start udviklingsserveren for udstillingswebstedet med hele biblioteket
webc dev

# Start debugserver til enkelt komponent
webc dev Copy
```

Kør `webc add api` for at installere standardkonfigurationen for siteanmodninger, captcha'er og login-popupvinduer. Hver modul, der deltager i initialiseringen, bevarer sin egen `default.js`. Lokale ændringer bevares ved gentagen installation. Brug `--force` til at overskrive lokale ændringer. Se [Initialisering af hele sitet](https://webc.site/zh/ui/api) for flere oplysninger.

Byg en selvstændig komponent i to trin, og download den til målmappen.

```sh
# Trin 1: Kompilér ui/ til læsbare komponenter med relative stier og uden npm-afhængigheder (dist/dl)
webc dl

# Trin 2: Generér komprimeret output med online URL-import til CDN/npm-publicering fra dist/dl (dist/pub)
webc pub

# Download Copy og dens afhængige komponenter fra standard npm CDN til src/ui (package.json ændres ikke)
webc add Copy

# Download kun angivne sprog efter behov og tilpas kilde eller outputkatalog
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Oversæt og byg præsentationswebsted eller sprogpakke:

```sh
# Valider .nt-syntaks og udfør inkrementel oversættelse via @i18n.site/sdk
webc tran

# Kompilér kun sprogpakken til dist/i18n
webc i18n

# Byg et selvstændigt præsentationswebsted (eksporterer samtidigt /c-pakken med onlinekomponenter og sprogpakker til demoer med lazy loading pr. komponent), kan starte lokal forhåndsvisning
webc site --preview
```

## Kommandolinjeargumenter

### `new <name>`

Generer et stillas for en rent funktionel komponent i den angivne komponentmappe, og opret samtidig `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` og `demo/i18n/<from>/_.nt`.

- `<name>`: Påkrævet positionel parameter, komponentnavn
- `--ui-dir`: Komponentsamlingens rodmappe, standard `ui`
- `--from`: Kildesprogkode, standard `zh`

### `dev [comp]`

Start en isoleret fejlfindings- eller udviklingstjeneste for en enkelt komponent eller et præsentationswebsted.

- `[comp]`: Valgfrit komponentnavn, hvis udeladt starteres udstillingswebstedets tjeneste for hele sitet
- `--ui-dir`: Komponentsamlingens rodmappe, standard `ui`
- `--site-dir`: Udstillingswebstedets kildekodekatalog, standard `site`
- `--conf, -c`: Stien til webstedets konfigurationsfil; standardindlæser `<site-dir>/site.nt`
- `--from`: Kildesprogkode, standard `zh`
- `--ext`: Overskriv udvidelsen for webstedets ruter
- `--port`: Web-debugport, standard `3000`
- `--host`: Lyt-vertadresse, standard `127.0.0.1`

### `dl`

Førditrinsbygning: Kompilér komponentkataloget til et læsbart, uafhængigt ESM-katalog uden npm-afhængigheder (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, delt runtime `_/` og `manifest.json`).

- `--ui-dir`: Komponentsamlingens rodmappe, standard `ui`
- `--from`: Kildesprogkode, standard `zh`
- `--out`: Outputkatalog, standard `dist/dl`
- `--tran`: Udfør `tran` inkrementel oversættelse før bygning, standard `false`

### `pub`

Anden trins bygning: Læs kun `dl`-outputkataloget og generér en to-lags publiceringspakke, hvor rodmappe indeholder komprimeret `<Comp>.js` (inline CSS, deduped `svg/<hash>.js`, enkelt-komponentkatalog `i18n/<Comp>/<lang>.js`) samt `dl/`-underkatalog.

- `--dl`: Førditrins resultatkatalog, standard `dist/dl`
- `--out`: Publikationspakkeens outputkatalog, standard `dist/pub`
- `--name`: Pakkenavn i den genererede `package.json`, standard `@webc.site/ui`
- `--ver`: Angiv pakkeversionsnummer, hvis udeladt læses `package.json` i nuværende arbejdskatalog eller tilbagelænes til `0.1.0`

### `add <comp..>`

Download npm-frie komponenter og transitive afhængigheder fra det første trins `dl`-artefakt til målkataloget, ændrer ikke værtens `package.json`, og vedligeholder `cache.csv` i outputkataloget for at beskytte lokalt manuelt ændrede filer (hvis lokale ændringer opdaget, springes de som standard over, ikke overskrevet).

- `<comp..>`: Påkrævet positionel parameter, understøtter komponentnavn (`Copy`), pakkekvalificeret navn (`@scope/pkg@ver/Comp`) eller online URL
- `--from, --src`: Komponentens kilde; understøtter npm-pakkenavne, lokale mapper eller eksterne HTTP-adresser; standard er `@webc.site/ui`
- `-o, --out`: Målindskrivningskatalog, standard `src/ui`
- `--lang`: Angiv liste over sprogkoder til download (kildesprog som tilbagelægning beholdes altid; hvis udeladt downloades alle tilgængelige sprog)
- `--force`: Tvingende overskrivning ved eksisterende lokalt manuelt ændrede filer, standard `false`

Komponenter med fler sprogsstøtte bruger relativ import til afhængigheden `$i18n/_.js`. `webc dl` kompilerer komponentens indgangspunkt, de understøttende JS-moduler, som indgangspunktet refererer til, samt `$i18n`-makroerne i `default.js`. `webc add` installerer automatisk dette modul. Ved separat installation bruges `webc add '$i18n'`. Når det er offentliggjort på en CDN, svarer det til `$i18n.js`.

### `site [mode]`

Vælg byggetilstand med `webc site app`, `webc site page` eller `webc site s3`. Hvis ingen angives, bygges `page`. I et repository kan du bruge `bun site` i stedet for `webc site`.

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

- `app` egner sig til WebView på mobiltelefoner. Indgangspunktet bruger ruter i formatet `#/zh/doc/dev`. Sidedata, demonstrationer, opslagsord og kodeafhængigheder pakkes alle i én JS-fil. Stilarter indlejres i pakken, og systemets skrifttyper bruges. Forretningsgrænseflader leveres fortsat af applikationen.
- `page` implementerer hele `page/`-kataloget i sitets rodkatalog. Hver rute genererer som standard en `index.html` i det tilhørende katalog. Besøg `/zh/doc/dev` for at læse det forrenderede dokument. Intern navigation indlæser JSON efter behov. 404-siden, RSS, sitemap, ikoner samt komponentpakken i `/c/` bevares.
- `s3` uploader først objekterne i `assets/` til et separat resourcedomæne med de Content-Type-værdier, der er angivet i `mime.json`, og offentliggør derefter `www/`. Resourcedomænet skal tillade cross-origin-læsning fra hovedsitet, og hovedsitets cookiedomæne skal udelukke resourcedomænet. HTML- og SEO-filerne forbliver på hovedsitet.

Gem offentliggørelsesindstillingerne i `site/site.nt`. Ved skift af tilstand sendes kun tilstandsnavnet.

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

- `out` er det fælles rodkatalog for de tre tilstande. `ui_dir` angiver komponentbibliotekets katalog, og `from` angiver kildesproget.
- `page.prefix` angiver resourcestien, som standard `/a/`. Hvis den ændres til `/static/`, skrives ressourcerne også til `page/static/`.
- Angiv resourcedomænet og stien i `s3.prefix`. Udskift eksempeldomænet, før du offentliggør. Sæt `s3.extensionless` til `false` for at bevare de oprindelige filendelser for de forskellige filtyper.
- I begge webtilstande kan `ext: .html` angives for at bevare sidernes filendelse, og `cdn_out` kan angive et separat outputkatalog for ressourcer. Outputkataloget fortolkes relativt til arbejdskataloget og ryddes under bygningen. Brug derfor et dedikeret katalog.
- Angiv `tran: true` på det øverste niveau for at køre inkrementel oversættelse før bygning. Funktionen er som standard deaktiveret.

`publish` peger på en JS-konfigurationsfil i samme katalog som `site.nt`, som indlæses under bygningen. Eksemplet nedenfor får Page til at pakke afhængigheder og S3 til at indlæse en bestemt version af `icode` fra jsDelivr. Hvis Page også bruger den samme kortlægning, skal du tilføje `page: { importmap }` i export-objektet.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Nøglerne i `importmap` kan matche moduler præcist eller bruge en pakkepræfiks, der slutter med `/`, til at matche understier. Værdierne for præfiksmatchning skal også slutte med `/`. Hvis der ikke angives nogen kortlægning, pakkes de lokale afhængigheder. App pakker altid sine afhængigheder.
- Som standard gemmes filerne kun lokalt. For at uploade dem under bygningen skal du tilføje `async upload(key, buf, mime)` til JS-konfigurationens `s3`. Skriv `buf` uændret til objektet ved `prefix + key`, og sæt Content-Type til `mime`. Byggeren venter, til uploaden er fuldført, og en fejl skal udløse en undtagelse. Returneringsværdien indgår ikke i navngivningen.
- Resourcenavnet baseres på hashen af det endelige indhold. Byggeren behandler først de refererede filer, overskriver derefter referencerne og beregner hashen for filerne på højere niveau. Hvis opdelingen i blokke skaber en cykel, mislykkes bygningen, og referencekæden opregnes.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` eller `-c` angiver sitets konfigurationsfil. Som standard læses `site/site.nt`.
- `--preview` starter en previewtjeneste efter bygningen. Adressen bestemmes af `preview.host` og `preview.port`.

### `i18n`

Skan alle komponent-ordrækker i kataloget, kompiler og generér sprog-pakker pr. komponentmodul i udviklingstilstand eller indhold-hash-udtræk i produktionsstilstand.

- `--dir`: Række af scan-kataloger, standard `['ui']`
- `--from`: Tilbagelægningssprogkode for kilde, standard `zh`
- `--mode`: Kompilationsmode, understøtter `prod` og `dev`, standard `prod`
- `--suffix`: Filnavnesuffiks for produktionspakke, angives som tom streng for output af rå hash-navn, standard `.js`
- `--out`: Lokalt outputkatalog, standard `dist/i18n`
- `--s3`: Upload produktionssprog-pakker til objektopbevaring og skriv den returnerede link ind i `lang_map`, standard `false`
- `--tran`: Kald `tran` for at oversætte ordrækker før kompilering, standard `false`
- `--include-demo`: Om ordrækker under `demo`-kataloget skal inkluderes, standard `false`

### `tran`

Valider først enkeltlags `.nt`-syntaks og interpolationsvariabler via [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), derefter kaldes [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) til at oversætte ordrækker og dokumentation.

- `--dir`: Række af kataloger at oversætte, er tom og `i18n.nt` eksisterer udføres efter konfigurationsfilens regler
- `-c, --conf`: Angiv sti til opgavens konfigurationsfil
- `--from`: Kildesprogkode, standard `zh`
- `-t, --to`: Angiv række af mål-sprogkoder, understøtter kommaadskilt eller gentagne parameters
- `--api-conf`: Sti til model-API-konfigurationsfil (standard læser `I18N_API_CONF` eller systemkonfigurationskatalogets `i18n.site/api.nt`)
- `-j, --jobs`: Global oversættelseskonkurrencens øvre grænse
- `--theirs`: Ved Git konfliktmarkører prioriteres indslagssiden, standard `false`
- `--purge`: Ryd mål-katalogets oversættelsescache og afslut, uden at anmode til oversættelsesservice, standard `false`
- `--check`: Udfør `.nt`-strukturvalidering før oversættelse, kan springes over med `--no-check`, standard `true`
- `--plain`: Tvinger oversættelsesfremskridt til at blive vist linje for linje. Som standard opdateres fremskridtslinjen automatisk i terminalen. Standardværdi: `false`
- `--quiet`：Deaktiver realtidsudskrivning af oversættelsesfremskridt, standardværdi `false`
- `--retry`: Antal af automatiske genforsøgstrunde ved genoversættelse, hvis nogle filer fejler, standardværdi er `3`

## Programmeringsgrænseflade

Modulerne for de enkelte underkommandoer ligger i `@webc.site/cli/cmd/`. Standardexportfunktionen tager enten et optionsobjekt eller parametre angivet positionelt. Parameternavnene svarer til de tilsvarende kommandolinjeindstillinger i snake_case-format.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` opretter en komponentmappe og returnerer dens absolutte sti.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`. Som standard er `comp` tom, `port` er `3000`, og `host` er `127.0.0.1`. Returnerer `{ web, url }`. I fuld websitemodus medfølger desuden en normaliseret `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. Som standard skrives til `dist/dl`. Returnerer `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Som standard læses fra `dist/dl` og skrives til `dist/pub`. Pakkenavnet er `@webc.site/ui`. Returnerer `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`. Som standard bruges `@webc.site/ui` som kilde og `src/ui` som output. `fetchFn` kan erstatte netværksanmodningerne, og `cdn_li` angiver listen over CDN-værter. Returnerer `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Som standard scannes `['ui']`, tilstand er `prod`, og output er `dist/i18n`. Returnerer `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Hvis `clear` er sand, returneres `{ cleared }`; ellers returneres SDK'ens oversættelsesresultat. `on_progress(ev)` modtager fremskridtsbegrænser, hvor begivenhedens felter inkluderer `kind`, `done`, `total`, `hit`, `fail`, `out` og `msg`. Modulet eksporterer desuden `progressRender(plain, out)`, som returnerer en callback til gengivelse af fremskridt.
- `cmd/site.js`: `site(cwd)` returnerer en byggeopgave for websitet med konfigurerede callbacks til oversættelse og offentliggørelse af komponenter. Opgaven kan fortsat konfigureres via metodekædning, hvorefter `build()` kan kaldes.

Standardværdierne for indstillingerne er samlet i `@webc.site/cli/const.js` og omfatter `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` og `DEFAULT_RETRY`.

## Konfigurationsfiler

### Oversættelsesopgave-konfiguration `i18n.nt`

Når `webc tran` udføres uden angivelse af `--dir`, søges der efter `i18n.nt` i arbejdskataloget:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Sti eller jokertegn-mønster for de `i18n`-kataloger der skal scannes
- `from`: Kildesprogkode
- `to`: Liste over mål-sprogkoder, hvis udeladt oversættes til alle understøttede sprog

Model-API-konfiguration `api.nt`, terminologiliste `i18n.term.nt` og oversættelsescache-mekanisme administreres samlet af [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Objektopbevarings-upload miljøvariabler

Når du kører `webc i18n --s3`, uploades sprogpakkerne via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) baseret på indholdshashen. Brug `--suffix` til at vælge, om der skal skrives objekter med filendelse eller uden filendelse.
