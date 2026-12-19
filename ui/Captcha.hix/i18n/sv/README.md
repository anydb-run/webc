# Integrera verifieringskod för hix-anrop

Rust-backenden för [hix](https://crates.io/crates/hix) hanterar verifieringskodsanrop med [hix_captcha](https://crates.io/crates/hix_captcha) och skapar samt verifierar uppgifter via [captcha_verify](https://crates.io/crates/captcha_verify). På frontend körs `webc add Captcha.hix`, vilket installerar både verifieringskomponenten och nätverksberoendena.

## Lokal demonstration

Kör `./build.sh` i `demo`-mappen i Hix-repot och därefter `PORT=18762 ./target/debug/hix_demo`. Den interaktiva demonstrationen på denna sida hämtar en riktig uppgift via `POST /captcha` och visar bildens storlek samt WebP-filens storlek. När alla punkter har klickats anropas `todo.verify` för verifiering i Rust. Vid felaktigt svar får du en ny uppgift medan att-göra-data bibehålls.

Vill du bara prova i webbläsaren, öppna den offlinebaserade demonstrationen för [Captcha](https://webc.site/zh/ui/Captcha).

## Standardkonfiguration för hela webbplatsen

Efter att ha kört `webc add api` anropas [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` är redan kopplad till verifieringskodsdialogen. Den ansvarar endast för att konfigurera funktionen som hämtar uppgifter; svaret skickas tillbaka till den ursprungliga RPC:n via adaptern.

Anrop som kräver verifiering köas i turordning. Dialogen öppnas och verifieringskomponenten laddas först när det aktuella anropet är på tur; under tiden visas `Load`. Om anropet avbryts eller webbplatsen loggas ut monteras ingen föråldrad verifieringskod.

## Aktivera verifieringskod separat

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Anpassa hämtning av uppgifter

Redigera `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registrerar funktionen som hämtar uppgifter och returnerar en avregistreringsfunktion. Standardimplementeringen `load(signal)` tar emot en `AbortSignal` och returnerar en `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Klicka längs ett ljussken

Som standard genomförs en omgång per uppgift. Komponenten skickar den animerade WebP-filen från servern direkt till webbläsaren för uppspelning och visar tre hjälpikoner i turordning. När användaren har klickat på alla punkter kodar adaptern uppgifts-ID:t och koordinaterna i originalbilden som svar och försöker om det aktuella anropet. När en ny uppgift väljs frigörs de tillfälliga adresserna för den föregående animationen och hjälpbilderna.

## Resultat från hämtning och inskickning av uppgifter

- Svarsinnehållet för `POST /captcha` är hix-binärdata för en uppgift. Adaptern avkodar den till `[seed, round_li, width, height]` och skickar den till [Captcha](https://webc.site/zh/ui/Captcha). Om anropet misslyckas kastas ett fel.
- `send(answer)` försöker om den ursprungliga RPC:n med det kodade svaret. Om en verifieringskod behövs igen returneras uppgiftens binärdata; en tom bytearray indikerar att en ny uppgift måste hämtas. `true` returneras när verifieringsprocessen är slutförd; den ursprungliga RPC:ns affärsresultat eller fel tas fortfarande emot av den anropande koden.
- Vid vanliga anrop eller vid den första bilden i ett strömmat anrop öppnas dialogen automatiskt när `STATE_CAPTCHA` tas emot. En befintlig uppgift visas direkt; en ny hämtas endast om ingen finns eller om användaren klickar på uppdatera: `POST https://api.example.com/v1/captcha`.
- Klienten försöker om det ursprungliga anropet separat och skriver svaret i anropsbodyns `extra_li` med typen `EXTRA_CAPTCHA_ANSWER`. Svaret används direkt som binärdata medan övriga utökningar bibehålls. Vid felaktigt svar byts uppgift i samma dialog. Anrop `reqCap` eller `streamCap` när verifiering måste ske innan affärsanropet skickas.
- Flera anrop öppnar dialoger i turordning och varje anrop skickar in sitt eget svar. När dialogen stängs avslutas motsvarande anrop med `AbortError`. Anrop `unset()` innan du byter webbplats för att stänga dialogen, avbryta kön och återkalla konfigurationen.
