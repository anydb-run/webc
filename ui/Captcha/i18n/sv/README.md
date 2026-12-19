# Klick-CAPTCHA med ljusflöde

Klicka i ordningen enligt anvisningarna ovan – klicka på tre former i den flödande nebulosan. Klicka på ett markerat nummer för att ångra det klicket samt alla efterföljande klick. Klicka på uppdateringsknappen för att hämta en ny fråga.

Kör `webc add Captcha` för att installera komponenten. Frågor och verifieringsresultat tillhandahålls via callbacks. När du använder [hix](https://crates.io/crates/hix) som backend, kör direkt `webc add Captcha.hix`. Se [CAPTCHA-anslutning](https://webc.site/zh/ui/Captcha.hix).

## Standardanslutning

Efter att ha initierat anrop för hela webbplatsen med [api](https://webc.site/zh/ui/api) hämtar `Captcha.hix/default.js` automatiskt en fråga, öppnar [Box](https://webc.site/zh/ui/Box) och försöker om det ursprungliga anropet med svaret. Sidan behöver inte längre skapa popupfönster eller registrera inskickningsfunktioner.

## Fristående anslutning

Både frågehämtning och inskickning är obligatoriska. Varje verifiering initieras oberoende.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Returnvärden för frågehämtning och verifiering

Båda callbacks kan antingen returnera en array direkt eller asynkront returnera samma array. Konstanter importeras från `./ui/Captcha/_.js`.

- `load(signal)` returnerar en fråga i formatet `[seed, round_li, width, height]`. `seed` är den identifierare som skickas tillbaka oförändrad vid inskickning. Bredd och höjd anges i den ursprungliga bildens pixlar.
- I `round_li` har varje omgång formatet `[kind, hint_li, image]`. För klickfrågor är `kind` lika med `KIND_ICON` (nummer 1). `hint_li` innehåller SVG Blob i klickordning och antalet klick är `hint_li.length`. `image` är en animerad WebP Blob.
- `submit(seed, click_li, signal)` tar emot sammanfogade koordinater från den ursprungliga bilden per omgång, i formatet `[[x, y], ...]`. Returnera `[PASS]` vid godkännande. Returneras `[RETRY]` vid felaktigt svar anropar komponenten `load` igen. Returneras `[RETRY, next]` visas nästa fråga direkt. `next` har samma format som `load` returnerar.
- Vid anropsfel kastas ett undantag. En komponent som fortfarande är monterad väntar 3 sekunder innan den hämtar en ny fråga. Båda callbacks tar emot en `AbortSignal` som avbryter det pågående anropet vid avmontering.

## Montering och popupfönster

- `mount(dom, onDone?, challenge?)` returnerar en avmonteringsfunktion. När verifieringen är godkänd anropas `onDone()`.
- `open(signal?, challenge?, dom?)` öppnar det anslutna popupfönstret. Returnerar `true` vid godkännande och `false` om fönstret stängs eller avbryts. Du kan skicka med en befintlig fråga och en specifik behållare för popupfönstret.
- För inbäddning: `const unmount = mount(dom, onDone)` och anropa `unmount()` när du lämnar sidan.
- Om du endast behöver inbäddning kan du använda standardexporten `Captcha(dom, load, submit, onDone?, challenge?)` och skicka in hämtnings- och inskickningsfunktionerna i motsvarande positioner.
- Genom att skicka med en redan avkodad `challenge` kan du hoppa över den första frågehämtningen.

## Lokal demonstration

Demonstrationen laddar statiska filer från katalogen `/captcha/` på webbplatsen och kör Rust-kod som delas med servern i en Web Worker. Layout, partikelritning, kodning av animerad WebP och verifiering av klick utförs helt i webbläsaren, utan behov av anslut

Inbäddat läge och popupfönster håller respektive aktuellt problem. Uppdatering byter ut det gamla problemet; fel svar eller utgång genererar ett nytt. När popupfönstret stängs eller komponenten avinstalleras avslutas motsvarande Worker.

Vid uppdatering av demonstrationen, kör `./wasm.sh` och `bun tests/wasm.js` i katalogen `captcha_verify` och kopiera både `captcha_verify.js` och `captcha_verify_bg.wasm` från `npm/` till webbplatsens `public/captcha/`.

Vid produktionsanvändning genereras problem och verifieringssvar på serversidan, och webbläsaren uppspelar den mottagna animationen direkt. Komponenten omvandlar enbart originalbildens koordinater utifrån problembildens område; skalning eller radbrytning beaktar inte instruktionsraden vid klickposition.
