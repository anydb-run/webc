# Komponentutviklingsprosess

Fire-lags gjenbruksarkitektur for komponentar og utviklingsløkke for både Web- og Lynx-plattforma.

## 1. Laging og gjenbruk av felleskode

- Platformprimitivlag [pkg/](../../pkg/): lagring av kryssplattform-nodedann, reaktivitet og kompiler; skriv ikkje visuelle tema eller forretningslogikk
- Reint JS-verktyglag (`ui/<name>/`, liten kamelCase, til dømes [scrollHide](../../ui/scrollHide/), [outTap](../../ui/outTap/), [key](../../ui/key/), [store](../../ui/store/), [rx](../../ui/rx/), [route](../../ui/route/)): lagring av reint JS-oppførsel og verktøyslogikk for gjenbruk mellom komponentar; inneheld ikkje `_.styl` eller `demo/`, kan deltekje som førsteklasse-modul i `webc add`, CDN-einfil-import og i «reine JS-verktyg»-kategorien på visingsvarta (detaljsida viser berre installasjonsmåte og dokumentasjon)
- Grunntilfanga komponent-lag (`style`-klasse, stor kamelCase): til dømes [Lg](../../ui/Lg/) (designtoken og glassmateriale), [Bg](../../ui/Bg/) (sømlaus lerreds-bakgrunn), [Btn](../../ui/Btn/) (felles knappesystem); `_.js` importerer berre sitt eige `_.styl` og avhengige grunntilfanga komponentar
- Interaksjons- og innehaldskomponent-lag (`ui`-klasse, stor kamelCase): gjenbrukar grunntilfanga komponentar og reine JS-verktøymodular, eksporterer reine funksjonar for montering og returnerer `unmount`
- Visingsvart-samansetjingslag [site/](../../site/): berre ruting, `/ls` og `/doc` datahenting og to-spalts skjelett; all generell interaksjon og verktøy flyttar ned til `ui/`

## 2. Skaffolding og katalogplan

- Før du opprettar noko nytt, bør du først sjå på komponentane som allereie finst i [ui/](../../ui/) og i [komponentindeksen](./README.md#innbygde-komponentar). Gje prioritet til å gjenbruke eller utvide grunnleggjande funksjonalitet som kan nyttast på nytt.
- Kjør kommando for å generere katalogskjelett; komponentnamn skal brukast i stor kamelCase (PascalCase):

```sh
bun new Alert
```

- Katalogstrukturregel:
  - `ui/<Comp>/_.js`: hovudinnhaldspunkt for komponenten
  - `ui/<Comp>/_.styl`: stilar for komponenten
  - `ui/<Comp>/demo/`: uavhengig visingspunkt (automatisk ignorert ved kjøring av `webc add`)
  - `ui/<Comp>/i18n/zh/_.nt`: kinesiske ordlisteposter (opprettast når det finst tekst)
  - `ui/<Comp>/i18n/zh/README.md`: kinesisk dokumentasjon
  - `ui/<Comp>/svg/`: SVG-ikonnar til eige bruk i komponenten (opprettast ved behov)

## 3. Skrive komponentlogikk (`ui/<Comp>/_.js`)

- Før utvikling, les [JS-kodekonvensjon](../../skill/js.md) (reine funksjonar utan `class`, pillefunksjonar, samankombinerte `const`-erklæringar, listevariable sluttar på `_li`, engelske kommentarar).
- Nodar og hendingar importeres einasta frå `@webc.site/web`:
  - Kontainerar og taggar: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operasjonar og bindingar: `$txt`, `$cls`, `$toggle`, `$attr`, `$style`, `$add`, `$ins`, `$rm`, `$on`, `$root`, `$esc`
- Direkte kall til `document.createElement` er forbode; ved rydding eller utskifting av dynamiske lists under-nodar skal ein bruke `$rm`, ikkje stole på `.textContent = ''`, for å halda atferda konsistent på Web, Lynx og headless testmiljø.
- Datainterface er kopta frå bakenden; datahenting og tilstandskallobbagblår blir overførte som parameterar; komponentar som accepterer eksterne lister eller alternativ må støtta `(lang) => ...`-lastarar eller tilberga `setList`/`setOpts`-oppdateringsknoppar, for å sikra at språkbytte utan oppfrisking synkroniserer endringar (sjå [Flerspråk- og dokumentasjonskonvensjon](./i18n.md) for detaljar).
- Tverrgåande komponentavhengigheit importerast direkte med relative stiar (til dømes `import '../Btn/_.js'` eller `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../pkg/cli/src/cmd/dl.js) og `webc add` løysar transitive avhengigheit automatisk.

## 4. Skrive stilar og ikon (`ui/<Comp>/_.styl`)

- Følgje [Stil- og sømlaus designkonvensjon](./styl.md); prioriter gjenbruk av `Lg`-designtoken og `Btn`-klassenamn; krosskomponent `@import` er forbode.

## 5. Skrive uavhengig demo og dokumentasjon

- Demo-konvensjonar finst i [Demo- og feilsøkerettlei](./demo.md); ordliste- og README-konvensjonar finst i [Flerspråk- og dokumentasjonskonvensjon](./i18n.md).

## 6. Test og visuell godkjenning

1. Tilsett einings-test for den nye komponenten i [ui.components.test.js](../../test/ui.components.test.js); ved opprett, sletting eller tverrgåande avhengigheitssykling i `ui/`-katalogen, oppdater samstundes [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) og [cli.test.js](../../test/cli.test.js).
2. Kjør `bun test` for å verifisera komponentoppførsel, to-stegs bygg (`dl` -> `pub`), `add`-avhengigheitsinstallasjon og visingsvart-bygg.
3. Kjør `bun dev <Comp>` og `bun dev`, opne `http://127.0.0.1:3000` i nettlesaren og kontroller skrivebord (`1280x800`) og mobil (`390x844`); ved behov for verifisering på Lynx-sida, følgje [Lynx kryssplattform-feilsøkerettlei](./lynx.md).

## 7. Gjennomgang og flerspråksomsetjing

- Gjennomgje mot [JS-kodekonvensjon](../../skill/js.md) og [Stil- og sømlaus designkonvensjon](./styl.md) for å identifisera dupliserd kode og klassenamn-konflikt.
- Når den kinesiske dokumentasjonen og ordlista er ferdigstilte, kjør `bun run tran` for å synkronisera og generera dei øvrig språksversjonane.
