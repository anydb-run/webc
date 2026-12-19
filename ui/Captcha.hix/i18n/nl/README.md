# Verificatiecode integreren in hix-verzoeken

De Rust-backend van [hix](https://crates.io/crates/hix) gebruikt [hix_captcha](https://crates.io/crates/hix_captcha) voor de verwerking van verificatiecodeverzoeken en [captcha_verify](https://crates.io/crates/captcha_verify) voor het stellen en verifiëren van vragen. Voer op de frontend `webc add Captcha.hix` uit; hierdoor worden zowel de verificatiecodecomponent als de netwerkafhankelijkheden geïnstalleerd.

## Lokale demo

Voer in de `demo`-map van de Hix-repository `./build.sh` uit en start daarna `PORT=18762 ./target/debug/hix_demo`. De interactieve demo op deze pagina haalt via `POST /captcha` een echte vraag op en toont de afmetingen van de vraagafbeelding en de WebP-grootte. Nadat alle punten zijn aangeklikt, wordt `todo.verify` aangeroepen en de verificatie in Rust uitgevoerd. Bij een fout antwoord wordt een nieuwe vraag getoond; de to-do-gegevens blijven ongewijzigd.

Wilt u de functie alleen in de browser uitproberen, open dan de offline demo van [Captcha](https://webc.site/zh/ui/Captcha).

## Standaardconfiguratie voor de hele site

Roep na `webc add api` [init(url)](https://webc.site/zh/ui/api) aan. `ui/Captcha.hix/default.js` is al gekoppeld aan het verificatiecode-popupvenster. Dit bestand is uitsluitend verantwoordelijk voor het instellen van de functie voor het ophalen van vragen; het antwoord wordt door de adapter teruggegeven aan de oorspronkelijke RPC.

Verzoeken die verificatie vereisen, worden in een wachtrij geplaatst. Het popupvenster wordt pas geopend en de verificatiecodecomponent geladen wanneer de beurt van het huidige verzoek aanbreekt; gedurende die tijd wordt `Load` weergegeven. Na het annuleren van een verzoek of het afmelden van de site worden geen verlopen verificatiecodes meer gemount.

## Verificatiecode afzonderlijk inschakelen

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Aangepast ophalen van vragen

Bewerk `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registreert de functie voor het ophalen van vragen en geeft een annuleringsfunctie terug. De standaard `load(signal)` ontvangt een `AbortSignal` en geeft een `Promise<Uint8Array>` terug.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Lichtstroom-puntselectie

Standaard wordt per vraag één ronde uitgevoerd. De component geeft de door de server geretourneerde geanimeerde WebP direct door aan de browser en toont achtereenvolgens drie hintpictogrammen. Nadat de gebruiker alle punten heeft aangeklikt, codeert de adapter de vraag-ID en de coördinaten van de oorspronkelijke afbeelding als antwoord en probeert de huidige aanroep opnieuw. Bij het wisselen van vraag worden de tijdelijke adressen van de vorige animatie en het hintpictogram vrijgegeven.

## Resultaten van het ophalen en indienen

- Het responslichaam van `POST /captcha` is de binaire vraag van hix. De adapter decodeert dit naar `[seed, round_li, width, height]` en geeft het door aan [Captcha](https://webc.site/zh/ui/Captcha). Bij een mislukt verzoek wordt een fout gegenereerd.
- `send(answer)` probeert de oorspronkelijke RPC opnieuw met het gecodeerde antwoord. Wanneer opnieuw een verificatiecode wordt tegengekomen, worden de vraagbytes geretourneerd; een lege byte-array geeft aan dat de vraag opnieuw moet worden opgehaald. Een returnwaarde van `true` betekent dat het verificatieproces is voltooid; het zakelijke resultaat of de fout van de oorspronkelijke RPC wordt nog steeds door de oorspronkelijke aanroeper ontvangen.
- Wanneer de eerste frame van een normaal of gestreamd verzoek `STATE_CAPTCHA` ontvangt, wordt automatisch een pop-up weergegeven. Een bestaande vraag wordt direct getoond; pas bij ontbreken van een vraag of bij het klikken op vernieuwen wordt `POST https://api.example.com/v1/captcha` aangevraagd.
- De client probeert de oorspronkelijke aanroep afzonderlijk opnieuw en schrijft het antwoord in `extra_li` in het requestbody, van het type `EXTRA_CAPTCHA_ANSWER`. Het antwoord wordt rechtstreeks in binaire vorm gebruikt; andere uitbreidingen blijven ongewijzigd. Bij een onjuist antwoord wordt in dezelfde pop-up een nieuwe vraag getoond. Wanneer eerst verificatie vereist is voordat het zakelijke verzoek wordt verzonden, worden `reqCap` of `streamCap` aangeroepen.
- Meerdere verzoeken tonen achtereenvolgens een pop-up, waarbij elk verzoek een eigen antwoord indient. Bij het sluiten van de pop-up wordt het bijbehorende verzoek beëindigd met `AbortError`. Roep `unset()` aan vóór het wisselen van site om de pop-up te sluiten, de wachtrij te annuleren en de configuratie af te melden.
