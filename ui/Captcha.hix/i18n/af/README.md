# Voeg 'n verifikasiekode vir hix-aanvrae by

Die Rust-agterkant van [hix](https://crates.io/crates/hix) gebruik [hix_captcha](https://crates.io/crates/hix_captcha) om verifikasiekode-aanvrae te hanteer, en stel vrae en verifieer antwoorde deur middel van [captcha_verify](https://crates.io/crates/captcha_verify). Wanneer `webc add Captcha.hix` op die voorkant uitgevoer word, word sowel die verifikasiekodekomponent as die netwerkafhanklikhede geïnstalleer.

## Plaaslike demonstrasie

Voer `./build.sh` in die `demo`-gids van die Hix-repositorio uit, en voer daarna `PORT=18762 ./target/debug/hix_demo` uit. Die interaktiewe demonstrasie op hierdie bladsy verkry werklike vrae deur `POST /captcha`, en toon die afmetings van die vraagbeeld en die grootte van die WebP-lêer. Wanneer al die punte gemerk is, word `todo.verify` aangeroep en deur Rust geverifieer. 'n Verkeerde antwoord lewer 'n nuwe vraag op, terwyl die te-doen-data onveranderd bly.

As jy dit bloot in die blaaier wil ervaar, open die afsonderlike demonstrasie van [Captcha](https://webc.site/zh/ui/Captcha).

## Standaardkonfigurasie vir die hele webwerf

Nadat `webc add api` uitgevoer is, roep [init(url)](https://webc.site/zh/ui/api) aan. `ui/Captcha.hix/default.js` is reeds aan die verifikasiekode-pop-up gekoppel. Dit is slegs verantwoordelik vir die konfigurasie van die funksie wat vrae verkry; die antwoord word deur die adapter aan die oorspronklike RPC teruggegee.

Aanvrae wat verifikasie vereis, word in 'n tou geskakel. Die pop-up word eers oopgemaak en die verifikasiekodekomponent word eers gelaai wanneer die huidige aanvraag aan die beurt is; gedurende dié tyd word `Load` vertoon. Nadat 'n aanvraag gekanselleer of die webwerf afgemeld is, word geen verouderde verifikasiekodes meer gekoppel nie.

## Skakel verifikasiekodes afsonderlik in

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Pas die vraagverkryging aan

Redigeer `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registreer die funksie wat vrae verkry en gee die afmeldingsfunksie terug. Die standaard `load(signal)` ontvang 'n `AbortSignal` en gee 'n `Promise<Uint8Array>` terug.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Ligstroom-keuse

Standaard is daar een ronde per vraag. Die komponent gee die animasie-WebP wat deur die bediener teruggestuur word direk aan die blaaier om af te speel, en toon drie aanwysingsikone in volgorde. Nadat die gebruiker al die punte gemerk het, kodeer die adapter die vraagidentifiseerder en die koördinate van die oorspronklike beeld as die antwoord en probeer die huidige oproep weer. Wanneer 'n nuwe vraag gekies word, word die tydelike adresse van die vorige animasie en aanwysingsbeeld vrygestel.

## Resultate van vraagverkryging en indiening

- Die antwoordliggaam van `POST /captcha` bevat die hix-vraag in binêre formaat. Die decoder dit as `[seed, round_li, width, height]` en gee dit aan [Captcha](https://webc.site/zh/ui/Captcha). Indien die aanvraag misluk, word 'n fout gegenereer.
- `send(answer)` probeer die oorspronklike RPC weer met die gekodeerde antwoord. Wanneer die verifikasiekode weer voorkom, word die vraag se byte teruggestuur; 'n leë byte-array dui aan dat die vraag opnieuw verkry moet word. `true` word teruggestuur wanneer die verifikasiekodeproses voltooi is; die oorspronklike aanroeper ontvang steeds die oorspronklike RPC se sakeresultaat of fout.
- Wanneer die eerste raam van 'n gewone of gestroomde aanvraag `STATE_CAPTCHA` ontvang, word die pop-up outomaties vertoon. Indien 'n vraag reeds beskikbaar is, word dit direk getoon; `POST https://api.example.com/v1/captcha` word slegs aangevra wanneer 'n vraag ontbreek of wanneer daar op "Ververs" geklik word.
- Die kliënt probeer die oorspronklike oproep afsonderlik weer en skryf die antwoord na die aanvraagliggaam se `extra_li`, met die tipe `EXTRA_CAPTCHA_ANSWER`. Die antwoord word direk in binêre formaat gebruik, terwyl ander uitbreidings onveranderd bly. Ná 'n verkeerde antwoord word die vraag binne dieselfde pop-up vervang. Indien verifikasie voor die stuur van die sakaanvraag nodig is, roep `reqCap` of `streamCap` aan.
- Verskeie aanvrae open hul pop-ups een ná die ander, en elk dien sy eie antwoord in. Wanneer die pop-up gesluit word, eindig die ooreenstemmende aanvraag met `AbortError`. Voer `unset()` uit voordat jy na 'n ander webwerf oorskakel om die pop-up te sluit, die tou te kanselleer en die konfigurasie af te meld.
