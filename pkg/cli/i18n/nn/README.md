# @webc.site/cli

`webc` kommandolinjeverktøy, ansvarleg for generering av komponent-skjelett, feilsøking ved varmelasting, to-trinna uavhengig Web-komponentbygging, null-npm komponentlast ned og installering, fleirspråkleg omsetjing og kompilering samt Web- og Lynx-produksjonspakking.

Kvar underkommando blir samstundes eksportert som modul etter stiar, og kan kallast programmatically i Node- eller Bun-skript.

## Installasjon

Installer globalt kommandolinjeverktøy (krev at [Bun](https://bun.sh/) er installert først):

```sh
bun i -g @webc.site/cli
```

## Bruk

Lager og forhandsviser éin komponent eller heile vistingsstaden:

```sh
# Genererer komponent, stilar, termer og forhandsvisingsmal i ui/Alert
webc new Alert

# Startar utviklingstener for heile vistingsstaden
webc dev

# Startar ein komponent-feilsøkings tenar, saman med Lynx-bundle-tenar og skrivebordskontenar
webc dev Copy --lynx --desktop
```

To-trinn bygging av uavhengig null-npm-komponent, og laste ned til målmappe:

```sh
# Steg éin: Kompilerer ui/ til lesbar, relative stiar, null-npm-uavhengig nedlastingskomponent (dist/dl)
webc dl

# Steg to: Genererer frå dist/dl komprimert og online URL-import-variant for CDN/npm-utsende (dist/pub)
webc pub

# Lastar ned Copy og avhengige komponentar frå standard npm CDN til src/ui (endrar ikkje package.json)
webc add Copy

# Lastar berre ned angitte språk etter behov, med eigan kjelde eller utskriftsmappe
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Omset og bygg heile staden eller to-ende-app:

```sh
# Validerer .nt-syntaks og utfører inkrementell omsetjing via @i18n.site/sdk
webc tran

# Kompilerer berre to-ende språppakkar til dist/i18n
webc i18n --target all

# Kompilerer språppakkar og bygg Web- og Lynx-produksjonsprodukt
webc build --target all

# Bygg uavhengig vistingsstad (eksporterer /c/ online komponentpakke samstundes), kan samstundes starte lokal forhandsvisingstenar
webc site --preview
```

## Kommandolinje-argument

### `new <name>`

Genererer rein funksjonell komponent-skjelett i den angitte komponentmappen.

- `<name>`: Påkravd posisjonsargument, komponentnamn
- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--from`: Kjeldespråkode, standard `zh`

### `dev [comp]`

Startar ein komponent- eller heil vistingsstad-utviklingstenar.

- `[comp]`: Valfritt komponentnamn, ved utelating startar heil vistingsstad-tenar
- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--from`: Kjeldespråkode, standard `zh`
- `--port`: Web-feilsøkingsport, standard `3000` (Lynx-tenar brukar `port + 1`)
- `--host`: Lyttande vertadresse, standard `127.0.0.1`
- `--lynx`: Startar samstundes Lynx-kompileringsutviklingstenar og `/_webc_reload` auto-oppdateringskanal, standard `false`
- `--desktop`: Opp Lynx-feilsøking og startar `desktop/lynxtron` skrivebordsfeilsøkingsvert, standard `false`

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
- `--from`: Kjeld for komponent, støttar npm-pakkenamn, lokal mappe eller fjern HTTP-adresse, standard `@webc.site/ui`
- `-o, --out`: Målmappe for skriving, standard `src/ui`
- `--lang`: Angir liste over språkkodar å laste ned (reservet kjeldespråk blir alltid halde; ved utelating lastar ned alle tilgjengelege språk)
- `--force`: Tvinga overskriving ved eksisterande lokale handritta filer, standard `false`

### `site`

Bygg publiserte statisk komponent-vistingsstad, skriv ut komponentlist JSON og Markdown-dokument i kvart språk, og monterer uavhengig publiseringsspakke i `/c/` (inkluderer `/c/dl/`).

- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--site-dir`: Vistingsstad kjeldmappe, standard `site`
- `--from`: Kjeldespråkode, standard `zh`
- `--out`: Utskriftsmappe, standard `dist/site`
- `--suffix`: Innhalds-hash språppakke filnamnssuffiks, standard `.js`
- `--s3`: Last opp produksjonsspråppakkar via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) til objekt-lagring, standard `false`
- `--tran`: Køyrer `tran` inkrementell omsetjing før bygging, standard `false`
- `--preview`: Startar lokal HTTP-forhandsvisingstenar etter bygging (inkluderer SPA-fallback), standard `false`
- `--port`: Lokal forhandsvisingsport, standard `4173`
- `--host`: Lokal forhandsvising vertadresse, standard `127.0.0.1`

### `i18n`

Skannar alle komponenttermer i mappen, kompilar og genererer utviklingstilstand etter komponentmodul eller produksjonstilstand innhalds-hash summert språppakkar.

- `--dir`: Skanningsmappearray, standard `['ui']`
- `--from`: Reserver kjeldespråkode, standard `zh`
- `--target`: Kompileringsmål, støttar `web`, `lynx` eller `all`, standard `web`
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
- `--retry`: Talet på automatiske gjenforsøksrundar for supplerande omsetjing når enkelte filer mislykkast, standard `1`

### `build`

Utfører produksjonsspråppakke kompilering, `$i18n` abstrakt syntaksauktre bytte og Rsbuild to-ende bygging.

- `--entry`: Inngangsfil stiar, ved utelating finnest automatisk første komponent sin `demo/_.js` eller `_.js`
- `--dir`: Termerskannings mappearray, standard `['ui']`
- `--from`: Kjeldespråkode, standard `zh`
- `--target`: Bygging mål, støttar `web`, `lynx` eller `all`, standard `web`
- `--suffix`: Produksjonsspråppakkesuffiks, standard `.js`
- `--out`: Utskrifts rotmappe, standard `dist`
- `--s3`: Last opp språppakkar til objekt-lagring og injiser online URL i inngangs konfig, standard `false`
- `--tran`: Automatisk køyrer `tran` før bygging, standard `false`
- `--desktop`: Samstundes bygg Lynx produkt og kopierar `main.lynx.bundle` til `desktop/lynxtron`, standard `false`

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

Ved aktivert `--s3`, last opp språppakkar via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) etter innhalds-hash, brukar `--suffix` for å avgjere om objektet blir skriven med endling eller utan suffiks.
