# Klikkvalg-captcha med lysstrøm

Følg rekkfølgen som vises øverst, og klikk på de tre figurene i den flytende stjernetåken. Ved å klikke på et allerede markert tall kan du angre dette og alle etterfølgende klikk. Klikk på oppdateringsknappen for å bytte oppgave.

Kjør `webc add Captcha` for å installere komponenten, og lever oppgave og valideringsresultat via callback. Når du bruker [hix](https://crates.io/crates/hix) som backend, kjører du direkte `webc add Captcha.hix`. Se [captcha-tilkobling](https://webc.site/zh/ui/Captcha.hix).

## Standardtilkobling

Når du har initialisert alle forespørsler på nettstedet med [api](https://webc.site/zh/ui/api), henter `Captcha.hix/default.js` automatisk en oppgave, åpner [Box](https://webc.site/zh/ui/Box) og prøver den opprinnelige forespørselen på nytt med svaret. Siden trenger ikke å opprette en popup eller registrere en innsendingsfunksjon.

## Uavhengig tilkobling

Både innhenting av oppgaven og innsending er obligatoriske. Hver validering initialiseres uavhengig.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Tilbakeverdier fra innhenting og validering

Begge callback-funksjonene kan enten returnere en array direkte eller returnere den samme arrayen asynkront. Konstantene importeres fra `./ui/Captcha/_.js`.

- `load(signal)` returnerer en oppgave som `[seed, round_li, width, height]`. `seed` er identifikatoren for oppgaven som sendes tilbake uendret ved innsending. Bredden og høyden angis i opprinnelige piksler.
- Hvert runde i `round_li` er `[kind, hint_li, image]`. For en klikkvalg-oppgave er `kind` lik `KIND_ICON` (nummer 1). `hint_li` inneholder SVG Blob-er i klikkrekkefølgen, og antall klikk er `hint_li.length`. `image` er en animert WebP Blob.
- `submit(seed, click_li, signal)` mottar koordinatene fra originalbildet slått sammen etter runde: `[[x, y], ...]`. Returner `[PASS]` ved godkjennelse. Når det returneres `[RETRY]` ved feil svar, kaller komponenten `load` på nytt. Returneres `[RETRY, next]`, vises neste oppgave direkte. `next` har samme format som returverdien fra `load`.
- Ved en feil i forespørselen kastes en unntaksfeil. En komponent som fortsatt er montert, venter 3 sekunder før den henter en ny oppgave. Begge callback-funksjonene mottar en `AbortSignal`, slik at den pågående forespørselen avbrytes når komponenten avmonteres.

## Montering og popup-vinduer

- `mount(dom, onDone?, challenge?)` returnerer en funksjon for avmontering. Når prosessen er fullført, kalles `onDone()`.
- `open(signal?, challenge?, dom?)` åpner det tilkoblede popup-vinduet. Returnerer `true` ved godkjennelse, og `false` når det er lukket eller avbrutt. Du kan sende med en eksisterende oppgave og angi en bestemt beholder for popup-vinduet.
- Når komponenten skal vises innebygd, bruker du `const unmount = mount(dom, onDone)` og kaller `unmount()` når du forlater siden.
- Når du bare trenger en innebygd visning, kan du også bruke standardutgangen `Captcha(dom, load, submit, onDone?, challenge?)`. Da sender du inn funksjonene for innhenting og innsending i samme posisjonelle rekkefølge.
- Hvis du sender med en allerede dekodet `challenge`, kan du hoppe over den første innhentingen av oppgaven.

## Lokal demonstrasjon

Demonstrasjonen laster statiske filer fra nettstedets `/captcha/`-katalog og kjører den samme Rust-koden som serveren i en Web Worker. Layout, partikkeltegning, koding av animert WebP og validering av klikk utføres i nettleseren, uten behov for tilkobling til forretningsgrensesnittet.

Både den innebygde visningen og popup-vinduet beholder sin egen gjeldende oppgave. En oppdatering erstatter den gamle oppgaven, mens feil svar eller utløpt oppgave genererer en ny. Når popup-vinduet lukkes eller komponenten avmonteres, avsluttes den tilhørende Worker-en.

Når demonstrasjonen oppdateres, kjører du `./wasm.sh` og `bun tests/wasm.js` i katalogen `captcha_verify`. Kopier deretter `captcha_verify.js` og `captcha_verify_bg.wasm` fra `npm/` til `public/captcha/` på nettstedet.

Ved produksjonstilkobling genererer serveren oppgaven og svaret som skal valideres, mens nettleseren avspiller den mottatte animasjonen direkte. Komponentens eneste oppgave er å beregne koordinatene i originalbildet ut fra området i oppgavebildet. Skalering eller linjeskift medfører ikke at hjelpelinjene regnes med i klikkposisjonene.
