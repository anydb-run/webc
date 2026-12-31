# Komponentutviklingsprosessen

Firelagsarkitektur for gjenbrukskomponentar og ein lukka utviklingsløype.

## 1. Lagdeling og gjenbruk av felles kode

- Plattformprimitivlaget [pkg/](../../../pkg/): Huser kompilatorar, køyringsstidsprimitivar og byggjeverktøy. Her skriv ein ikkje visuelle tema eller forretningslogikk.
- Reint JS-verktøylag (`ui/<name>/`, med kamelnamn, til dømes [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): Huser JS-atferd og verktøylogikk som kan gjenbrukast på tvers av komponentar. Inneheld ikkje `_.styl` eller `demo/`, kan handlerast som førsteklasses modul i `webc add`, importast som éin fil via CDN, og på demonstrasjonssida blir det sortert etter føremål i kategoriar som «reint skript» eller «forespurnader og ruting».
- Grunnstilkomponentlag (`style`-klassar, med stor kamelnamn): Til dømes [Lg](../../../ui/Lg/) (designtoken og glasmateriale), [Bg](../../../ui/Bg/) (sømlaus lerretsbakgrunn), [Btn](../../../ui/Btn/) (eit samla knappesystem), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/). `_.js`-fila har ingen JS-eksportar, men importerer berre si eiga `_.styl` og grunnleggjande stilkomponentar som sideeffektar.
- Interaksjons- og innhaldskomponentlag (`ui`-klassar, med stor kamelnamn): Gjenbrukar grunnleggjande stilkomponentar og reine JS-verktøymodular. Eksporterer monteringsgrensesnitt med reine funksjonar og returnerer eit avmonteringshåndtak eller ei kontrollsamling (når fleire håndtak skal `unmount` stå sist; frå fire element og oppover returnerer ein eit objekt med namngjevne eigenskapar).
- Samansetjingslag for demonstrasjonssida [site/](../../../site/): Hald på sidekonfigurasjonen [site.nt](../../../site/site.nt), Pug-ramme og inngangsskript. All generell interaksjon, alle primitivar og all oppsettloggikk skal flyttast ned til `ui/` eller `pkg/`.
- Felles demonstrasjonsoppsett [ui/_demo/](../../../ui/_demo/): Katalogar med `_`-prefiks blir brukte av `demo/`-katalogane i komponentane til å gjenbruke funksjonar for generering av eksempeldata og felles oppsettsstilar (til dømes `.DemoRow`, `.DemoCol`, `.DemoMsg`). Kompilering og distribusjon ignorerer automatisk katalogar med understreks-prefiks.

## 2. Skjelett og katalogplanlegging

- Før du opprettar noko nytt bør du sjå på komponentane som allereie finst i [ui/](../../../ui/) og sjå i [komponentfortskot](../../../skill/ls.md). Prioriter gjenbruk eller utviding av grunnleggjande funksjonalitet som allereie finst.
- Skjelettet oppdaterer automatisk [komponentgrupperingane](../../../site/compGroup.js). Verktøy med kamelnamn blir lagde i `cat_js`, medan komponentar med stor kamelnamn blir lagde i `cat_ui`. Du kan òg bruke `--cat` til å oppgi ei eksisterande gruppe. Køyre `bun new motionCurve` i rotkatalogen for å opprette ein komponent med reint skript og kamelnamn. Skjelettet genererer berre `_.js` og `i18n/zh/README.md`. Byt ut eksempelfunksjonane og test både frittståande import og faktisk bruk. Du kan sjå på [ease](../../../ui/ease/) og [textSegment](../../../ui/textSegment/) som referanse.
- Komponentar med stil og demonstrasjon skal bruke stor kamelnamn. Køyre kommandoen nedanfor for å generere heile katalogstrukturen.

```sh
bun new Alert
```

- Konvensjonar for katalogstruktur:
  - `ui/<Comp>/_.js`: Hovudinngangspunktet for komponenten
  - `ui/<Comp>/_.styl`: Stilen til komponenten
  - `ui/<Comp>/demo/`: Frittståande førehandsvisingsinngangspunkt og demonstrasjonspostane i `demo/i18n/zh/_.nt` (`dl`/`pub` og `add` blir ignorerte automatisk)
  - `ui/<Comp>/i18n/zh/_.nt`: Kinesiske postar for komponenten (berre innhald som sjølve komponenten bruker)
  - `ui/<Comp>/i18n/zh/README.md`: Kinesisk dokumentasjon for komponenten
  - `ui/<Comp>/svg/`: SVG-ikon som komponenten bruker sjølv (opprette ved behov)

## 3. Skrive komponentlogikk (`ui/<Comp>/_.js`)

- Før utviklinga byrjar skal du lese [JS-kodestandarden](../../../skill/js.md) (reine funksjonar utan `class`, pilfunksjonar, slå saman `const`-erklæringar, listevariablar får suffikset `_li`, kommentarar på engelsk).
- Alle primitivar for nodar, søk og opprydding skal importast frå [dom](../../../ui/dom/) (`../dom/_.js`):
  - Behaldarar og taggar: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operasjonar og søk: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Hendingar og avmontering: `$on`, `$esc`, `$root`, `$un` (slår saman fleire avmonteringsfunksjonar og sikrar idempotent opprydding), `$unPush` (samlar berre valfrie avmonteringshåndtak av funksjonstypen)
- Det er ikkje tillate å kalle `document.createElement` direkte. Når du ryddar eller erstattar undernodar i dynamiske listar, skal du bruke `$rm` eller `$clear` i staden for å stole på `.textContent = ''`, slik at åtferda blir konsekvent både i nettlesaren og i hovudlause testmiljø.
- Komponentar får ikkje sende forretningsforespurnader direkte. Nødvendige grensesnitt skal overførast som posisjonsbaserte parametrar til `init(load, submit)`. Tilbakekall for valfri funksjonalitet skal overførast samla som posisjonsbaserte parametrar til `setXxx(a, b, c)`, slik at heile settet blir registrert og avregistrert. Demonstrasjonen nyttar lokale data, medan det faktiske nettstaden må setje inn sine eigne forespurnadstilkbackkall. Sjå [komponentutviklingsveiledninga](../../../skill/webc.md) for eit fullstendig døme.
- Komponentar som tek imot eksterne lister eller taggar, må støtta `(lang) => ...`-lastarar eller tilby handterarar for oppdatering på staden, til dømes `init(title, item_li)`. Uavhengig tilstand skal oppdaterast med `setActive`, slik at språkskifte skjer utan oppfrisking, endringane blir synkroniserte og brukerinteraksjonstilstanden blir bevart (sjå [Multispråk og dokumentasjonsstandardar](./i18n.md) for detaljar).
- Avhengnader mellom komponentar skal importerast direkte med relative stiar (til dømes `import '../Btn/_.js'` eller `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../../pkg/cli/src/cmd/dl.js) og `webc add` vil automatisk løysa opp og føra vidare transitive avhengnader.

## 4. Skriv stil og ikon (`ui/<Comp>/_.styl`)

- Følg [Standard for stil og sømlaus design](./styl.md). Gje prioritet til å gjenbruka variabeltokena `Lg` og klassane `Btn`/`Badge`, og bruk ikkje `@import` på tvers av komponentar.

## 5. Skriv sjølvstendig demonstrasjon og dokumentasjon

- Sjå [Retningslinjer for demonstrasjon og feilsøking](./demo.md) for demonstrasjonsstandarden, og [Multispråk og dokumentasjonsstandardar](./i18n.md) for standardar for oppslag og README.

## 6. Test og visuell godkjenning

1. Legg til einingar for test av den nye komponenten i [ui.component.test.js](../../../test/ui.component.test.js). Når det blir lagt til eller fjerna filer i `ui/`-katalogen, eller når avhengnader mellom komponentar blir endra, skal [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) og [cli.test.js](../../../test/cli.test.js) oppdaterast samstundes.
2. Kjør `bun test` for å verifisera komponentatferda, den totrinnsvise bygginga (`dl` -> `pub`), installeringa av `add`-avhengnader og bygginga av demonstrasjonssida.
3. Kjør `bun dev <Comp>` og `bun dev`, og opne `http://127.0.0.1:3000` i nettlesaren for å kontrollera skrivebordssida (`1280x800`) og mobilversjonen (`390x844`).

## 7. Granskjing og fleirspråkleg omsetjing

- Gransk for duplisert kode og konfliktar mellom klassar i samsvar med [JS-kodestandarden](../../../skill/js.md) og [Standard for stil og sømlaus design](./styl.md).
- Når den kinesiske dokumentasjonen og oppslaga er endelege, skal du køyra `bun run tran` for å synkronisera og generera versjonane på dei andre språka.
