# @webc.site/cli

Kommandolinjetilføjelse `webc`, der håndterer komponent-scaffolding-generering, hot reload-fejlfinding, to-trins bygning af uafhængige webkomponenter, komponentsynkronisering baseret på Git og relative symboliske lænker, oversættelseskompilering til flere sprog samt statisk visningssite-bygning.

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

Byg uafhængige komponenter i to trin, eller synkroniser symbolisk lænkede komponenter fra forældrekatalogets `webc`-repository.

```sh
# Trin 1: Kompilér ui/ til læsbare komponenter med relative stier og uden npm-afhængigheder (dist/dl)
webc dl

# Trin 2: Generér komprimeret output med online URL-import til CDN/npm-publicering fra dist/dl (dist/pub)
webc pub

# Kloner eller opdaterer ../webc i forældrekataloget, skanner projektets referencer og opretter symboliske lænker til komponenter og deres transitive afhængigheder i ext/webc
webc add

# Opretter eksplicit symbolisk lænke til angivne komponenter, eller springer git pull over for at genbruge det lokale repository
webc add Copy --no-pull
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

Det første bogstav bestemmer skabelontypen. Eksisterende mapper bliver ikke overskrevet.

- `webc new motionCurve` bruger lille camelCase-navngivning og genererer en ren skriptindgang `_.js` og en udskyet udgivelse af `i18n/<from>/README.md`.
- `webc new Alert` bruger PascalCase-navngivning og genererer komponentindgang, styles, dokumentation, komponentopslag og selvstændig demo.

- `<name>`: Påkrævet positionel parameter, komponentnavn
- `--ui-dir`: Komponentsamlingens rodmappe, standard `ui`
- `--from`: Kildesprogkode, standard `zh`
- `--cat`: Skriver kategorinavnet til `site/compGroup.js` (lower camelCase tildeles som standard til `cat_js`)

### `check`

Eksekverer samlet kontrol af stileheder, repositoriets statiske konventionsvagt, validering af `ext/webc`-symlink (hvis eksisterende, valideres efter forældrekataloget `../webc/ui`) samt `knip`. Ved fejl afsluttes med ikke-nul statuskode.

### `dev [comp]`

Start en isoleret fejlfindings- eller udviklingstjeneste for en enkelt komponent eller et præsentationswebsted.

- `[comp]`: Valgfrit komponentnavn, hvis udeladt starteres udstillingswebstedets tjeneste for hele sitet
- `--ui-dir`: Komponentsamlingens rodmappe, standard `ui`
- `--site-dir`: Udstillingswebstedets kildekodekatalog, standard `site`
- `--conf, -c`: Stien til webstedets konfigurationsfil; standardindlæser `<site-dir>/site.nt`
- `--from`: Kildesprogkode, standard `zh`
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

### `add [comp..]`

Kloner automatisk eller fast-forward pull'er `webc`-repository i værtiprojektets forældrekatalog (standard `../webc`). Efter at have scannet projektets kildekode og de indbyggede view, der er aktiveret i `site.nt`, oprettes symboliske lænker via relative stier til de nødvendige komponenter og deres transitive afhængigheder i `ext/webc`. Hvis arbejdsområdet har utilregnerede ændringer eller er offline, bevarer det lokale kopi og fortsætter med at synkronisere symboliske lænker.

- `[comp..]`: valgfri positionel parameter; når den udelades, scannes projektets referencer automatisk, når den angives, oprettes symboliske lænker til de angivne komponenter og deres transitive afhængigheder
- `--ext, --out`: målmappe for eksterne komponenter, standard `ext/webc`
- `--from`: angiver direkte en lokal `ui`-mappe, springer over `git clone` og `git pull`
- `--repo`: Git-repository-URL, der bruges ved kloning af `webc`, standard `https://atomgit.com/anydb/webc.git`
- `--site-dir`: konfiguration og indgangsmappe for stationen, der bruges til at scanne aktiverede indbyggede view, standard `site`
- `--pull` / `--no-pull`: om `git pull` skal udføres, når `webc`-repository allerede findes i forældrekataloget, standard `true`
- `--list`: viser de symbolisk lænkede komponenter og deres status
- `--check`: validerer, om der findes døde, forkerte eller konflikterende symboliske lænker; afslutter med ikke-nul status ved undtagelse
- `--prune`: fjerner symboliske lænker, der ikke længere refereres fra projektets kildekode eller transitive afhængigheder

Komponenter, der bruger flere sprog, er afhængige af `$i18n/_.js` gennem relativ import. `webc dl` kompilerer komponentens indgang, understøttende JS-moduler, der refereres fra indgangen, samt `$i18n`-makroerne i `default.js`. `webc add` tilslutter automatisk dette modul og dets transitive afhængigheder; ved tilslutning alene bruges `webc add '$i18n'`. Efter udgivelse til CDN svarer det til `$i18n.js`.

### `site [mode]`

Vælg byggetilstand med `webc site app`, `webc site page` eller `webc site s3`. Hvis ingen angives, bygges `page`. I et repository kan du bruge `bun site` i stedet for `webc site`.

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

- `app` egner sig til WebView på mobiltelefoner. Indgangspunktet bruger ruter i formatet `#/zh/doc/dev`. Sidedata, demonstrationer, opslagsord og kodeafhængigheder pakkes alle i én JS-fil. Stilarter indlejres i pakken, og systemets skrifttyper bruges. Forretningsgrænseflader leveres fortsat af applikationen.
- `page` deployer hele `page/` til stættets rodmappe. Serveren skal kortlægge `/zh/doc/dev` til `/zh/doc/dev.html`. Navigation på stættet henter JSON efter behov. Bevar 404, RSS, sitekort, ikoner og `/c/`-komponentpakken.
- `s3` bygges kun i minde. Ressourcedomænet leverer hashede ressourcer og `<hash>.md`-indhold, mens hovedwebsiden leverer web-sider, indekser og sitemap. Ressourcedomænet skal tillade krydsdomsæne-udlæsning fra hovedwebsiden. Hovedsiden bruger `index.html`, andre sider bruger direkte objektnøgler som `zh`, `zh/doc/dev` m.fl. Gamle links på `/zh/` redirecteres med 301 til `/zh`, hvor query-parametre bevares.

Begge onlinetilstande publicerer [llms.txt](https://llmstxt.org/) og `sitemap.xml` i sitets rodkatalog. Modellen vælger sprog ud fra `/llms.txt` og finder derefter det tilhørende Markdown-indhold i `/zh/llms.txt`. Søgemaskiner behøver kun at indsende `/sitemap.xml`, som indeholder en liste over gzip-opdelte filer for hvert sprog. Indholdets adresse for `page` har formatet `/zh/doc/dev.md`, mens indholdets adresse for `s3` består af `s3.prefix` og filnavnet. Sørg for, at indholdet kan læses offentligt.

Skriv publiceringsindstillingerne i `site/site.nt`, hvor `url` bruges til at generere kanoniske adresser og absolutte links i indekset.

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

- `out` angiver output-rodmappe for `page` og `app`. `from` angiver kilde-sproget ved side-scanning og oversættelse.
- `lang.default` er det sprog, der bruges, når besøgerens sprog ikke matcher; standarden er `en`, og det skal være et sprog, som websitet understøtter. `lang.order` angiver den foretrukne rækkefølge i sprogmenuen.
- Når oversættelsen af publicerede sider mangler, er tom eller er markeret som udkast, viser byggeprocessen alle manglende poster på én gang og bevarer den forrige publiceringsmappe.
- `page.prefix` angiver resourcestien, som standard `/a/`. Hvis den ændres til `/static/`, skrives ressourcerne også til `page/static/`.
- Angiv resourcedomænet og stien i `s3.prefix`. Udskift eksempeldomænet, før du offentliggør. Sæt `s3.extensionless` til `false` for at bevare de oprindelige filendelser for de forskellige filtyper.
- `page` kan angive `cdn_out` for at specifice en separat ressource-output-mappe. Output-mapperes løses relativt for arbejdsmappen og ryddes ved bygning; brug venligst en dedikeret mappe.
- Ved at sætte `tran: true` i topniveauet udføres inkrementel oversættelse før lokal bygning. S3-tilstand læser kun eksisterende oversættelser.

`publish.js` og `site.nt` ligger i samme mappe og indlæses ved byggeri. Eksemplet nedenunder lader Page bundte afhængigheder og lader S3 indlæse den angivne version af `lang` fra jsDelivr. Hvis Page også bruger samme mapping, tilføj `page: { importmap }` i eksportobjektet.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Nøglerne i `importmap` kan matche moduler præcist eller bruge en pakkepræfiks, der slutter med `/`, til at matche understier. Værdierne for præfiksmatchning skal også slutte med `/`. Hvis der ikke angives nogen kortlægning, pakkes de lokale afhængigheder. App pakker altid sine afhængigheder.
- I `publish.js` konfigureres `s3.publish(assets, pages)`. Byggeren indsamler en komplet manifest i hukommelsen og venter på, at publicerings-tilbagekaldet er gennemført. Begge objektgrupper er nøgleført efter sti med `[Buffer, MIME-type]` som værdi. Uden konfigureret tilbagekald foretages kun build.
- S3 genererer og komprimerer HTML pr. sprog. Siderne indlæser stilarter, importkort og forretningscript via den faste `/B.js`. Flersprogede links skrives til sitekortet.
- Ved publicering indstilles `Content-Type` efter objekttype. Upload først hashressourcen. Ved første tilslutning skrives `B.js` først, derefter den almindelige side og forsiden. Ved efterfølgende publicering skiftes `B.js` ud efter forsiden. Indstil `Cache-Control: no-store` for `/B.js`, og sørg for, at CDN'en og servicearbejdstreaden springer cachen over.
- `webc site s3 --preview` leverer sider og statiske ressourcer direkte fra hukommelsen og springer publicerings-tilbagekaldet over. Undtaget rodstien vides adresser med sluttende skråstreg 301-omdirigeret til adressen uden sluttende skråstreg, mens query-parametre bevares.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, hvor `comp` standard er tom, `port` er `3000` og `host` er `127.0.0.1`. Returnerer `{ web, url }`; fuld stætte-tilstand inkluderer også den normaliserede `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`. Som standard skrives til `dist/dl`. Returnerer `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`. Som standard læses fra `dist/dl` og skrives til `dist/pub`. Pakkenavnet er `@webc.site/ui`. Returnerer `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, kloner eller trækker forældrekatalogets `webc`-repository og opretter symboliske lænker til komponenter og transitive afhængigheder via relative stier, returnerer `{ created, skipped, repo, action }`. Eksporterer desuden `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` samt statuskonstanter `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`. Som standard scannes `['ui']`, tilstand er `prod`, og output er `dist/i18n`. Returnerer `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Hvis `clear` er sand, returneres `{ cleared }`; ellers returneres SDK'ens oversættelsesresultat. `on_progress(ev)` modtager fremskridtsbegrænser, hvor begivenhedens felter inkluderer `kind`, `done`, `total`, `hit`, `fail`, `out` og `msg`. Modulet eksporterer desuden `progressRender(plain, out)`, som returnerer en callback til gengivelse af fremskridt.
- `cmd/site.js`: `site(cwd)` returnerer en byggeopgave for websitet med konfigurerede callbacks til oversættelse og offentliggørelse af komponenter. Opgaven kan fortsat konfigureres via metodekædning, hvorefter `build()` kan kaldes.

Standardværdier for indstillinger er samlet i `@webc.site/cli/const.js`, herunder `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` og `DEFAULT_RETRY`.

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
