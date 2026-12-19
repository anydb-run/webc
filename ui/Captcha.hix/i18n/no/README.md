# Koble godkjenningskode til hix-forespørsler

Rust-backend-en i [hix](https://crates.io/crates/hix) bruker [hix_captcha](https://crates.io/crates/hix_captcha) til å håndtere godkjenningskodeforespørsler, og stiller og validerer oppgaver via [captcha_verify](https://crates.io/crates/captcha_verify). Når frontenden kjører `webc add Captcha.hix`, installeres både godkjenningskodekomponenten og nettverksavhengighetene.

## Lokal demonstrasjon

Kjør `./build.sh` i `demo`-mappen i Hix-repositoriet, deretter `PORT=18762 ./target/debug/hix_demo`. Den interaktive demonstrasjonen på denne siden henter en ekte oppgave via `POST /captcha` og viser oppgavebildets dimensjoner og WebP-størrelse. Når alle punkter er valgt, kalles `todo.verify` for validering i Rust. Ved feil svar mottas en ny oppgave, mens oppgavedataene beholdes.

Vil du bare oppleve løsningen i nettleseren, åpner du den frakoblede demonstrasjonen for [Captcha](https://webc.site/zh/ui/Captcha).

## Standardkonfigurasjon for hele nettstedet

Etter å ha kjørt `webc add api` kalles [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` er allerede koblet til godkjenningskodedialogen. Den har bare ansvaret for å konfigurere funksjonen som henter oppgaver; svaret sendes tilbake til den opprinnelige RPC-en av adapteren.

Forespørsler som krever godkjenning settes i kø. Dialogboksen åpnes og godkjenningskodekomponenten lastes først når den aktuelle forespørselen er på tur, og i mellomtiden vises `Load`. Hvis forespørselen avbrytes eller nettstedet logges ut, kobles ingen utgåtte godkjenningskoder.

## Aktivere godkjenningskode separat

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Tilpasset oppgaveting

Rediger `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registrerer oppgavehente-funksjonen og returnerer en avregistreringsfunksjon. Standard-`load(signal)` mottar en `AbortSignal` og returnerer en `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Lysfølgdsvalg

Standardinnstillingen er én runde per oppgave. Komponentene sender den animerte WebP-filen fra serveren direkte til nettleseren for avspilling og viser tre hjelpemerknader i rekkefølge. Når brukeren har valgt alle punktene, koder adapteren oppgaveidentifikatoren og koordinatene i originalbildet til et svar og prøver den aktuelle anropet på nytt. Ved bytte av oppgave frigjøtes de midlertidige URLene for den forrige animasjonen og hjelpemerknadene.

## Resultater fra oppgaveting og innsending

- Svarinnholdet fra `POST /captcha` er en hix-oppgave i binærformat. Adapteren avkoder den til `[seed, round_li, width, height]` og sender den til [Captcha](https://webc.site/zh/ui/Captcha). Ved feil i forespørselen kastes en feil.
- `send(answer)` prøver den opprinnelige RPC-en på nytt med det kodede svaret. Hvis godkjenningskoden dukker opp igjen, returneres oppgavebajtene; en tom bytearray betyr at oppgaven må hentes på nytt. `true` betyr at godkjenningskodeprosessen er fullført, og den opprinnelige RPC-ens forretningsresultat eller feil mottas fortsatt av den opprinnelige kallen.
- Når den første rammen i en vanlig eller strømmende forespørsel mottar `STATE_CAPTCHA`, åpnes dialogboksen automatisk. Hvis det allerede finnes en oppgave, vises den direkte. En oppgave hentes først når den mangler eller når brukeren klikker på oppdater, via `POST https://api.example.com/v1/captcha`.
- Klienten prøver den opprinnelige anropet separat og skriver svaret i forespørselleggets `extra_li` med typen `EXTRA_CAPTCHA_ANSWER`. Svaret brukes direkte i binærformat, mens øvrige utvidelser beholdes. Ved feil svar byttes oppgaven i samme dialogboks. Når forretningsforespørselen først må godkjennes, kalles `reqCap` eller `streamCap`.
- Flere forespørsler åpner dialogbokser etter tur, og hver sender sitt eget svar. Når dialogboksen lukkes, avsluttes den tilhørende forespørselen med `AbortError`. Før nettstedet byttes, kalles `unset()` for å lukke dialogboksen, avbryte køen og avregistrere konfigurasjonen.
