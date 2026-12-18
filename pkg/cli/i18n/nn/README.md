# @webc.site/cli

`webc`-kommandolinjeverktøyet, som handterer generering av komponentstillas, feilsøking med varm oppdatering, bygging av sjølvstendige Web-komponentar i to steg, installasjon og nedlasting av komponentar utan npm, kompilering av fleirspråklege omsetjingar og bygging av statiske visingsnettstader.

Kvar underkommando blir samstundes eksportert som modul etter stiar, og kan kallast programmatically i Node- eller Bun-skript.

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

Kjør `webc add api` for å installere standardkonfigurasjonane for nettsideforespurnader, verifiseringskodar og innloggingsvinskar. Kvar modul som deltek i initialiseringa beheld sin eigen `default.js`, og lokale endringar blir bevarte ved gjeninstallering. `--force` overskriv lokale endringar. Sjå [Initialisering av heile nettsida](https://webc.site/zh/ui/api) for meir.

Bygg ein frittståande komponent i to steg og last han ned til målmappe.

```sh
# Steg éin: Kompilerer ui/ til lesbar, relative stiar, null-npm-uavhengig nedlastingskomponent (dist/dl)
webc dl

# Steg to: Genererer frå dist/dl komprimert og online URL-import-variant for CDN/npm-utsende (dist/pub)
webc pub

# Lastar ned Copy og avhengige komponentar frå standard npm CDN til src/ui (endrar ikkje package.json)
webc add Copy

# Lastar berre ned angitte språk etter behov, med eigan kjelde eller utskriftsmappe
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Omset og bygg visingsnettstaden eller språkpakken:

```sh
# Validerer .nt-syntaks og utfører inkrementell omsetjing via @i18n.site/sdk
webc tran

# Kompiler berre språkpakka til dist/i18n
webc i18n

# Bygg ein sjølvstendig visingsnettstad (eksporter samstundes nettbaserte komponentpakkar i /c/ og språkpakkar for lat lasting per komponent), kan starte lokal førehandsvising
webc site --preview
```

## Kommandolinje-argument

### `new <name>`

Generer ein komponentstillas basert utelukkande på funksjonelle komponentar i den oppgjevne komponentmappa, og opprett samstundes `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` og `demo/i18n/<from>/_.nt`.

- `<name>`: Påkravd posisjonsargument, komponentnamn
- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--from`: Kjeldespråkode, standard `zh`

### `dev [comp]`

Start ein isolert feilsøkingstenar for éin komponent eller ein utviklingstenar for visingsnettstaden.

- `[comp]`: Valfritt komponentnamn, ved utelating startar heil vistingsstad-tenar
- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--site-dir`: Vistingsstad kjeldmappe, standard `site`
- `--conf, -c`: Søknadsveg til nettstadsinnstillingsfila, les i standardtilfelle `<site-dir>/site.nt`
- `--from`: Kjeldespråkode, standard `zh`
- `--ext`: Overskriv utvidinga for nettstadrutene
- `--port`: Web-feilsøkingport, standard `3000`
- `--host`: Lyttande vertadresse, standard `127.0.0.1`

### `dl`

Fyrste byggetrinn: Kompilerer komponentmappen til lesbar, null-npm-uavhengig ESM-mappe (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, delt køyringstid `_/` og `manifest.json`).

- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--from`: Kjeldespråkode, standard `zh`
- `--out`: Utskriftsmappe, standard `dist/dl`
- `--tran`: Køyrer `tran` inkrementell omsetjing før bygging, standard `false`

### `pub`

Andre byggetrinn: Les berre frå `dl` utskriftsmappe, genererer to-lags publiseringsspakke med komprimert `<Comp>.js` (inlinja CSS, dedikert deling av `svg/<hash>.js`, éin komponentmappe `i18n/<Comp>/<lang>.js`) og `dl/` undermappe i rotmappen.

- `--dl`: Fyrste byggetrinn resultatsmappe, standard `dist/dl`
- `--out`: Publiseringsspakke utskriftsmappe, standard `dist/pub`
- `--name`: Generert `package.json` pakkenamn, standard `@webc.site/ui`
- `--ver`: Angir pakkeversjonsnummer, ved utelating lesar det frå gjeldande arbeidskatalog `package.json` eller fell tilbake til `0.1.0`

### `add <comp..>`

Lastar ned null-npm komponentar og transitive avhengigheiter frå fyrste steg `dl` produkt til målmappe, endrar ikkje verten sin `package.json`, og vedlikeheld `cache.csv` i utskriftsmappen for å verne om lokale handritta filer (hopper over standardt ved oppdaga lokale endringar, overskriv ikkje).

- `<comp..>`: Påkravd posisjonsargument, støttar komponentnamn (`Copy`), pakke-avgrensa namn (`@scope/pkg@ver/Comp`) eller online URL
- `--from, --src`: Komponentkjelde, støttar npm-pakkenamn, lokale mapper eller eksterne HTTP-adressar, standard `@webc.site/ui`
- `-o, --out`: Målmappe for skriving, standard `src/ui`
- `--lang`: Angir liste over språkkodar å laste ned (reservet kjeldespråk blir alltid halde; ved utelating lastar ned alle tilgjengelege språk)
- `--force`: Tvinga overskriving ved eksisterande lokale handritta filer, standard `false`

Komponentar som støttar fleirspråk, nyttar relativ import av avhengnaden `$i18n/_.js`. `webc dl` kompilerer komponentinngangen, hjelpe-JS-modulane som inngangen viser til, og `$i18n`-makroane i `default.js`. `webc add` installerer denne modulen automatisk. Ved separat installasjon nyttar du `webc add '$i18n'`; når han er publisert til ein CDN, svarar han til `$i18n.js`.

### `site [mode]`

Bruk `webc site app`, `webc site page` eller `webc site s3` for å velje byggemodus. Vek du utelèt, blir `page` bygd. I arkivet kan du bruke `bun site` i staden for `webc site`.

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

- `app` eignar seg for mobil WebView. Inngangen brukar ruting i forma `#/zh/doc/dev`. Sidedata, demonstrasjonar, oppslag og kodeavhengnader blir pakka i éin JS-fil. Stilen blir innebygd i pakken, og systemfontar blir brukte. Forretningsgrensesnittet blir framleis levert av applikasjonen.
- `page` distribuerer heile `page/`-mappa til rotkatalogen på nettsida. Kvar rute genererer som standard ein `index.html` i den tilhøyrande mappas underkatalog. Ved å opne `/zh/doc/dev` kan du lese den førehandsrendera dokumentasjonen. Interne henvendingar lastar JSON etter behov. 404-sida, RSS, nettstadkart, ikon og komponentpakken i `/c/` blir bevarte.
- `s3` lastar først opp objekta i `assets/` til ein eigen ressursdomene med Content-Type oppgjeven i `mime.json`, og distribuerer deretter `www/`. Ressursdomenet må tillate krossdomenelesing frå hovuddomenet, og Cookie-området til hovuddomenet må ikkje omfatte ressursdomenet. HTML- og SEO-filene blir verande på hovuddomenet.

Skriv publiseringsinnstillingane til `site/site.nt`. Når du byter modus, sender du berre modusnamnet.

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

- `out` er den felles rotkatalogen for utdata i alle tre modusar. `ui_dir` angir katalogen for komponentbiblioteket, og `from` angir kjeldespråket.
- `page.prefix` angir ressursstien, som standard `/a/`. Endrar du den til `/static/`, blir ressursane òg skrivne til `page/static/`.
- Fyll inn ressursdomenet og stien for `s3.prefix`. Husk å erstatte eksempeldomeneet før publisering. Set du `s3.extensionless` til `false`, blir dei opphavlege filendingane til dei ulike filtypane bevarte.
- I begge nettmodusar kan du setje `ext: .html` for å bevare filendinga på sidene, og setje `cdn_out` for å angi ein separat katalog for ressursutdata. Utdatakatalogen blir tolka relativt til arbeidskatalogen og blir rydda under bygginga. Bruk ein eigen katalog.
- Set du `tran: true` på toppnivå, blir inkrementell omsetjing køyrd før bygginga. Aktivert ikkje som standard.

`publish` peikar på ein JS-konfigurasjonsfil i same katalog som `site.nt`, og blir lasta under bygginga. Dømet nedanfor får Page til å pakke med avhengnader, og får S3 til å laste ein spesifikk versjon av `icode` frå jsDelivr. Vek Page òg brukar den same kartlegginga, legg du til `page: { importmap }` i det eksporterte objektet.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Nøklane i `importmap` kan matche modular nøyaktig, eller bruke eit pakkeprefiks som sluttar med `/` for å matche understiar. Verdiane for prefiksmappingar må òg slutte med `/`. Vek mappinga er utelaten, blir lokale avhengnader pakka med. App-pakkar alltid med avhengnader.
- Som standard blir filane berre lagde på disk. Vil du laste dei opp under bygginga, legg du til `async upload(key, buf, mime)` i `s3`-delen av JS-konfigurasjonen. Skriv `buf` uendra til objektet som svarar til `prefix + key`, og sett Content-Type til `mime`. Byggaren ventar til opplastinga er fullført. Dersom opplastinga mislykkast, skal det kastast ein unntaking. Tilbakeverdien blir ikkje brukt i namngjevinga.
- Ressursnamna kjem frå hashen til det endelege innhaldet. Byggaren handsamar først filane som blir refererte til, skriv deretter om referansane og reknar ut hashen til filane på høgare nivå. Dersom blokkar dannar ein ring, mislykkast bygginga, og referansekjeda blir lista opp.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` eller `-c` angir konfigurasjonsfila for nettsida. Som standard blir `site/site.nt` lese.
- `--preview` startar ein førehandsvisingsteneste etter bygginga. Adressen han lyttar på, blir avgjord av `preview.host` og `preview.port`.

### `i18n`

Skannar alle komponenttermer i mappen, kompilar og genererer utviklingstilstand etter komponentmodul eller produksjonstilstand innhalds-hash summert språppakkar.

- `--dir`: Skanningsmappearray, standard `['ui']`
- `--from`: Reserver kjeldespråkode, standard `zh`
- `--mode`: Kompileringsmodus, støttar `prod` og `dev`, standard `prod`
- `--suffix`: Produksjonspakke filnamnssuffiks, ved å setje tom streng kjem berre hash-namn utan, standard `.js`
- `--out`: Lokal utskriftsmappe, standard `dist/i18n`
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

## Programmeringsgrensesnitt

Modulane for kvar underkommando ligg i `@webc.site/cli/cmd/`. Dei eksporterer som standard ein funksjon som tek imot eit valobjekt eller parametrar i fast posisjon. Parameternamna er den slangeforma versjonen av dei tilsvarande kommandolinjevala.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` opprettar ein komponentkatalog og returnerer den absolutte banen til han.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` har som standard at `comp` er tom, `port` er `3000` og `host` er `127.0.0.1`. Han returnerer `{ web, url }`, og i heilside-modus omfattar resultatet òg ein normalisert `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` skriv som standard ut til `dist/dl` og returnerer `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` les som standard frå `dist/dl` og skriv ut til `dist/pub`. Pakkenamnet er `@webc.site/ui`, og han returnerer `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })` nyttar som standard `@webc.site/ui` som kjelde og `src/ui` som utdata. `fetchFn` kan erstatte nettforespurnadane, medan `cdn_li` spesifiserer ei liste over CDN-vertar. Han returnerer `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` skannar som standard `['ui']`, nyttar modusen `prod` og skriv ut til `dist/i18n`. Han returnerer `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Dersom `clear` er sant, returnerer han `{ cleared }`; elles returnerer han omsetjingresultata frå SDK-en. `on_progress(ev)` tek imot framdriftshendingar med felta `kind`, `done`, `total`, `hit`, `fail`, `out` og `msg`. Modulen eksporterer òg `progressRender(plain, out)`, som returnerer ein tilbakekall for framdriftsvising.
- `cmd/site.js`: `site(cwd)` returnerer ein sidebyggjeoppgåve med konfigurerte tilbakekall for omsetjing og komponentpublisering. Du kan fortsetje å leggje til innstillingar i kjeda og deretter kalle `build()`.

Standardverdane for vala er samla i `@webc.site/cli/const.js` og omfattar `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` og `DEFAULT_RETRY`.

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
