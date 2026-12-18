# Komponentutviklingsprosess

Fire-lags gjenbruksbar komponentarkitektur og lukka utviklingsløkke.

## 1. Laging og gjenbruk av felleskode

- Plattformprimitivlag [pkg/](../../pkg/): Huser kompilarar, runtime-primitivar og byggjeverktøy. Ingen visuelle tema eller forretningslogikk skrivast her.
- Rein JS-verktøylag (`ui/<name>/`, kamelnamn, til dømes [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): Huser JS-atferd og verktøylogikk som kan gjenbrukast på tvers av komponentar. Inneheld ikkje `_.styl` eller `demo/`, og kan nyttast som førsteklasses modular i `webc add` og importerast som einskildfilar via CDN. På demonstrasjonssida blir dei sorterte etter føremål i kategoriar som «rein skript» og «forespurnader og ruting».
- Grunnleggjande stilkomponentlag (klasse `style`, stor kamelnotasjon): til dømes [Lg](../../ui/Lg/) (designtokn og glassmateriale), [Bg](../../ui/Bg/) (sømlaus dukbakgrunn), [Btn](../../ui/Btn/) (einsarta knappsats), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` har ingen JS-eksportar, berre sideeffektsimportar av `_.styl`-fila si og grunnstilkomponentane
- Lag for interaksjons- og innhaldskomponentar (komponentar av typen `ui`, stor kamelnotasjon): Gjenbrukar grunnleggjande stilkomponentar og reine JS-verktøymodular, eksporterer monteringsgrensesnitt for reine funksjonar og returnerer avmonteringshandtak eller styringssamling (ved tuppel med fleire handtak skal `unmount` stå sist; ved fire eller fleire element blir det returnert eit objekt med namngjevne felt)
- Samansetjingslag for demonstrasjonssida [site/](../../site/): Beheld sidekonfigurasjonen [site.nt](../../site/site.nt), Pug-skjelettet og inngangsskriptet; generell interaksjon, primitive funksjonar og typografi blir flytta heilt ned til `ui/` eller `pkg/`
- Delte demonstrasjonsoppsett [ui/_demo/](../../ui/_demo/): Katalogar med prefikset `_` blir brukte av komponentane til å gjenbruke eksempeldatagenereringsfunksjonar og felles oppsettsstilar (til dømes `.DemoRow`, `.DemoCol`, `.DemoMsg`) i `demo/`. Kompileringa og distribusjonsprosessen ignorerer automatisk katalogar med understreka prefiks.

## 2. Skaffolding og katalogplan

- Før du opprettar noko nytt, bør du først sjå på komponentane som allereie finst i [ui/](../../ui/) og i [komponentindeksen](./README.md#innbygde-komponentar). Gje prioritet til å gjenbruke eller utvide grunnleggjande funksjonalitet som kan nyttast på nytt.
- Kjør kommando for å generere katalogskjelett; komponentnamn skal brukast i stor kamelCase (PascalCase):

```sh
bun new Alert
```

- Katalogstrukturregel:
  - `ui/<Comp>/_.js`: hovudinnhaldspunkt for komponenten
  - `ui/<Comp>/_.styl`: stilar for komponenten
  - `ui/<Comp>/demo/`: sjølvstendig inngang for førehandsvising og demooppføringar i `demo/i18n/zh/_.nt` (`dl`/`pub` og `add` vert automatisk ignorerte)
  - `ui/<Comp>/i18n/zh/_.nt`: kinesiske oppføringar for komponenten (berre tekst som sjølve komponenten brukar)
  - `ui/<Comp>/i18n/zh/README.md`：Kinesisk dokumentasjon for komponenten
  - `ui/<Comp>/svg/`: SVG-ikonnar til eige bruk i komponenten (opprettast ved behov)

## 3. Skrive komponentlogikk (`ui/<Comp>/_.js`)

- Før utvikling, les [JS-kodekonvensjon](../../skill/js.md) (reine funksjonar utan `class`, pillefunksjonar, samankombinerte `const`-erklæringar, listevariable sluttar på `_li`, engelske kommentarar).
- Nodar, spørringar og opprydding blir alle importerte som primitive operasjonar frå [dom](../../ui/dom/) (`../dom/_.js`):
  - Kontainerar og taggar: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operasjonar og spørringar: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Hendingar og avregistrering: `$on`, `$esc`, `$root`, `$un` (slår fleire avregistreringsfunksjonar saman og sikrar idempotent opprydding), `$unPush` (samlar berre valfrie avregistreringshandtak av funksjonstypen)
- Det er ikkje tillate å kalle `document.createElement` direkte; når du ryddar opp i eller erstattar underelement i dynamiske lister, bruk `$rm` eller `$clear`, og ikkje stol på `.textContent = ''`, slik at åtferda er konsistent i nettlesarar og hovudlause testmiljø.
- Komponentar får ikkje sende forretningsforespurnader direkte. Nødvendige API-ar blir overførte som posisjonsavhengige parametrar til `init(load, submit)`, og tilbakekalla for den same valfrie funksjonen blir overførte éin gong som posisjonsavhengige parametrar til `setXxx(a, b, c)`, slik at heile settet blir registrert og avregistrert. Demonstrasjonen nyttar lokale data, medan produksjonssida kallar `init(url)` frå [api](https://webc.site/zh/ui/api). HTTP, RPC, valideringskodar og innlogging har kvar sine endrarlege standardtilknytingar i `default.js`. Sjå [veiledninga for komponentutvikling](../../skill/webc.md) for eit fullstendig døme.
- Komponentar som tek imot eksterne listar eller taggar, må støtte ein lastar på forma `(lang) => ...` eller tilby ein in-sted-oppdateringshandterar som `init(title, item_li)`. Uavhengig tilstand blir oppdatert med `setActive`, slik at endringar blir synkroniserte utan oppfrisking når språket blir bytt, og slik at brukarinteraksjonane blir haldne ved lag (sjå [standardar for fleirspråk og dokumentasjon](./i18n.md) for detaljar).
- Tverrgåande komponentavhengigheit importerast direkte med relative stiar (til dømes `import '../Btn/_.js'` eller `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) og `webc add` løysar transitive avhengigheit automatisk.

## 4. Skrive stilar og ikon (`ui/<Comp>/_.styl`)

- Følg [norm for stil og saumlaus design](./styl.md), prioriter gjenbruk av variabeltokenet `Lg` og klassenamna `Btn`/`Badge`, og det er forbode med `@import` på tvers av komponentar.

## 5. Skrive uavhengig demo og dokumentasjon

- Demo-konvensjonar finst i [Demo- og feilsøkerettlei](./demo.md); ordliste- og README-konvensjonar finst i [Flerspråk- og dokumentasjonskonvensjon](./i18n.md).

## 6. Test og visuell godkjenning

1. Tilsett einings-test for den nye komponenten i [ui.components.test.js](../../test/ui.components.test.js); ved opprett, sletting eller tverrgåande avhengigheitssykling i `ui/`-katalogen, oppdater samstundes [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) og [cli.test.js](../../test/cli.test.js).
2. Kjør `bun test` for å verifisera komponentoppførsel, to-stegs bygg (`dl` -> `pub`), `add`-avhengigheitsinstallasjon og visingsvart-bygg.
3. Kjør `bun dev <Comp>` og `bun dev`, opna `http://127.0.0.1:3000` i nettlesaren og kontroller skrivebordet (`1280x800`) og mobil (`390x844`).

## 7. Gjennomgang og flerspråksomsetjing

- Gjennomgje mot [JS-kodekonvensjon](../../skill/js.md) og [Stil- og sømlaus designkonvensjon](./styl.md) for å identifisera dupliserd kode og klassenamn-konflikt.
- Når den kinesiske dokumentasjonen og ordlista er ferdigstilte, kjør `bun run tran` for å synkronisera og generera dei øvrig språksversjonane.
