# Integrering af captcha til hix-anmodninger

[hix](https://crates.io/crates/hix)'s Rust-backend bruger [hix_captcha](https://crates.io/crates/hix_captcha) til at håndtere captcha-anmodninger og [captcha_verify](https://crates.io/crates/captcha_verify) til at generere og verificere opgaver. Når frontenden køres med `webc add Captcha.hix`, installeres captcha-komponenten og netværksafhængighederne samtidet.

## Lokal demonstration

Kør `./build.sh` i `demo`-mappen i Hix-repositoriet og kør derefter `PORT=18762 ./target/debug/hix_demo`. Denne sides interaktive demonstration henter ægte opgaver via `POST /captcha` og viser billedets dimensioner samt WebP-størrelse. Når alle punkter er valgt, kaldes `todo.verify`, og Rust verificerer. Et forkert svar medfører en ny opgave, mens todo-dataene forbliver uændrede.

Vil man kun prøve det i browseren, åbnes [Captcha](https://webc.site/zh/ui/Captcha) offline-demonstration.

## Standardkonfiguration for hele sitet

Kør `webc add api` og kald derefter [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` er allerede knyttet til captcha-popupvinduet. Den står kun for at konfigurere funktionen til opgavehentning; svaret afleveres af adapteren tilbage til den oprindelige RPC.

Anmodninger, der kræver verificering, stilles i kø i rækkefølge. Popupvinduet åbnes og captcha-komponenten indlæses først, når den aktuelle anmodning er på tur; i mellemtiden vises `Load`. Hvis en anmodning annulleres eller sitet logges ud, monteres en allerede ugyldig captcha ikke.

## Aktivering af captcha separat

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Brugerdefineret opgavehentning

Rediger `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registrerer funktionen til opgavehentning og returnerer en deregistreringsfunktion. Den standardmæssige `load(signal)` modtager en `AbortSignal` og returnerer en `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Prikvalg med lysstrøm

Som standard gennemføres én runde pr. opgave. Komponentens serverreturnerede animations-WebP afspilles direkte i browseren, og tre vejledningsikoner vises i rækkefølge. Når brugeren har valgt alle punkter, koder adapteren opgaveidentifikatoren og de originale koordinater som et svar og forsøger igen at udføre den aktuelle kaldning. Ved skift af opgave frigives de midlertidige adresser for den forrige animation og vejledningsbilleder.

## Resultater af opgavehentning og indsendelse

- Svarbrødien fra `POST /captcha` er hix' binære opgave. Adapteren afkoder den til `[seed, round_li, width, height]` og overgiver den til [Captcha](https://webc.site/zh/ui/Captcha). Ved fejl i anmodningen udløses en undtagelse.
- `send(answer)` forsøger igen at udføre den oprindelige RPC med det kodede svar. Hvis der mødes en captcha igen, returneres opgavens byteværdier; et tomt bytearray angiver, at en ny opgave skal hentes. Returnering af `true` angiver, at captcha-processen er afsluttet; den oprindelige RPC's forretningsmæssige resultat eller fejl modtages fortsat af den oprindelige kaldende part.
- Når den første ramme af en almindelig eller strømbaseret anmodning modtager `STATE_CAPTCHA`, åbnes popupvinduet automatisk. En eksisterende opgave vises direkte; kun ved mangel på opgave eller klik på opdatering sendes en anmodning til `POST https://api.example.com/v1/captcha`.
- Klienten forsøger selvstændigt at udføre den oprindelige kaldning igen og skriver svaret i anmodningsbrødiet som `extra_li` med typen `EXTRA_CAPTCHA_ANSWER`. Svaret bruges direkte i binærform, mens øvrige udvidelser forbliver uændrede. Et forkert svar medfører skift af opgave i det samme popupvindue. Skal der verificeres, før forretningsanmodningen sendes, kaldes `reqCap` eller `streamCap`.
- Flere anmodninger åbner popupvinduer efter tur, og hver indsender sit svar. Ved lukning af popupvinduet afslutes den tilhørende anmodning med `AbortError`. Før skift af site kaldes `unset()` for at lukke popupvinduet, annullere køen og fjerne konfigurationen.
