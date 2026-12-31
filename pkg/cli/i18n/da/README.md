# @webc.site/cli

Kommandolinjetilføjelse `webc`, der håndterer komponent-scaffolding-generering, hot reload-fejlfinding, to-trins bygning af uafhængige webkomponenter, komponentsynkronisering baseret på Git og relative symboliske lænker, oversættelseskompilering til flere sprog samt statisk visningssite-bygning.

Byggescriptet bruger sitets API via `@webc.site/site`. Projektets kontrolkonfiguration importeres fra `@webc.site/cli/knip.js`.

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
# Første trin: Kompiler ui/ til downloadbare komponenter (dist/dl), der er læsbare, bruger relative stier og bevarer nødvendige eksterne afhængigheder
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

# Byg og forhåndsvis det statiske websted
webc site --preview
```

## Kommandolinjeargumenter

### Opret webstedet

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Knyt det lokale værktøjssæt til med `--local /path/to/webc`. Komponenterne softlinkes fra den samme kildekode; kør `bun run add --no-pull`, når der ikke er netværksforbindelse. Føj `ui` til `--pages`, hvis der kræves en komponentliste og detaljesider. Nye komponenter er som standard udkast og kan først testes med `webc dev Alert`.

### `new <name>`

Det første bogstav bestemmer skabelontypen. Eksisterende mapper bliver ikke overskrevet.

- `webc new motionCurve` bruger lille camelCase-navngivning og genererer en ren skriptindgang `_.js` og en udskyet udgivelse af `i18n/<from>/README.md`.
- `webc new Alert` bruger PascalCase-navngivning og genererer komponentindgang, styles, dokumentation, komponentopslag og selvstændig demo.

- `<name>`: Påkrævet positionel parameter, komponentnavn
- `--ui-dir`: Komponentsamlingens rodmappe, standard `ui`
- `--from`: Kildesprog, som standard bruger sidens `from`, og når ikke konfigureret bruges `zh`
- `--cat`: Skriver kategorinavnet til `site/compGroup.js`. Som standard placeres værktøjer med camelCase i `cat_js`, mens komponenter med PascalCase placeres i `cat_ui`. `.api`-adaptere følger den tilsvarende komponent med samme navn.

### `check`

`webc check` og commit-hooks bruger fælles kontrol af stilenheder, kodestandarder, komponentafhængigheder, symboliske links og Knip. Komponentdemonstrationssiden kontrollerer, om offentlige komponenter og deres demonstrationer afhænger af udkast. Ved oprettelse og kontrol af komponenter læses `GROUP_LI`-arrayet i `site/compGroup.js`; navne i kommentarer medregnes ikke som registrerede.

- `import-cycle` opremser de lukkede kredsløb, der dannes af statiske imports og re-exports. Dynamiske imports, `require`-kald og ressourcer, der læses efter originaltekst eller adresse, indgår ikke i vurderingen.
- `import-layer` påpeger henvisninger på tværs af lag. Komponenter må ikke henvise til sitet, backenden eller byggeværktøjerne; sitet må ikke direkte henvise til backenden; og værktøjsbiblioteker må ikke henvise til sitets projekter eller backenden. Dynamiske imports overholder også disse grænser.

`knip.config.js` i projektets rodmappe importerer den delte konfiguration fra `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` registrerer de faktisk eksisterende build-indgange og de visninger, som routing aktiverer. Knip identificerer test via `bun test` i `package.json`. Først når komponentvisning er aktiveret, opføres komponenter og demo-indgange som selvstændige moduler. Hjælpefunktioner skal fortsat have faktiske kaldere.

### `dev [comp]`

Start en isoleret fejlfindings- eller udviklingstjeneste for en enkelt komponent eller et præsentationssted. Hvis `--from` ikke angives, bruges webstedets kildesprog; et uafhængigt komponentbibliotek bruger som standard `zh`.

- `[comp]`: Valgfrit komponentnavn, hvis udeladt starteres udstillingswebstedets tjeneste for hele sitet
- `--ui-dir`: Komponentsamlingens rodmappe, standard `ui`
- `--site-dir`: Udstillingswebstedets kildekodekatalog, standard `site`
- `--conf, -c`: Stien til webstedets konfigurationsfil; standardindlæser `<site-dir>/site.nt`
- `--from`: Kildesprog, som standard bruger sidens `from`, og når ikke konfigureret bruges `zh`
- `--port`: Web-debugport, standard `3000`
- `--host`: Lyt-vertadresse, standard `127.0.0.1`

### `dl`

Udgivelsesstatus afgøres ud fra `i18n/<from>/README.md` i kildesproget. Komponenter med `publish: false` medtages ikke i downloadpakken. Hvis en offentlig komponent direkte eller indirekte afhænger af et udkast, giver kommandoen en fejl, før outputkataloget ryddes, og oplyser afhængighedskæden.

Kompiler publiserbare komponenter til læsbare, uafhængige ESM-kataloger, der bevarer nødvendige eksterne afhængigheder (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, den delte runtime `_/` og `manifest.json`).

- `--ui-dir`: Komponentsamlingens rodmappe, standard `ui`
- `--from`: Kildesprog, som standard bruger sidens `from`, og når ikke konfigureret bruges `zh`
- `--out`: Outputkatalog, standard `dist/dl`
- `--tran`: Udfør `tran` inkrementel oversættelse før bygning, standard `false`

### `pub`

Læs downloadpakken ud fra filnavnene og sammendragene i `dl/manifest.json` og ignorer filer uden for listen. Hvis en fil mangler, stien er ugyldig eller sammendraget ikke stemmer overens, afbrydes processen. Generér en todelt udgivelsespakke: et rodkatalog med komprimerede `<Comp>.js`-filer (inline CSS, deduplicatede og opdelte `svg/<hash>.js`-filer samt komponentspecifikke `i18n/<Comp>/<lang>.js`-filer) samt underkataloget `dl/`.

- `--dl`: Førditrins resultatkatalog, standard `dist/dl`
- `--out`: Publikationspakkeens outputkatalog, standard `dist/pub`
- `--name`: Pakkenavn i den genererede `package.json`, standard `@webc.site/ui`
- `--ver`: Angiv pakkeversionsnummer, hvis udeladt læses `package.json` i nuværende arbejdskatalog eller tilbagelænes til `0.1.0`

### `add [comp..]`

I værtsprojektets forældremappe klones eller fast-forward-trækkes `webc`-repositoriet automatisk (standard `../webc`); projektets kildekode, konfigurerede stilarter og aktiverede indbyggede visninger scannes, og de nødvendige komponenter samt deres transitive afhængigheder symlinkes med relative stier til `ext`-mappen i `site.nt`. Ved oprydning af symlinks bruges samme sæt indgange. Hvis arbejdsområdet har ikke-committede ændringer, springes pull over. Et mislykket pull giver en fejl; `--no-pull` kan bruges til eksplicit at vælge den lokale kopi.

- `[comp..]`: valgfri positionel parameter; når den udelades, scannes projektets referencer automatisk, når den angives, oprettes symboliske lænker til de angivne komponenter og deres transitive afhængigheder
- `--ext, --out`: Målmappe, overskriver sidens `ext`, og når ikke konfigureret bruges `ext/webc`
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
- `page` implementerer hele `page/` i webstedets rod. Serveren skal kortlægge `/zh/doc/dev` til `/zh/doc/dev.html`. Interne links på webstedet indlæser JSON efter behov. 404-siden, RSS, sitemap og ikoner bevares. `/c/`-komponentpakken genereres kun, hvis komponentpræsentationen er aktiveret og der findes publiserbare komponenter.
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
- `page` kan angive `cdn_out` for at specificere et separat outputkatalog for ressourcer. Outputkatalo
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

Den officielle build filtrerer lokale og eksterne komponenter efter kildesprogets angivelse, og ved scanning af projektets rodmappe udelades kladder ligeledes. Eksplicit angivelse af en kladdemappe giver en fejl. Udviklingsordbogen kan indeholde kladder, som ikke kan uploades. Kommandoen udskriver kortlægningen mellem sprog og filnavn.

- `--dir`: Række af scan-kataloger, standard `['ui']`
- `--from`: Kildesprog, som standard bruger sidens `from`, og når ikke konfigureret bruges `zh`
- `--mode`: Kompileringstilstand, understøtter `prod`, `comp` og `dev`, som standard `prod`
- `--suffix`: Filnavnesuffiks for produktionspakke, angives som tom streng for output af rå hash-navn, standard `.js`
- `--out`: Lokalt outputmappe, standard i udviklingsmode er `.cache/i18n`, mens standard i andre tilstande er `dist/i18n`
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
