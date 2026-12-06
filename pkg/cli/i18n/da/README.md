# @webc.site/cli

`webc`-kommandolinjeværktøj, der håndterer komponent-scaffolding, hot reload-fejlsøgning, to-trins byggeri af uafhængige webkomponenter, npm-fri komponentinstallation, multilinguistisk oversættelseskompilering samt Web- og Lynx-produktionspakning.

Alle underkommandoer eksporteres også som moduler via sti og kan kaldes programmatically i Node- eller Bun-skripte.

## Installation

Installer det globale kommandolinjeværktøj (kræver at [Bun](https://bun.sh/) er installeret først):

```sh
bun i -g @webc.site/cli
```

## Brug

Opret og forhåndsvis en enkelt komponent eller et komplet udstillingswebsted:

```sh
# Generér komponent, stil, ordrække og forhåndsvisningsskabelon under ui/Alert
webc new Alert

# Start udviklingsserveren for udstillingswebstedet med hele biblioteket
webc dev

# Start fejlsøgningsserveren for én komponent med Lynx-bundletjeneste og skrivebordskontainer
webc dev Copy --lynx --desktop
```

To-trins byggeri af uafhængige komponenter uden npm-afhængigheder, downloadet til målkataloget:

```sh
# Trin 1: Kompilér ui/ til læsbare komponenter med relative stier og uden npm-afhængigheder (dist/dl)
webc dl

# Trin 2: Generér komprimeret output med online URL-import til CDN/npm-publicering fra dist/dl (dist/pub)
webc pub

# Download Copy og dens afhængige komponenter fra standard npm CDN til src/ui (package.json ændres ikke)
webc add Copy

# Download kun angivne sprog efter behov og tilpas kilde eller outputkatalog
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Oversæt og byg hele webstedet eller en tværgående applikation:

```sh
# Valider .nt-syntaks og udfør inkrementel oversættelse via @i18n.site/sdk
webc tran

# Kompilér kun tværgående sprog-pakker til dist/i18n
webc i18n --target all

# Kompilér sprog-pakker og byg Web- og Lynx-produktionsartefakter
webc build --target all

# Byg uafhængigt udstillingswebsted (eksporterer samtidig /c/ online-komponentpakke), kan samtidig starte lokal forhåndsvisningstjeneste
webc site --preview
```

## Kommandolinjeargumenter

### `new <name>`

Generér et rent funktionelt komponent-scaffold i den angivne komponentkatalog.

- `<name>`: Påkrævet positionel parameter, komponentnavn
- `--ui-dir`: Komponentsamlingens rodmappe, standard `ui`
- `--from`: Kildesprogkode, standard `zh`

### `dev [comp]`

Start udviklingsserveren for én komponent eller for hele udstillingswebstedet.

- `[comp]`: Valgfrit komponentnavn, hvis udeladt starteres udstillingswebstedets tjeneste for hele sitet
- `--ui-dir`: Komponentsamlingens rodmappe, standard `ui`
- `--from`: Kildesprogkode, standard `zh`
- `--port`: Web-fejlsøgningsport, standard `3000` (Lynx-tjenesten bruger `port + 1`)
- `--host`: Lyt-vertadresse, standard `127.0.0.1`
- `--lynx`: Start samtidig Lynx-kompileringsserver og `/_webc_reload` auto-opsay-kanal, standard `false`
- `--desktop`: Aktivér Lynx-fejlsøgning og start `desktop/lynxtron` skrivebords-fejlsøgningsværten, standard `false`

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
- `--from`: Komponentkilde, understøtter npm-pakkenavn, lokalt katalog eller fjern HTTP-adresse, standard `@webc.site/ui`
- `-o, --out`: Målindskrivningskatalog, standard `src/ui`
- `--lang`: Angiv liste over sprogkoder til download (kildesprog som tilbagelægning beholdes altid; hvis udeladt downloades alle tilgængelige sprog)
- `--force`: Tvingende overskrivning ved eksisterende lokalt manuelt ændrede filer, standard `false`

### `site`

Byg et publicerbart statisk komponent-udstillingswebsted, output af komponentlistens JSON og Markdown-dokumentation pr. sprog, og monter uafhængig publiceringspakke under `/c/` (inkl. `/c/dl/`).

- `--ui-dir`: Komponentsamlingens rodmappe, standard `ui`
- `--site-dir`: Udstillingswebstedets kildekodekatalog, standard `site`
- `--from`: Kildesprogkode, standard `zh`
- `--out`: Outputkatalog, standard `dist/site`
- `--suffix`: Filnavnesuffiks for indhold-hash sprog-pakke, standard `.js`
- `--s3`: Upload produktionssprog-pakker via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) til objektopbevaring, standard `false`
- `--tran`: Udfør `tran` inkrementel oversættelse før bygning, standard `false`
- `--preview`: Start lokal HTTP-forhåndsvisningstjeneste efter bygning (inkl. SPA-tilbagelægning), standard `false`
- `--port`: Lokal forhåndsvisningsport, standard `4173`
- `--host`: Lokal forhåndsvisningsvertadresse, standard `127.0.0.1`

### `i18n`

Skan alle komponent-ordrækker i kataloget, kompiler og generér sprog-pakker pr. komponentmodul i udviklingstilstand eller indhold-hash-udtræk i produktionsstilstand.

- `--dir`: Række af scan-kataloger, standard `['ui']`
- `--from`: Tilbagelægningssprogkode for kilde, standard `zh`
- `--target`: Kompilationsmål, understøtter `web`, `lynx` eller `all`, standard `web`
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

### `build`

Udfør produktionssprog-pakke kompilation, `$i18n` abstrakt syntakses træ-erstatning og Rsbuild tværgående bygning.

- `--entry`: Indgangsfil-sti, hvis udeladt søges automatisk efter første komponents `demo/_.js` eller `_.js`
- `--dir`: Række af ordrække-scan-kataloger, standard `['ui']`
- `--from`: Kildesprogkode, standard `zh`
- `--target`: Byggemål, understøtter `web`, `lynx` eller `all`, standard `web`
- `--suffix`: Produktionssprog-pakkens suffiks, standard `.js`
- `--out`: Output-rodmappe, standard `dist`
- `--s3`: Upload sprog-pakker til objektopbevaring og injicer online URL i indgangsfil-konfigurationen, standard `false`
- `--tran`: Udfør `tran` automatisk før bygning, standard `false`
- `--desktop`: Byg Lynx-artefakter synchroniseret og kopiér `main.lynx.bundle` til `desktop/lynxtron`, standard `false`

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

Når `--s3` er aktiveret, uploades sprog-pakker via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) pr. indhold-hash, hvor `--suffix` bestemmer om der skrives objekter med eller uden filendelse.
