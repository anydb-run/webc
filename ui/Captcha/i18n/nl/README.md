# Lichtstroom-keuzecaptcha

Klik volgens de volgorde in de instructies hierboven achtereenvolgens op drie vormen in de bewegende nevel. Door op een gemarkeerd nummer te klikken, maak je die klik en alle daaropvolgende klikken ongedaan. Klik op de vernieuwknop om een nieuwe vraag te krijgen.

Voer `webc add Captcha` uit om de component te installeren en lever via een callback de vraag en het verificatieresultaat. Wanneer je de [hix](https://crates.io/crates/hix)-backend gebruikt, voer dan direct `webc add Captcha.hix` uit. Zie [Captcha-integratie](https://webc.site/zh/ui/Captcha.hix).

## Standaardintegratie

Nadat je met [api](https://webc.site/zh/ui/api) de verzoeken voor de hele site hebt geïnitialiseerd, haalt `Captcha.hix/default.js` automatisch een vraag op, opent [Box](https://webc.site/zh/ui/Box) en probeert het oorspronkelijke verzoek opnieuw met het antwoord. De pagina hoeft geen pop-upvenster meer te maken of een verzendfunctie te registreren.

## Onafhankelijke integratie

Zowel het ophalen van een vraag als het verzenden ervan zijn verplichte handelingen. Elke verificatie wordt onafhankelijk geïnitialiseerd.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Terugwaarden van het ophalen en verifiëren

Beide callbacks kunnen direct een array retourneren of asynchroon dezelfde array retourneren. Importeer de constanten vanuit `./ui/Captcha/_.js`.

- `load(signal)` retourneert een vraag als `[seed, round_li, width, height]`. `seed` is de vraag-ID die bij het verzenden ongewijzigd wordt teruggestuurd; de breedte en hoogte zijn gebaseerd op de pixels van de oorspronkelijke afbeelding.
- Elke ronde in `round_li` heeft de vorm `[kind, hint_li, image]`. De `kind` van de keuzevraag is `KIND_ICON` (nummer 1). `hint_li` bevat SVG-blobs in de volgorde waarin ze zijn aangeklikt; het aantal klikken is `hint_li.length`. `image` is een geanimeerde WebP-blob.
- `submit(seed, click_li, signal)` ontvangt de per ronde samengevoegde coördinaten op de oorspronkelijke afbeelding als `[[x, y], ...]`. Retourneer `[PASS]` bij een correct antwoord. Retourneer bij een foutief antwoord `[RETRY]`, waarna de component `load` opnieuw aanroept. Retourneer `[RETRY, next]` om direct de volgende vraag te tonen. `next` heeft hetzelfde retourformaat als `load`.
- Bij een verzoekfout wordt een uitzondering gegenereerd. Een nog gemounte component telt 3 seconden aftellen voordat hij een nieuwe vraag ophaalt. Beide callbacks ontvangen een `AbortSignal` en breken het lopende verzoek af wanneer de component wordt verwijderd.

## Mounten en pop-upvensters

- `mount(dom, onDone?, challenge?)` retourneert een verwijderingsfunctie. Nadat de verificatie is geslaagd, wordt `onDone()` aangeroepen.
- `open(signal?, challenge?, dom?)` opent een gekoppeld pop-upvenster. Retourneert `true` bij een geslaagde verificatie en `false` bij sluiten of afbreken. Je kunt een bestaande vraag en een specifieke container voor het pop-upvenster meegeven.
- Voor ingebouwde weergave gebruik je `const unmount = mount(dom, onDone)` en roep je bij het verlaten van de pagina `unmount()` aan.
- Als je alleen ingebouwde weergave wilt, kun je ook de standaardexport `Captcha(dom, load, submit, onDone?, challenge?)` gebruiken. Geef de ophaalfunctie en de verzendfunctie hier eveneens op de juiste positie door.
- Door een reeds gedecodeerde `challenge` mee te geven, kun je het eerste ophalen van een vraag overslaan.

## Lokale demonstratie

De demonstratie laadt statische bestanden vanuit de map `/captcha/` van de site en voert in een Web Worker dezelfde Rust-code uit als de server. De lay-out, het tekenen van de deeltjes, de codering van de geanimeerde WebP en de verificatie van de klikken vinden allemaal in de browser plaats, zonder dat een bedrijfsinterface nodig is.

Zowel de ingebouwde weergave als het pop-upvenster houden elk hun eigen huidige vraag bij. Vernieuwen vervangt de oude vraag; een foutief antwoord of een verlopen vraag genereert een nieuwe. Het sluiten van het pop-upvenster of het verwijderen van de component beëindigt de bijbehorende Worker.

Om de demonstratie bij te werken, voer je in de map `captcha_verify` de commando's `./wasm.sh` en `bun tests/wasm.js` uit. Kopieer vervolgens `captcha_verify.js` en `captcha_verify_bg.wasm` uit `npm/` tegelijk naar `public/captcha/` op je site.

Bij een productie-integratie genereert de server de vraag en het verificatieantwoord. De browser speelt de ontvangen animatie direct af. De component rekent alleen de coördinaten op de oorspronkelijke afbeelding om op basis van het vraaggebied; schalen of regelafbreken zorgt er niet voor dat de instructiestrip wordt meegerekend bij de klikpositie.
