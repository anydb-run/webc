# Aktiver CAPTCHA for hix-forespurnader

Rust-backend-en til [hix](https://crates.io/crates/hix) nyttar [hix_captcha](https://crates.io/crates/hix_captcha) til å handsame CAPTCHA-forespurnader, og [captcha_verify](https://crates.io/crates/captcha_verify) til å generere og verifisere oppgåver. På frontend køyrer ein `webc add Captcha.hix`, som installerer både CAPTCHA-komponenten og nettverksavhengnadene.

## Lokal demonstrasjon

Køyr `./build.sh` i `demo`-mappa i Hix-repositoriet, deretter `PORT=18762 ./target/debug/hix_demo`. Den interaktive demonstrasjonen på denne sida hentar ei verkeleg oppgåve via `POST /captcha` og viser storleiken på oppgåvebiletet og WebP-filstorleiken. Når alle punkta er markerte, kallast `todo.verify` for verifisering i Rust. Dersom svaret er feil, får ein ei ny oppgåve, medan todo-dataene blir uendra.

Dersom ein berre ønskjer å prøve det i nettlesaren, opnar ein den frakopla demonstrasjonen av [Captcha](https://webc.site/zh/ui/Captcha).

## Standardinnstillingar for heile nettstaden

Etter at ein har køyrt `webc add api`, kallast [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` er allereie knytt til CAPTCHA-pop-upen. Han har berre ansvaret for å konfigurere funksjonen som hentar oppgåver; svaret blir sendt tilbake til den opphavlege RPC-en via adapteren.

Forespurnader som krev verifisering, blir stilte i kø. Pop-upen og CAPTCHA-komponenten blir først opna når den gjeldande forespurnaden kjem på tur; medan dette skjer, blir `Load` vist. Dersom ein avbrot forespurnaden eller loggar ut frå nettstaden, blir CAPTCHA-en som ikkje lenger er gyldig, ikkje kopla til.

## Aktiver CAPTCHA separat

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Tilpass henting av oppgåver

Endre `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registrerer funksjonen som hentar oppgåver og returnerer ein funksjon for utlogging. Den standardiserte `load(signal)` tek imot ein `AbortSignal` og returnerer ein `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Lysstreksmarkering

Som standard blir det brukt éin runde per oppgåve. Komponentane sender animasjonen i WebP-format som tenesteleverandøren returnerer, direkte til nettlesaren for avspeling, og viser tre hjelpesymbol i rekkjefølgje. Når brukaren har markert alle punkta, kodar adapteren oppgåveidentifikatoren og koordinatane i originalbiletet som svar og prøver den gjeldande kallinga på nytt. Når oppgåva blir bytt, blir mellombelse-adressene til den førre animasjonen og hjelpesymbolet frigjevne.

## Resultat av henting og innsending

- Svarinnhaldet til `POST /captcha` er ei hix-oppgåve i binærformat. Adapteren dekodar henne til `[seed, round_li, width, height]` og sender henne til [Captcha](https://webc.site/zh/ui/Captcha). Dersom forespurnaden mislykkast, blir det kasta ein feil.
- `send(answer)` prøver den opphavlege RPC-en på nytt med det kodete svaret. Ders
- Når den første ramma i ein vanleg eller strøymd førespurnad mottar `STATE_CAPTCHA`, opnar ein popup automatisk. Dersom eit spørsmål allereie finst, blir det vist direkte. Berre når det manglar eit spørsmål, eller ein klikkar på oppdatering, blir det sendt ein førespurnad til `POST https://api.example.com/v1/captcha`.
- Klienten prøver det opphavlege kallet på nytt for seg og skriv svaret inn i `extra_li` i førespurnadsinnhaldet, med typen `EXTRA_CAPTCHA_ANSWER`. Svaret blir brukt direkte som binærdata, medan andre utvidingar blir haldne uendra. Ved feil svar blir det bytta til eit nytt spørsmål i same popup. Når det først må utførast ei validering før forretningsførespurnaden kan sendast, skal ein kalle `reqCap` eller `streamCap`.
- Fleire førespurnader opnar popups éin etter éin, og kvar sender sitt svar. Når ein popup blir lukka, blir den tilhøyrande førespurnaden avslutta med `AbortError`. Før ein byter nettstad, skal ein kalle `unset()` for å lukke popupen, kansellere køen og fjerne konfigurasjonen.
