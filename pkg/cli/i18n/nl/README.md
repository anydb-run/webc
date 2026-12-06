# @webc.site/cli

`webc`-regeltool, verantwoordelijk voor het genereren van component-scaffolding, hot-reload debugging, de twee-stappenbouw van onafhankelijke webcomponenten, het downloaden en installeren van componenten zonder npm, vertaling en compilatie in meerdere talen, en productiepakketten voor web en Lynx.

Elk subcommando wordt tegelijkertijd als module geëxporteerd via het pad en kan programmatisch worden aangeroepen in Node- of Bun-scripts.

## Installatie

Installeer de globale regeltool (eerst [Bun](https://bun.sh/) installeren):

```sh
bun i -g @webc.site/cli
```

## Gebruik

Maak en bekijk een enkele component of een volledige demonstratiewebsite:

```sh
# Genereer onder ui/Alert een component, stijlen, termen en een voorbeeldtemplate
webc new Alert

# Start de ontwikkelingsserver voor de volledige bibliotheekdemonstratiewebsite
webc dev

# Start de debugserver voor een enkele component, inclusief Lynx-bundeldienst en een desktopcontainer
webc dev Copy --lynx --desktop
```

Bouw in twee stappen een onafhankelijke component zonder npm-afhankelijkheden en download deze naar de doelmap:

```sh
# Stap 1: compileer ui/ tot een downloadbare component met leesbare, relatieve paden en zonder npm-afhankelijkheden (dist/dl)
webc dl

# Stap 2: genereer vanuit dist/dl gecomprimeerde bestanden en online URL-importeerbare output voor publicatie op CDN/npm (dist/pub)
webc pub

# Download Copy en zijn afhankelijkheden vanaf de standaard npm CDN naar src/ui (zonder package.json aan te passen)
webc add Copy

# Download naar behoefte alleen de gewenste talen en pas de bron of uitvoermap aan
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Vertaal en bouw de volledige website of de applicatie voor beide platforms:

```sh
# Controleer de .nt-syntaxis en voer een incrementele vertaling uit via @i18n.site/sdk
webc tran

# Compileer alleen de taalpakketten voor beide platforms naar dist/i18n
webc i18n --target all

# Compileer de taalpakketten en bouw de productieversies voor Web en Lynx
webc build --target all

# Bouw een onafhankelijke presentatiewebsite (synchroniseer en exporteer het online componentenpakket uit /c/), waarbij tegelijkertijd een lokale previewservice kan worden gestart
webc site --preview
```

## Command-line arguments

### `new <name>`

Genereer een scaffolding voor een puur functionele component in de opgegeven componentmap.

- `<name>`: verplichte positionele parameter, componentnaam
- `--ui-dir`: de rootmap van de componentenbibliotheek, standaard `ui`
- `--from`: bronstaalcode, standaard `zh`

### `dev [comp]`

Start de ontwikkelingsserver voor een enkele component of de volledige showcase.

- Optionele componentnaam; als deze wordt weggelaten, wordt de weergavedienst voor de volledige site gestart
- --ui-dir: de rootmap van de componentenbibliotheek, standaard `ui`
- --from: de bronstaalcode, standaard `zh`
- `--port`: Web-debugpoort, standaard `3000` (Lynx-service gebruikt `port + 1`)
- --host: luistert naar het hostadres, standaard `127.0.0.1`
- --lynx: start tegelijkertijd de Lynx-compilerontwikkelingsserver en het automatische verversingskanaal `/_webc_reload`, standaard `false`
- `--desktop`: activeert de Lynx-debugging en start de `desktop/lynxtron`-desktop-debugginghost, standaard `false`

### `dl`

Stap 1: bouwen – compileer de componentenmap naar een zelfstandige ESM-map die leesbaar is en geen npm-afhankelijkheden vereist (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, de gedeelde runtime `_/` en `manifest.json`).

- `--ui-dir`: de rootmap van de componentenbibliotheek, standaard `ui`
- `--from`: bronstaartcode, standaard `zh`
- `--out`: uitvoermap, standaard `dist/dl`
- --tran: Voer voorafgaand aan het bouwen de incrementele vertaling `tran` uit, standaard `false`

### `pub`

Stap 2 - Build: Lees alleen de uitvoermap `dl` en genereer een tweelaags publicatiepakket met een rootmap die gecomprimeerde `<Comp>.js`-bestanden bevat (met inline CSS, gedupliceerde en opgesplitste `svg/<hash>.js`-bestanden en een map per component `i18n/<Comp>/<lang>.js`), plus de submap `dl/`.

- --dl：Eerste stap: maak de resultatenmap aan, standaard `dist/dl`
- --out：Outputmap voor het publicatiepakket, standaard `dist/pub`
- `--name`: De pakketnaam voor de gegenereerde `package.json`, standaard `@webc.site/ui`
- `--ver`：Specificeert het versienummer van het pakket. Als dit wordt weggelaten, wordt het versienummer uit `package.json` in de huidige werkmap gelezen, anders wordt `0.1.0` als standaardwaarde gebruikt.

### `add <comp..>`

Download vanaf de eerste stap `dl` nul npm-componenten en hun transitive dependencies naar de doelmapping zonder de `package.json` van de host aan te passen. Onderhoud in de outputmapping tevens `cache.csv` om lokaal handmatig gewijzigde bestanden te beschermen (ontdekte lokale wijzigingen worden standaard overgeslagen en niet overschreven).

- `<comp..>`: Verplichte positionele parameter; ondersteunt componentnamen (`Copy`), pakketgespecificeerde namen (`@scope/pkg@ver/Comp`) of online-URL's
- `--from`: Bron van het component; ondersteunt npm-pakketnamen, lokale mappen of externe HTTP-adressen, standaard `@webc.site/ui`
- `-o, --out`: Doelmap voor schrijven, standaard `src/ui`
- `--lang`: Specificeert de lijst met te downloaden taalcodes (de bron-uitvaltaal wordt altijd behouden; bij weglating worden alle beschikbare talen gedownload)
- `--force`: Forceert overschrijven wanneer er lokaal handmatig gewijzigde bestanden aanwezig zijn, standaard `false`

### `site`

Bouwt een publiceerbare statische componentendemonstratiewebsite, genereert per taal een JSON-componentenlijst en Markdown-documentatie, en monteert een afzonderlijk publicatiepakket onder `/c/` (inclusief `/c/dl/`).

- `--ui-dir`: Rootmap van de componentbibliotheek, standaard `ui`
- `--site-dir`: toont de broncode-map van de site, standaard `site`
- `--from`: bronstaartaalcode, standaard `zh`
- `--out`: uitvoermap, standaard `dist/site`
- `--suffix`: Bestandsextensie voor de bestandsnaam van het taalpakket met inhoudshaal, standaard `.js`
- `--s3`: Uploadt de productietaalpakketten naar objectopslag via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), standaard `false`
- `--tran`: Voer vóór het bouwen eerst `tran` uit voor incrementale vertaling, standaard `false`
- `--preview`: start na het bouwen een lokale HTTP-previewdienst (inclusief SPA-fallback), standaard `false`
- --port: Lokale previewpoort, standaard `4173`
- `--host`: adres voor de lokale preview-host, standaard `127.0.0.1`

### `i18n`

Scan alle componentvermeldingen in de map en compileer ze om een taalpakket te genereren, ofwel per componentmodule in de ontwikkelmodus, ofwel samengevat op basis van de content-hash in de productiemodus.

- `--dir`: Array met te scannen mappen, standaard `['ui']`
- `--from`: Terugvaltaalcode, standaard `zh`
- `--target`: compileerdoel, ondersteunt `web`, `lynx` of `all`, standaard `web`
- `--mode`: compileermodus, ondersteunt `prod` en `dev`, standaard `prod`
- `--suffix`: achternaam van de bestandsnaam van de productbundel; bij een lege tekenreeks wordt een blote hashnaam weergegeven, standaard `.js`
- `--out`: lokale uitvoermappad, standaard `dist/i18n`
- `--s3`: uploadt de producttaalbestanden naar objectopslag en schrijft de geretourneerde link in `lang_map`, standaard `false`
- `--tran`: roept vóór het compileren `tran` aan om de vertaaltermen te vertalen, standaard `false`
- `--include-demo`: of termen in de `demo`-map worden opgenomen, standaard `false`

### `tran`

Gebruik eerst [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) om de syntax en interpolatievariabelen van enkele-laag `.nt` te valideren, en roep daarna [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) aan om termen en documenten te vertalen.

- `--dir`: reeks mappen die vertaald moeten worden; is leeg en bestaat `i18n.nt`, dan wordt uitgevoerd volgens de regels in het configuratiebestand
- `-c, --conf`: pad naar het taakconfiguratiebestand opgeven
- `--from`: bronstaalcode, standaard `zh`
- `-t, --to`: reeks doeltaalcodes opgeven, ondersteunt kommagescheiden waarden of herhaalde parameters
- `--api-conf`: pad naar het model-API-configuratiebestand (leest standaard `I18N_API_CONF` of de systeemconfiguratiemap `i18n.site/api.nt`)
- `-j, --jobs`: globale limiet voor het aantal gelijktijdige vertalingen
- `--theirs`: geeft bij Git-conflicttags de voorkeur aan de samenvoegingskant, standaard `false`
- `--purge`: Wis de vertaalcache van de doelmapping en sluit af zonder een vertaalinterface aan te roepen, standaard `false`
- `--check`: Voert vóór de vertaling een validatie van de `.nt`-structuur uit. Gebruik `--no-check` om dit over te slaan. Standaard `true`
- `--plain`: Forceert de vertalingsvoortgang om regel voor regel te worden weergegeven. Standaard wordt de voortgangsbalk automatisch bijgewerkt in de terminal. Standaardwaarde: `false`
- `--quiet`: Schakelt de realtime weergave van de vertaalvoortgang uit, standaard `false`
- `--retry`: aantal automatische herhaalrondes voor hervertaling bij gedeeltelijke mislukking van bestanden, standaard `1`

### `build`

Voer de compilatie van het productietaalpakket, de `$i18n`-abstracte syntaxisboomvervanging en de Rsbuild dual-platform build uit.

- `--entry`: pad naar het invoerbestand; bij weglating wordt automatisch `demo/_.js` of `_.js` onder de eerste component gezocht
- `--dir`: array van mappen om termen te scannen, standaard `['ui']`
- `--from`: brontaalcode, standaard `zh`
- `--target`: buildtarget, ondersteunt `web`, `lynx` of `all`, standaard `web`
- `--suffix`: achtervoegsel voor het productietaalpakket, standaard `.js`
- `--out`: uitvoerrootmap, standaard `dist`
- `--s3`: uploadt taalpakketten naar objectopslag en injecteert de online URL in de entryconfiguratie, standaard `false`
- `--tran`: Voert `tran` automatisch uit vóór het bouwen, standaard `false`
- `--desktop`: synchroniseer de build van Lynx-artefacten en kopieer `main.lynx.bundle` naar `desktop/lynxtron`, standaard `false`

## Configuratiebestand

### Configuratie voor vertaaltaken `i18n.nt`

Wanneer `webc tran` wordt uitgevoerd zonder `--dir` op te geven, wordt in de werkmap gezocht naar `i18n.nt`:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: het pad naar de te scannen `i18n`-map of een wildcard-patroon
- `from`: de taalcode van de brontaal
- `to`: lijst met doeltaalcodes; als deze wordt weggelaten, wordt er naar alle ondersteunde talen vertaald

Modelinterfaceconfiguratie `api.nt`, terminologielijst `i18n.term.nt` en het vertalingscachemechanisme worden centraal beheerd door [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Omgevingsvariabelen voor het uploaden naar objectopslag

Wanneer `--s3` is ingeschakeld, worden taalpakketten geüpload op basis van de inhoudshash via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Met `--suffix` bepaal je of er objecten met extensie of zonder extensie worden aangemaakt.
