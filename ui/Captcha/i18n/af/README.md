# Liggaam-puntkies-verifikasiekode

Klik volgens die instruksies hierbo in die volgorde aangedui op drie vorme binne die vloeiende sterrestelsel. Klik op ’n gemerkte nommer om dié en alle daaropvolgende klikke te kanselleer, en klik op die vernuwingsknoppie om ’n nuwe vraag te kry.

Voer `webc add Captcha` uit om die komponent te installeer en verskaf die vraag en verifikasieresultate deur middel van terugroepe. Wanneer die [hix](https://crates.io/crates/hix)-agtergrondstelsel gebruik word, voer eenvoudig `webc add Captcha.hix` uit. Sien [Verifikasiekode-integrasie](https://webc.site/zh/ui/Captcha.hix).

## Standaardintegrasie

Nadat u [api](https://webc.site/zh/ui/api) gebruik het om versoekings vir die hele webwerf te initialiseer, sal `Captcha.hix/default.js` outomaties ’n vraag laai, [Box](https://webc.site/zh/ui/Box) oopmaak en die oorspronklike versoek met die antwoord probeer. Die bladsy hoef nie meer ’n pop-up te skep of ’n indieningsfunksie te registreer nie.

## Onafhanklike integrasie

Sowel die laai as die indiening van ’n vraag is verpligtend, en elke verifikasie word onafhanklik geïnisialiseer.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Terugwaardes van die laai- en verifikasieproses

Albei terugroepe kan direk ’n array teruggee of asynkron dieselfde array teruggee. Konstantes word vanuit `./ui/Captcha/_.js` ingevoer.

- `load(signal)` gee ’n vraag as `[seed, round_li, width, height]` terug. `seed` is die vraagidentifiseerder wat tydens indiening ongewysig terugbesorg word, terwyl die breedte en hoogte die oorspronklike beeld se piksels gebruik.
- Elke ronde in `round_li` is `[kind, hint_li, image]`. Die `kind` van die puntkiesvraag is `KIND_ICON` (nommer 1). `hint_li` bevat SVG-Blobs in die volgorde waarin hulle geklik is, en die aantal klikke is `hint_li.length`. `image` is die geanimeerde WebP-Blob.
- `submit(seed, click_li, signal)` ontvang die oorspronklike beeldkoördinate, saamgevoeg per ronde, as `[[x, y], ...]`. Gee `[PASS]` terug wanneer die verifikasie slaag. Wanneer `[RETRY]` na ’n verkeerde antwoord teruggegee word, roep die komponent `load` weer aan. Wanneer `[RETRY, next]` teruggegee word, word die volgende vraag direk vertoon. `next` het dieselfde formaat as die terugwaarde van `load`.
- Wanneer ’n versoek misluk, word ’n fout gegenereer. ’n Komponent wat steeds gemonteer is, wag 3 sekondes voordat dit ’n nuwe vraag laai. Albei terugroepe ontvang ’n `AbortSignal` en kanselleer die huidige versoek wanneer die komponent ontmonteer word.

## Montering en pop-ups

- `mount(dom, onDone?, challenge?)` gee ’n ontmonteerfunksie terug. Nadat die operasie voltooi is, word `onDone()` aangeroep.
- `open(signal?, challenge?, dom?)` maak die gekoppelde pop-up oop. Dit gee `true` terug nadat dit suksesvol oopgemaak is, en `false` nadat dit gesluit of gekanselleer is. U kan reeds beskikbare vrae en ’n spesifieke pop-uphouer deurgee.
- Vir ingebedde gebruik, gebruik `const unmount = mount(dom, onDone)` en roep `unmount()` aan wanneer die bladsy verlaat word.
- Vir slegs ingebedde gebruik kan u ook die standaarduitvoer `Captcha(dom, load, submit, onDone?, challenge?)` gebruik, waar die laai- en indieningsfunksies steeds volgens hul posisie deurgegee word.
- Deur ’n reeds ontsleutelde `challenge` deur te gee, kan die eerste laai van ’n vraag oorgeslaan word.

## Plaaslike demonstrasie

Die demonstrasie laai statiese lêers vanaf die webwerf se `/captcha/`-gids en voer die Rust-kode wat met die bediener gedeel word, binne ’n Web Worker uit. Die uitleg, deeltjieteken, enkodering van die geanimeerde WebP en die klikverifikasie word alles in die blaaier uitgevoer, sonder dat enige integrasie met die besigheids-API nodig is.

Die ingebedde weergawe en die pop-up hou elk hul eie huidige vraag. ’n Verversing vervang die ou vraag, terwyl ’n verkeerde of vervalde antwoord ’n nuwe vraag genereer. Wanneer die pop-up gesluit of die komponent ontmonteer word, word die ooreenstemmende Worker beëindig.

Om die demonstrasie by te werk, voer `./wasm.sh` en `bun tests/wasm.js` in die `captcha_verify`-gids uit, en kopieer sowel `captcha_verify.js` as `captcha_verify_bg.wasm` uit `npm/` na die webwerf se `public/captcha/`-gids.

Wanneer dit amptelik geïntegreer word, genereer die bediener die vraag en die verifikasie-antwoord, en speel die blaaier die ontvangsgeanimeerde beeld direk af. Die komponent bereken slegs die oorspronklike beeldkoördinate op grond van die vraagbeeld se gebied; opskeiling of reëlomskakeling sluit nie die aanduiingsbalk by die klikposisie in nie.
