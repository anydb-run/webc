# @webc.site/cli

Die `webc`-opdraglyninstrument, verantwoordelik vir komponent-geraamtegenerering, warm-herlaaiontfout, twee-stap onafhanklike Web-komponentbou, nul-npm komponent-aflaai en -installasie, meertalige vertalingskompilering, asook Web- en Lynx-produksiepakkette.

Elke subopdrag word gelyktyds as 'n module per pad geëksporteer en kan programmaties in Node- of Bun-skripte aangeroep word.

## Installasie

Installeer die globale opdraglyninstrument (vereis eers [Bun](https://bun.sh/) te installeer):

```sh
bun i -g @webc.site/cli
```

## Gebruik

Skep en voorskou 'n enkele komponent of 'n volledige demonstrasiewerf:

```sh
# Genereer komponent, style, terme en voorskou-skelem onder ui/Alert
webc new Alert

# Begin die volledige biblioteek-demonstrasiewerf-ontwikkelingsserver
webc dev

# Begin die enkele-komponent-ontfoutserver, met Lynx-bundeldiens en burebladkonteneer
webc dev Copy --lynx --desktop
```

Bou nul-npm-afhanklikheid onafhanklike komponente in twee stappe en laai hulle na die teikenmap:

```sh
# Stap een: Kompileeer ui/ na leesbare, relatiewe-pad, nul-npm-afhanklikheid laaibare komponente (dist/dl)
webc dl

# Stap twee: Genereer vir CDN/npm-publikasie gecomprimeerde en online-URL-impoarteerbare produkte vanaf dist/dl (dist/pub)
webc pub

# Laai Copy en sy afhanklike komponente af van die verstek npm CDN na src/ui (sonder om package.json te verander)
webc add Copy

# Laai slegs die gespesifiseerde tale af soos vereis, en pas die bron of uitvoermap aan
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Vertaal en bou die volledige webwerf of twee-plataform-toepassing:

```sh
# Verifieer .nt-sintaks en voer inkriementale vertaling uit via @i18n.site/sdk
webc tran

# Kompileeer slegs twee-plataform-taalpakkette na dist/i18n
webc i18n --target all

# Kompileeer taalpakkette en bou Web- en Lynx-produksieartefakte
webc build --target all

# Bou onafhanklike demonstrasiewerf (sinchroneer /c/ online-komponentpak-eksport), kan ook plaaslike voorskoudiens begin
webc site --preview
```

## Opdraglynargumente

### `new <name>`

Genereer 'n suiwer funksionele komponent-geraamte in die gespesifiseerde komponentmap.

- `<name>`: vereiste posisieparameter, komponentnaam
- `--ui-dir`: komponentbiblioteek-wortelmap, verstek `ui`
- `--from`: brontaalkode, verstek `zh`

### `dev [comp]`

Begin 'n enkele-komponent- of volledige-demonstrasiewerf-ontwikkelingsserver.

- `[comp]`: kiesbare komponentnaam, begin die volledige webwerf-demonstrasiediens wanneer weggelaat
- `--ui-dir`: komponentbiblioteek-wortelmap, verstek `ui`
- `--from`: brontaalkode, verstek `zh`
- `--port`: Web-ontfoutpoort, verstek `3000` (Lynx-diens gebruik `port + 1`)
- `--host`: luistergasheer-adres, verstek `127.0.0.1`
- `--lynx`: begin ook die Lynx-kompiliering-ontwikkelingsserver en `/_webc_reload` outo-verfris-kanale, verstek `false`
- `--desktop`: aktiveer Lynx-ontfouting en begin die `desktop/lynxtron` bureblad-ontfoutgasheer, verstek `false`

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
- `--from`: komponentbron, ondersteun npm-paknaam, plaaslike map of verre HTTP-adres, verstek `@webc.site/ui`
- `-o, --out`: teiken-skrifmap, verstek `src/ui`
- `--lang`: spesifiseer die te-laai taalkodelys (teruggreep-brontaal word altyd behou; wanneer weggelaat, laai alle beskikbare tale af)
- `--force`: geforceerde oorsteek wanneer plaaslik handgewysigde lêers bestaan, verstek `false`

### `site`

Bou 'n publisereerbare statiese komponent-demonstrasiewerf, uitvoer komponentlys JSON en Markdown-dokumentasie onder elke taal, en heg die onafhanklike publikasiepak by `/c/` (insluitend `/c/dl/`).

- `--ui-dir`: komponentbiblioteek-wortelmap, verstek `ui`
- `--site-dir`: demonstrasiewerf-bronkode-map, verstek `site`
- `--from`: brontaalkode, verstek `zh`
- `--out`: uitvoermap, verstek `dist/site`
- `--suffix`: inhoud-hashing taalpakketsnaamsuffiks, verstek `.js`
- `--s3`: laai produksietaalpakkette op na objek-opberging via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), verstek `false`
- `--tran`: voer `tran`-inkriementale vertaling uit voor bou, verstek `false`
- `--preview`: begin plaaslike HTTP-voorskoudiens na bou (met SPA-teruggreep), verstek `false`
- `--port`: plaaslike voorskoupoort, verstek `4173`
- `--host`: plaaslike voorskougasheer-adres, verstek `127.0.0.1`

### `i18n`

Skandeer alle komponenttermes in die map, kompilieer en genereer ontwikkelingsmodus-per-komponent-module of produksiemodus-inhoud-hash-geaggegregeerde taalpakkette.

- `--dir`: skandeermap-reeks, verstek `['ui']`
- `--from`: teruggreep-brontaalkode, verstek `zh`
- `--target`: kompileeer-teiken, ondersteun `web`, `lynx` of `all`, verstek `web`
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
- `--retry`：Aantal outomatiese herprobeer-rondes vir aanvullende vertalings wanneer sommige lêers misluk, standaard `1`

### `build`

Voer produksietaalpakkets-kompilering, `$i18n`-abstrakte sintaksboom-verskuiwing en Rsbuild-twee-plataform-bou uit.

- `--entry`: inspoel lêer-pad, wanneer weggelaat word outomaties die eerste komponent se `demo/_.js` of `_.js` gevind
- `--dir`: term-skandeermap-reeks, verstek `['ui']`
- `--from`: brontaalkode, verstek `zh`
- `--target`: bou-teiken, ondersteun `web`, `lynx` of `all`, verstek `web`
- `--suffix`: produksietaalpakkets-suffiks, verstek `.js`
- `--out`: uitvoer-wortelmap, verstek `dist`
- `--s3`: laai taalpakkette op na objek-opberging en spuit online-URL's in die inspoel-konfigurasie in, verstek `false`
- `--tran`: voer outomaties `tran` uit voor bou, verstek `false`
- `--desktop`: sinchronies Lynx-artefakte bou en `main.lynx.bundle` na `desktop/lynxtron` kopieseër, verstek `false`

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

Wanneer `--s3` geaktiveer is, laai taalpakkette op volgens inhoud-hashing via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), met `--suffix` om te bepaal of skryf na met-uitbreiding-objekte of sonder-suffiks-objekte.
