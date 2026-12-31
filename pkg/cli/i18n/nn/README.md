# @webc.site/cli

Kommandolinjeverktøyet `webc`, som handterer skjelettgenerering av komponentar, varmelasting for feilsøking, tostegsbygging av uavhengige vevskomponentar, komponentsynkronisering basert på Git og relative symbolslengjer, fleirspråkleg omsetjingskompilering og statisk demonstrasjonsvevlebygging.

Byggskriptet nyttar sitjeinterfacet gjennom `@webc.site/site`. Prosjektkonfigurasjonen for kontrollar blir importert frå `@webc.site/cli/knip.js`.

## Installasjon

Installer globalt kommandolinjeverktøy (krev at [Bun](https://bun.sh/) er installert først):

```sh
bun i -g @webc.site/cli
```

## Bruk

Lager og forhandsviser éin komponent eller heile vistingsstaden:

```sh
# Generer komponent, stil, omsetjingar og demomall under ui/Alert
webc new Alert

# Startar utviklingstener for heile vistingsstaden
webc dev

# Start feilsøkingstenaren for éin komponent
webc dev Copy
```

Tostegsbygging av uavhengige komponentar, eller synkronisering av komponentar med symbolslengjer frå `webc`-kodelageret i foreldrekatalogen.

```sh
# Første steg: Kompilere ui/ til nedlastbare komponentar (dist/dl) som er lesbare, nyttar relative stiar og tek vare på naudsynte eksterne avhengnader
webc dl

# Steg to: Genererer frå dist/dl komprimert og online URL-import-variant for CDN/npm-utsende (dist/pub)
webc pub

# Klon eller oppdater `../webc` i foreldrekatalogen, skanne prosjektreferansar og lag symbolslengjer for komponentar og transitive avhengingar til `ext/webc`
webc add

# Lag symbolslengjer for spesifiserte komponentar eksplisitt, eller hopp over `git pull` og gjenbruk det lokale kodelageret
webc add Copy --no-pull
```

Omset og bygg visingsnettstaden eller språkpakken:

```sh
# Validerer .nt-syntaks og utfører inkrementell omsetjing via @i18n.site/sdk
webc tran

# Kompiler berre språkpakka til dist/i18n
webc i18n

# Bygg og førehandsvis den statiske nettsida
webc site --preview
```

## Kommandolinje-argument

### Opprette nettsida

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Knytt det lokale verktøysettet med `--local /path/to/webc`. Komponentane blir knytte som mjuklenkjer frå same kjeldekode. Når du arbeider utan nett, køyr `bun run add --no-pull`. Dersom du treng ei komponentliste og detaljsider, legg `ui` til i `--pages`. Nye komponentar er som utkast som standard og kan først testast med `webc dev Alert`.

### `new <name>`

Førstebokstaven bestemmer scaffoldingstypen. Allereie eksisterande mappar ver ikkje overskrive.

- `webc new motionCurve` bruker liten kamelnotering og genererer eit rein-skript-inngangspunkt `_.js` og ein midlertidig upublisert `i18n/<from>/README.md`.
- `webc new Alert` bruker stor kamelnotering og genererer eit komponent-inngangspunkt, stilark, dokumentasjon, komponenttermer og ein eigen demonstrasjon.

- `<name>`: Påkravd posisjonsargument, komponentnamn
- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--from`：Kjelde-språk, tek som standard verdien frå `from` på nettstaden, og `zh` dersom han ikkje er konfigurert
- `--cat`: Skriv kategorinamnet til `site/compGroup.js`. Som standard blir verktøy med liten kamelkasjering førte inn under `cat_js`, medan komponentar med stor kamelkasjering blir førte inn under `cat_ui`. `.api`-adapterar følgjer komponenten med same namn.

### `check`

`webc check` og innsendingskroken deler stilseiningar, kodestandard, komponentavhengnader, symbolske lenkjer og Knip-kontroll. Komponentvisingssida sjekkar om offentlege komponentar og demonstrasjonane deira er avhengige av utkast. Både ved oppretting og kontroll av komponentar blir `GROUP_LI`-arrayen i `site/compGroup.js` lesen; namn i kommentarar tel ikkje som registrerte.

- `import-cycle` listar opp lukka syklusar danna av statiske importar og re-eksportar. Dynamiske importar, `require`-kall og ressursar som blir lesne etter originaltekst eller adresse, er ikkje med i vurderinga.
- `import-layer` peikar på referansar på tvers av lag. Komponentar kan ikkje referere til nettstaden, backenden eller byggjeverktøy; nettstaden kan ikkje referere direkte til backenden, og verktøypakkar kan ikkje referere til nettstadsprosjektet eller backenden. Dynamiske importar følgjer òg desse grensene.

Prosjektrotmappens `knip.config.js` importerer den delte konfigurasjonen frå `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` registrerer dei faktiske byggjeinngangane og dei visningane som er aktiverte via ruting. Knip identifiserer testar gjennom `bun test` i `package.json`. Først når komponentvising er aktivert, blir komponentane og demonstrasjonsinngangane oppførte som uavhengige modular. Hjelparfunksjonar må framleis ha faktiske kallarar.

### `dev [comp]`

Starte ein isolert feilsøkingstenar for éin komponent eller ein utviklingstenar for komponentvisingssida. Dersom `--from` ikkje blir oppgjeven, blir keldespråket til nettsida brukt. Eit frittståande komponentbibliotek nyttar som standard `zh`.

- `[comp]`: Valfritt komponentnamn, ved utelating startar heil vistingsstad-tenar
- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--site-dir`: Vistingsstad kjeldmappe, standard `site`
- `--conf, -c`: Søknadsveg til nettstadsinnstillingsfila, les i standardtilfelle `<site-dir>/site.nt`
- `--from`：Kjelde-språk, tek som standard verdien frå `from` på nettstaden, og `zh` dersom han ikkje er konfigurert
- `--port`: Web-feilsøkingport, standard `3000`
- `--host`: Lyttande vertadresse, standard `127.0.0.1`

### `dl`

Publiseringsstatusen blir avgjord ut frå `i18n/<from>/README.md` i keldespråket. Komponentar med `publish: false` blir ikkje lagde i nedlastingspakka. Dersom offentlege komponentar er direkte eller indirekte avhengige av utkast, gir kommandoen feil før utdatamappa blir rydda og viser avhengnadskjeda.

Kompilere publiseringsklare komponentar til lesbare, sjølvstendige ESM-mappar som tek vare på naudsynte eksterne avhengnader (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, den delte køyretida `_/` og `manifest.json`).

- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--from`：Kjelde-språk, tek som standard verdien frå `from` på nettstaden, og `zh` dersom han ikkje er konfigurert
- `--out`: Utskriftsmappe, standard `dist/dl`
- `--tran`: Køyrer `tran` inkrementell omsetjing før bygging, standard `false`

### `pub`

Les nedlastingspakka ut frå filnamna og samanfatta i `dl/manifest.json`, og ignorer filer som ikkje står i lista. Dersom ein fil manglar, stien er ugyldig eller samanfatta ikkje stemmer, blir prosessen avbroten. Lag ein tolags publiseringspakke med ei rotmappe som inneheld komprimerte `<Comp>.js`-filer (med inline-CSS, dupliseringa fjerna, `svg/<hash>.js` oppdelt og `i18n/<Comp>/<lang>.js` i kvar komponentmappe) og undermappa `dl/`.

- `--dl`: Fyrste byggetrinn resultatsmappe, standard `dist/dl`
- `--out`: Publiseringsspakke utskriftsmappe, standard `dist/pub`
- `--name`: Generert `package.json` pakkenamn, standard `@webc.site/ui`
- `--ver`: Angir pakkeversjonsnummer, ved utelating lesar det frå gjeldande arbeidskatalog `package.json` eller fell tilbake til `0.1.0`

### `add [comp..]`

I foreldremappa til vertsprosjektet klonast eller hentast `webc`-arkivet automatisk framover (standard `../webc`). Prosjektet skannar kjeldekode, stilinnstillingar og aktiverte innebygde visningar, og lagar symboliske lenkjer med relative stiar til dei komponentane som trengst, saman med transitive avhengnader, i `ext`-mappa i `site.nt`. Rydding av symboliske lenkjer bruker den same gruppa inngangar. Dersom det finst uinnleverte endringar i arbeidsområdet, blir hentinga hoppa over. Dersom hentinga mislykkast, blir det rapportert ein feil; ein kan bruke `--no-pull` for å uttrykkeleg velje den lokale kopien.

- `[comp..]`: valfri posisjonsparameter; om utelaten vert prosjektreferansar skanna automatisk, om spesifisert vert symbolslengjer etablerte for dei oppgitte komponentane og deira transitive avhengingar
- `--ext, --out`：Målmappe, overskriv `ext`-verdien til nettstaden, og `ext/webc` dersom han ikkje er konfigurert
- `--from`: spesifiser direkte ein lokal `ui`-katalog, hopp over `git clone` og `git pull`
- `--repo`: Git-kodelageradresse brukt ved kloning av `webc`, standard `https://atomgit.com/anydb/webc.git`
- `--site-dir`: katalog for stasjonskonfigurasjon og inngangspunkt for skanning av aktivera innebygde visingar, standard `site`
- `--pull` / `--no-pull`: om `git pull` skal utførest når `webc`-kodelageret allereie finst i foreldrekatalogen, standard `true`
- `--list`: list opp komponentar med symbolslengjer og status
- `--check`: kontrollér om det finst hengande, feilaktige eller konfliktarande symbolslengjer, avslutt med ikkje-null statuskode ved avvik
- `--prune`: rydd symbolslengjer som ikkje lenger blir refererte frå prosjektkjeldekode eller transitive avhengingar

Komponentar som nyttar fleirspråklegheit har relative importavhengingar til `$i18n/_.js`. `webc dl` kompilarer komponentinnsparet, hjelpande JS-modular refererte frå innsparet og `$i18n`-makrot i `default.js`. `webc add` koplar automatisk denne modulen og deira transitive avhengingar; ved separat kopling nyttar ein `webc add '$i18n'`, og ved utgjeving til CDN svarer dette til `$i18n.js`.

### `site [mode]`

Bruk `webc site app`, `webc site page` eller `webc site s3` for å velje byggemodus. Vek du utelèt, blir `page` bygd. I arkivet kan du bruke `bun site` i staden for `webc site`.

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

- `app` eignar seg for mobil WebView. Inngangen brukar ruting i forma `#/zh/doc/dev`. Sidedata, demonstrasjonar, oppslag og kodeavhengnader blir pakka i éin JS-fil. Stilen blir innebygd i pakken, og systemfontar blir brukte. Forretningsgrensesnittet blir framleis levert av applikasjonen.
- `page` distribuerer heile
- `s3` er berre bygd i minnet. Ressursdomenet leverer hash-ressursar og innhaldet i `<hash>.md`, medan hovudstaden leverer vevsider, indeks og stadesider. Ressursdomenet må tillate tvers-over-domene-haling frå hovudstaden. Førstesida bruker `index.html`, medan dei andre sidene brukar objekt-nøkklar direkte, til dømes `zh` og `zh/doc/dev`. Gamle lenkjer `/zh/` blir omdirigerade med 301 til `/zh`, og spørjeparar blir bevarte.

Dei to online-modusene publiserer begge [llms.txt](https://llmstxt.org/) og `sitemap.xml` i rotkatalogen for nettstaden. Modellen vel språk frå `/llms.txt` og finn deretter det tilhøyrande Markdown-innhalda i `/zh/llms.txt`. Søkjetenesta treng berre sende inn `/sitemap.xml`, som lister gzip-delane for kvart språk. Innhaltsadressa for `page` har forma `/zh/doc/dev.md`, medan innhaltsadressa for `s3` består av `s3.prefix` og filnamnet. Sjå til at innhaldet er offentleg lesbart.

Skriv publiseringsinnstillinga i `site/site.nt`, der `url` blir brukt til å generere standardadresser og absolutte lenkjer i indeksen.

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

- `out` angir rotkatalogen for utdata for `page` og `app`. `from` angir kjelspråket som vert brukt ved skanning av sider og oversetting.
- `lang.default` er språket som blir brukt når gjestespråket ikkje treffer. Standardverdi er `en`, og det må vere eit av språka staden støttar. `lang.order` angir prioritetsrekkefølgja i språkmenyen.
- Når omsetjinga av ei publisert side manglar, er tom eller er merkt som utkast, viser bygginga alle manglande element på éin gong, medan den førre publiseringskatalogen blir halden att.
- `page.prefix` angir ressursstien, som standard `/a/`. Endrar du den til `/static/`, blir ressursane òg skrivne til `page/static/`.
- Fyll inn ressursdomenet og stien for `s3.prefix`. Husk å erstatte eksempeldomeneet før publisering. Set du `s3.extensionless` til `false`, blir dei opphavlege filendingane til dei ulike filtypane bevarte.
- `page` kan konfigurerast med `cdn_out` for å speisfø ei eiga ressursutskriftskatalog. Utskriftskatalogen blir tolka relativt til arbeidskatalogen. Bruk ei dedikert katalog; etter suksessfull bygging blir innhaldet erstatta i sin heilheit.
- Ved å setje `tran: true` i toppnivået kan ein køyre inkrementell oversetting før lokal bygging. S3-modusen les berre eksisterande oversette tekstar.

`publish.js` og `site.nt` ligg i same katalog og blir lasta inn under bygging. Dømet nedanfor får Page til å pakke med avhengigheiter, slik at S3 kan laste inn ein spesifikk versjon av `lang` frå jsDelivr. Dersom Page òg bruker den same kartlegginga, legg du til `page: { importmap }` i eksporteringsobjektet.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Nøklane i `importmap` kan matche modular nøyaktig, eller bruke eit pakkeprefiks som sluttar med `/` for å matche understiar. Verdiane for prefiksmappingar må òg slutte med `/`. Vek mappinga er utelaten, blir lokale avhengnader pakka med. App-pakkar alltid med avhengnader.
- Konfigurer `s3.publish(assets, pages)` i `publish.js`. Byggjaren samlar den fullstendige lista i minnet og ventar på at publiseringstilbaketakselen er fullført. Begge objekta brukar stiar som nøkklar og `[Buffer, MIME-type]` som verdiar. Utan ein konfiguert tilbaketaksal blir det berre bygd.
- S3 genererer og komprimerer HTML for kvart språk. Sidene lastar stilar, importkart og forretningskrift via den faste `/B.js`. Lenkjene for fleire språk skrivast inn i stadenkartet.
- Ved utgjeving set `Content-Type` etter objekttype. Last opp hasha ressursar først. Ved firstilkopling skriv først `B.js`, så vanlege sider og hovudsida. Ved seinare utgjevingar bytt ut `B.js` etter hovudsida. Set `Cache-Control: no-store` for `/B.js`, og la CDN og service workerar skippe buffert.
- `webc site s3 --preview` leverer sider og statiske ressursar direkte frå minnet og skipar publiseringstilbaketakselen. Unntatt rotstien, sendar adresser med stautmed i slutten 301-omvising til adressa utan stautmed, og fråspurningsparametrar blir bevarte.
- Ressursnamna kjem frå hashen til det endelege innhaldet. Byggaren handsamar først filane som blir refererte til, skriv deretter om referansane og reknar ut hashen til filane på høgare nivå. Dersom blokkar dannar ein ring, mislykkast bygginga, og referansekjeda blir lista opp.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` eller `-c` angir konfigurasjonsfila for nettsida. Som standard blir `site/site.nt` lese.
- `--preview` startar ein førehandsvisingsteneste etter bygginga. Adressen han lyttar på, blir avgjord av `preview.host` og `preview.port`.

### `i18n`

Formell byggjing filtrerer lokale og eksterne komponentar i samsvar med kjelde-språket; utkast blir òg utelatt når prosjektrotmappa blir skanna. Dersom ein uttrykkeleg oppgjev ei utkastmappe, blir det rapportert ein feil. Utviklingsordboka kan innehalde utkast, men kan ikkje lastast opp. Kommandoen viser kartlegginga mellom språket og filnamnet.

- `--dir`: Skanningsmappearray, standard `['ui']`
- `--from`：Kjelde-språk, tek som standard verdien frå `from` på nettstaden, og `zh` dersom han ikkje er konfigurert
- `--mode`：Kompileringsmodus, støttar `prod`, `comp` og `dev`, standard er `prod`
- `--suffix`: Produksjonspakke filnamnssuffiks, ved å setje tom streng kjem berre hash-namn utan, standard `.js`
- `--out`: lokal utskriftskatalog, standard `.cache/i18n` i utviklingsmodus, standard `dist/i18n` i andre modusar
- `--s3`: Last opp produksjonsspråppakkar til objekt-lagring og skriv inn returnert lenkje i `lang_map`, standard `false`
- `--tran`: Kallar `tran` omsetjing av termer før kompilering, standard `false`
- `--include-demo`: Inkluderer termer under `demo` mappe eller ikkje, standard `false`

### `tran`

Først validerer éin-ags `.nt` syntaks og interpolasjonsvariablar med [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), deretter kallar [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) omsetjing av termer og dokument.

- `--dir`: Mappearray for omsetjing, ved tom og `i18n.nt` finst, køyrer etter konfigfil reglar
- `-c, --conf`: Angir oppgåve konfigfil stiar
- `--from`: Kjeldespråkode, standard `zh`
- `-t, --to`: Angir målspråkode array, støttar komma-skilte eller gjentekne argument
- `--api-conf`: Modell grensesnitt konfigfil stiar (standard les `I18N_API_CONF` eller system konfigmappe `i18n.site/api.nt`)
- `-j, --jobs`: Global omsetjing konkuoranse øvre grense
- `--theirs`: Ved eksisterande Git konfliktmerknader, prioriterer innslags sida, standard `false`
- `--purge`: Tømmer målmappe omsetjingscache og avsluttar, krev ikkje omsetjingstjeneste, standard `false`
- `--check`: Køyrer `.nt` strukturoversyn før omsetjing, kan hoppe over med `--no-check`, standard `true`
- `--plain`: Tvingar fram at omsetningsframdrifta blir skriven ut linje for linje. Som standard blir framdriftslinja oppdatert automatisk i terminalen. Standardverdi: `false`
- `--quiet`: Slå av utskrift av oversettingsframdrift i sanntid, standardverdi `false`
- `--retry`：Talet på automatiske gjenforsøksrundar for gjenomsetjing når nokre filar mislykkast, standard `3`

## Konfigfil

### Omsetjingsoppgave konfig `i18n.nt`

Ved køyring av `webc tran` utan å angje `--dir`, leitar i arbeidskatalogen etter `i18n.nt`:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: `i18n` mappestiar eller jokkelmønster å skanne
- `from`: Kjeldespråkode
- `to`: Målspråkode liste, ved utelating omset til alle støtta språk

Modell grensesnitt konfig `api.nt`, termeliste `i18n.term.nt` og omsetjingscachemekanisme blir samordna av [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Objekt-lagring opplastingsmiljøvariablar

Når du køyrer `webc i18n --s3`, blir språkpakkar lasta opp etter innhalds-hash med [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Bruk `--suffix` til å avgjere om dei skal skrivast som objekt med filending eller utan filending.
