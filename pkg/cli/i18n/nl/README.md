# @webc.site/cli

De `webc`-commandoregelaar voor het genereren van component-scaffolding, hot-reload-debugging, tweestaps-bouw van onafhankelijke Webcomponenten, component-synchronisatie via Git en relatieve pad-symlinks, meertalige vertalingscompilatie en de bouw van statische demonstratietbsites.

Het buildscript gebruikt de site-interface via `@webc.site/site`. De projectconfiguratie voor checks wordt geïmporteerd vanuit `@webc.site/cli/knip.js`.

## Installatie

Installeer de globale regeltool (eerst [Bun](https://bun.sh/) installeren):

```sh
bun i -g @webc.site/cli
```

## Gebruik

Maak en bekijk een enkele component of een volledige demonstratiewebsite:

```sh
# Genereer onder ui/Alert een component, stijlen, vertaaltermen en een demonstratiesjabloon
webc new Alert

# Start de ontwikkelingsserver voor de volledige bibliotheekdemonstratiewebsite
webc dev

# Start de debugserver voor één component
webc dev Copy
```

Twestaps-bouw van onafhankelijke componenten of synchronisatie van symlink-componenten uit de `webc`-repository in de bovenliggende map.

```sh
# Stap 1: compileer ui/ tot downloadbare componenten die leesbaar zijn, relatieve paden gebruiken en de benodigde externe afhankelijkheden behouden (dist/dl)
webc dl

# Stap 2: genereer vanuit dist/dl gecomprimeerde bestanden en online URL-importeerbare output voor publicatie op CDN/npm (dist/pub)
webc pub

# In de bovenliggende map ../webc klonen of bijwerken, projectreferenties scannen en componenten en hun transitieve afhankelijkheden via symlinks naar ext/webc koppelen
webc add

# Specifieke componenten expliciet via symlink koppelen of git pull overslaan om de lokale repository hergebruiken
webc add Copy --no-pull
```

Vertaal en bouw de demonstratiewebsite of het taalpakket:

```sh
# Controleer de .nt-syntaxis en voer een incrementele vertaling uit via @i18n.site/sdk
webc tran

# Compileer alleen het taalpakket naar dist/i18n
webc i18n

# Bouw en bekijk de statische site
webc site --preview
```

## Command-line arguments

### Site aanmaken

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Koppel de lokale toolset met `--local /path/to/webc`. Componenten worden via softlinks ingevoegd vanuit dezelfde broncode. Voer bij offline gebruik `bun run add --no-pull` uit. Voeg `ui` toe aan `--pages` als u een componentenlijst en detailpagina's nodig heeft. Nieuwe componenten zijn standaard concepten en kunnen eerst worden getest met `webc dev Alert`.

### `new <name>`

De eerste letter bepaalt het scaffoldtype. Bestaande mappen worden niet overschreven.

- `webc new motionCurve` gebruikt camelCase-naming en genereert een puur script-entrypoint `_.js` en een uitgestelde `i18n/<from>/README.md`.
- `webc new Alert` gebruikt PascalCase-naming en genereert een component-entrypoint, stijlen, documentatie, een componentenlexiconterm en een standalone demo.

- `<name>`: verplichte positionele parameter, componentnaam
- `--ui-dir`: de rootmap van de componentenbibliotheek, standaard `ui`
- `--from`: bronstaal, standaard de `from` van de site, valt terug op `zh` als niet geconfigureerd
- `--cat`: schrijft de categorienaam naar `site/compGroup.js`. Standaard worden camelCase-hulpmiddelen ingedeeld onder `cat_js` en PascalCase-componenten onder `cat_ui`. `.api`-adapters volgen de component met dezelfde naam.

### `check`

`webc check` en de commit-hook delen dezelfde stijlunits, codeconventies, componentafhankelijkheden, symlinks en Knip-controles. De componentdemo-site controleert of openbare componenten en hun demo's afhankelijk zijn van concepten. Bij zowel het aanmaken als het controleren van componenten wordt de `GROUP_LI`-array in `site/compGroup.js` gelezen; namen in commentaar gelden niet als geregistreerd.

- `import-cycle` toont de cycli die ontstaan door statische imports en her-exports. Dynamische imports, `require`-aanroepen en resources die op basis van de oorspronkelijke tekst of het adres worden gelezen, tellen niet mee in de beoordeling.
- `import-layer` wijst op verwijzingen tussen lagen. Componenten mogen niet verwijzen naar de site, de backend of buildtools; de site mag niet rechtstreeks naar de backend verwijzen; toolpakketten mogen niet verwijzen naar het siteproject of de backend. Ook dynamische imports houden zich aan deze grenzen.

`knip.config.js` in de projectroot importeert de gedeelde configuratie uit `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` registreert de daadwerkelijk bestaande build-inpointen en de in de router geactiveerde views. Knip herkent tests via `bun test` in `package.json`. Componenten en demo-inpointen worden alleen als onafhankelijke modules opgenomen nadat de componentweergave is ingeschakeld. Hulcfuncties vereisen nog steeds een daadwerkelijke aanroeper.

### `dev [comp]`

Start een geïsoleerde debug- of ontwikkelserver voor een enkele component. Als `--from` niet wordt meegegeven, wordt de bron-taal van de site gebruikt; een onafhankelijke componentbibliotheek gebruikt standaard `zh`.

- Optionele componentnaam; als deze wordt weggelaten, wordt de weergavedienst voor de volledige site gestart
- --ui-dir: de rootmap van de componentenbibliotheek, standaard `ui`
- `--site-dir`: toont de broncode-map van de site, standaard `site`
- `--conf, -c`: pad naar het siteconfiguratiebestand; standaard wordt `<site-dir>/site.nt` gelezen
- `--from`: bronstaal, standaard de `from` van de site, valt terug op `zh` als niet geconfigureerd
- `--port`: Web-debugpoort, standaard `3000`
- --host: luistert naar het hostadres, standaard `127.0.0.1`

### `dl`

De publicatiestatus wordt bepaald aan de hand van `i18n/<from>/README.md` in de bron-taal. Componenten met `publish: false` komen niet in het downloadpakket. Als openbare componenten direct of indirect van concepten afhangen, geeft het commando een foutmelding vóór het opruimen van de outputmap en toont het de afhankelijkheidsketen.

Compileer publiceerbare componenten tot leesbare, onafhankelijke ESM-mappen die de benodigde externe afhankelijkheden behouden (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, de gedeelde runtime `_/` en `manifest.json`).

- `--ui-dir`: de rootmap van de componentenbibliotheek, standaard `ui`
- `--from`: bronstaal, standaard de `from` van de site, valt terug op `zh` als niet geconfigureerd
- `--out`: uitvoermap, standaard `dist/dl`
- --tran: Voer voorafgaand aan het bouwen de incrementele vertaling `tran` uit, standaard `false`

### `pub`

Lees het downloadpakket op basis van de bestandsnamen en samenvattingen in `dl/manifest.json` en negeer bestanden die niet in de manifest staan. Als bestanden ontbreken, de paden ongeldig zijn of de samenvattingen niet overeenkomen, wordt het proces afgebroken. Genereer een tweelaags publicatiepakket met een gecomprimeerde `<Comp>.js` in de rootmap (met geïntegreerde CSS, gededupliceerde en opgesplitste `svg/<hash>.js` en de i18n-map per component `i18n/<Comp>/<lang>.js`) en een `dl/`-submap.

- --dl：Eerste stap: maak de resultatenmap aan, standaard `dist/dl`
- --out：Outputmap voor het publicatiepakket, standaard `dist/pub`
- `--name`: De pakketnaam voor de gegenereerde `package.json`, standaard `@webc.site/ui`
- `--ver`：Specificeert het versienummer van het pakket. Als dit wordt weggelaten, wordt het versienummer uit `package.json` in de huidige werkmap gelezen, anders wordt `0.1.0` als standaardwaarde gebruikt.

### `add [comp..]`

In de bovenliggende map van het hostproject wordt het `webc`-repo automatisch geklond of via fast-forward bijgewerkt (standaard `../webc`). De projectbroncode, de geconfigureerde stijlen en de geactiveerde ingebouwde views worden gescand, waarna de benodigde componenten en hun transitieve afhankelijkheden via relatieve paden als symbolische koppelingen worden geplaatst in de `ext`-map van `site.nt`. Bij opruimen van de symbolische koppelingen wordt dezelfde set inpointen gebruikt. Als de werkmap onverwerkte wijzigingen bevat, wordt het ophalen overgeslagen. Bij een mislukte pull wordt een fout gemeld; gebruik `--no-pull` om expliciet de lokale kopie te kiezen.

- `[comp..]`: optionele positionele parameter; bij weglating worden projectreferenties automatisch gescand, bij opgaaf worden symlinks opgezet voor de opgegeven componenten en hun transitieve afhankelijkheden
- `--ext, --out`: doelmap, overschrijft de `ext` van de site, `ext/webc` als niet geconfigureerd
- `--from`: lokale `ui`-directory direct opgeven, `git clone` en `git pull` overslaan
- `--repo`: Git-repositoryadres dat wordt gebruikt bij het klonen van `webc`, standaard `https://atomgit.com/anydb/webc.git`
- `--site-dir`: siteconfiguratie en entry-directory voor het scannen van ingeschakelde ingebouwde views, standaard `site`
- `--pull` / `--no-pull`: of `git pull` wordt uitgevoerd wanneer de `webc`-repository al in de bovenliggende map aanwezig is, standaard `true`
- `--list`: componenten met symlinks en hun status tonen
- `--check`: controleren op losse, kapotte of conflicterende symlinks; bij afwijking afsluiten met een niet-nul-afsluitcode
- `--prune`: symlinks opruimen die niet langer worden aangehaald door projectbroncode of transitieve afhankelijkheden

Meertalige componenten hebben via een relatieve import een afhankelijkheid op `$i18n/_.js`. `webc dl` compileert de component-ingang, de bijbehorende JS-modules die door de ingang worden aangehaald en de `$i18n`-macro's in `default.js`. `webc add` koppelt deze module en haar transitieve afhankelijkheden automatisch; voor een losse koppeling gebruik je `webc add '$i18n'`, wat na publicatie op de CDN overeenkomt met `$i18n.js`.

### `site [mode]`

Kies een bouwmodus met `webc site app`, `webc site page` of `webc site s3`. Wordt de modus weggelaten, dan wordt `page` gebouwd. In de repository kunt u `bun site` gebruiken in plaats van `webc site`.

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

- `app` is geschikt voor mobiele WebView. Het entrypoint gebruikt routes in de vorm `#/zh/doc/dev`. Paginagegevens, demonstraties, termen en codeafhankelijkheden worden allemaal in één JS-bestand verpakt. Stijlen worden in het pakket ingebed en er worden systeemslettertypen gebruikt. Zakelijke interfaces worden nog steeds door de applicatie geleverd.
- `page` implementeert de volledige `page/`-map in de root van de site. De server moet `/zh/doc/dev` mappen naar `/zh/doc/dev.html`. Interne site-navigatie laadt JSON naar behoefte. 404, RSS, de sitemap en iconen blijven behouden. De `/c/`-componentenmap wordt alleen gegenereerd als componentdemonstraties zijn ingeschakeld en er publiceerbare componenten zijn.
- `s3` wordt uitsluitend in het geheugen gebouwd. Het resource-domein levert gehashte resources en de inhoud van `<hash>.md`; de hoofdsite levert webpagina's, indexen en sitekaarten. Het resource-domein moet toestaan dat de hoofdsite cross-origin leesoperaties kan uitvoeren. De startpagina gebruikt `index.html`; overige pagina's gebruiken objecttoetsen zoals `zh` of `zh/doc/dev` rechtstreeks. Oude links naar `/zh/` worden met een 301-redirect doorverwezen naar `/zh`, waarbij queryparameters behouden blijven.

Beide online-modi publiceren [llms.txt](https://llmstxt.org/) en `sitemap.xml` in de rootdirectory van de site. Het model selecteert de taal vanuit `/llms.txt` en zoekt daarna de bijbehorende Markdown-inhoud op in `/zh/llms.txt`. Zoekmachines hoeven alleen `/sitemap.xml` in te dienen; daarin staan de gzip-fragmenten per taal vermeld. Het inhoudsadres van `page` heeft de vorm `/zh/doc/dev.md`; het inhoudsadres van `s3` bestaat uit `s3.prefix` en de bestandsnaam. Zorg ervoor dat de inhoud publiek leesbaar is.

Schrijf de publicatie-instellingen in `site/site.nt`, waarbij `url` wordt gebruikt om canonieke adressen en absolute links in de index te genereren.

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

- `out` bepaalt de output-rootdirectory voor `page` en `app`. `from` bepaalt de brontaal die wordt gebruikt bij het scannen van pagina's en het vertalen.
- `lang.default` is de taal die wordt gebruikt wanneer de taal van de bezoeker niet overeenkomt, standaard `en`, moet een door de site ondersteunde taal zijn; `lang.order` bepaalt de voorkeurvolgorde in het talenmenu.
- Wanneer de vertalingen van gepubliceerde pagina's ontbreken, leeg zijn of als concept zijn gemarkeerd, geeft de build alle ontbrekende items in één keer weer en behoudt de vorige publicatiemap.
- `page.prefix` specificeert het resourcepad, standaard `/a/`. Wijst u dit naar `/static/`, dan worden resources ook naar `page/static/` geschreven.
- Vul `s3.prefix` in met het afzonderlijke resourcedomein en pad. Vervang het voorbeelddomein vóór publicatie. Stel `s3.extensionless` in op `false` om de oorspronkelijke extensies van de verschillende bestandstypen te behouden.
- `page` kan `cdn_out` instellen om een afzonderlijke outputmap voor resources op te geven. De outputmap wordt opgelost ten opzichte van de werkmap. Gebruik hiervoor een aparte map; na een succesvolle build wordt deze volledig vervangen.
- `tran: true` op het topniveau instellen voert een incrementele vertaling uit vóór de lokale build. In S3-modus worden alleen bestaande vertalingen gelezen.

`publish.js` en `site.nt` staan in dezelfde map en worden tijdens de build geladen. In het onderstaande voorbeeld laat u Page de afhankelijkheden bundelen en laat u S3 een opgegeven versie van `lang` vanaf jsDelivr laden. Als Page dezelfde mapping gebruikt, voegt u `page: { importmap }` toe aan het exportobject.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- De sleutels in `importmap` kunnen exact aan een module matchen of, met een pakketprefix dat op `/` eindigt, aan subpaden. De waarde van een prefixmapping moet eveneens op `/` eindigen. Wordt de mapping weggelaten, dan worden lokale afhankelijkheden verpakt. App verpakt altijd afhankelijkheden.
- Configureer `s3.publish(assets, pages)` in `publish.js`. De builder verzamelt de volledige manifest in het geheugen en wacht tot de publicatiecallback is voltooid. Beide objectgroepen gebruiken paden als sleutels en `[Buffer, MIME type]` als waarden. Als er geen callback is geconfigureerd, wordt alleen gebouwd.
- S3 genereert per taal gecomprimeerd HTML. Pagina's laden via de vaste `/B.js` stijlen, importmappings en businessscripts. Meertalige koppelingen worden in de sitemap opgenomen.
- Stel bij het publiceren de `Content-Type` in op basis van het objecttype. Upload eerst de gehashte resources. Bij de eerste integratie schrijf je eerst `B.js`, daarna de gewone pagina's en de homepage. Bij latere publicaties wissel je `B.js` in na de homepage. Stel voor `/B.js` `Cache-Control: no-store` in en laat CDN's en service workers de cache overslaan.
- `webc site s3 --preview` serveert pagina's en statische assets rechtstreeks vanuit het geheugen en slaat de publicatiecallback over. Behalve het wortelpad worden adressen met een eindslash met een 301 omgeleid naar het adres zonder eindslash, waarbij queryparameters behouden blijven.
- De resourcenaam is afgeleid van de hash van de uiteindelijke inhoud. De bouwer verwerkt eerst de gerefereerde bestanden, herschrijft daarna de referenties en berekent de hash van het bovenliggende bestand. Vormt het opsplitsen in chunks een cykel, dan faalt de bouw en wordt de referentieketen weergegeven.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` of `-c` specificeert het siteconfiguratiebestand. Standaard wordt `site/site.nt` gelezen.
- `--preview` start na de bouw een previewservice. Het luisteradres wordt bepaald door `preview.host` en `preview.port`.

### `i18n`

De productiebuild filtert lokale en externe componenten op basis van de bronstaalspecificatie; bij het scannen van de projectroot worden concepten eveneens uitgesloten. Het expliciet specificeren van een conceptmap resulteert in een fout. Ontwikkelingswoordenboeken mogen concepten bevatten maar kunnen niet worden geüpload. Het commando toont de toewijzing tussen talen en bestandsnamen.

- `--dir`: Array met te scannen mappen, standaard `['ui']`
- `--from`: bronstaal, standaard de `from` van de site, valt terug op `zh` als niet geconfigureerd
- `--mode`: compileermodus, ondersteunt `prod`, `comp` en `dev`, standaard `prod`
- `--suffix`: achternaam van de bestandsnaam van de productbundel; bij een lege tekenreeks wordt een blote hashnaam weergegeven, standaard `.js`
- `--out`: Lokale uitvoermap, in ontwikkelmodus standaard `.cache/i18n`, in andere modi `dist/i18n`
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
- `--retry`: aantal automatische herhaalrondes bij het mislukken van enkele bestanden, standaard `3`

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

Uitvoering van `webc i18n --s3` uploadt taalpakketten via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) op basis van de inhouds-hash. `--suffix` bepaalt of er objecten met extensie of zonder extensie worden geschreven.
