# Lysende klikcaptcha

Klik på de tre figurer i den flydende nebulosa i den rækkefølge, der angives ovenfor. Klik på et markeret tal for at fortryde det pågældende klik og alle efterfølgende klik. Klik på genopfriskningsknappen for at skifte opgave.

Kør `webc add Captcha` for at installere komponenten. Opgaven og valideringsresultatet leveres via callbacks. Når du bruger [hix](https://crates.io/crates/hix) som backend, skal du blot køre `webc add Captcha.hix`. Se [Captcha-integration](https://webc.site/zh/ui/Captcha.hix).

## Standardintegration

Efter at have initialiseret alle forespørgsler på webstedet med [api](https://webc.site/zh/ui/api) henter `Captcha.hix/default.js` automatisk en opgave, åbner [Box](https://webc.site/zh/ui/Box) og genforsøger den oprindelige forespørgsel med svaret. Siden behøver ikke længere at oprette et popup-vindue eller registrere en indsendelsesfunktion.

## Uafhængig integration

Både henting af opgaven og indsendelse er obligatoriske, og hver validering initialiseres uafhængigt.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Returværdier fra henting og validering

Begge callbacks kan enten returnere en array direkte eller asynkront returnere den samme array. Konstanter importeres fra `./ui/Captcha/_.js`.

- `load(signal)` returnerer en opgave som `[seed, round_li, width, height]`. `seed` er opgaveidentifikatoren, der returneres uændret ved indsendelse. Bredde og højde angives i billedets oprindelige pixels.
- Hver runde i `round_li` er `[kind, hint_li, image]`. For en klikopgave er `kind` lig med `KIND_ICON` (nr. 1). `hint_li` indeholder SVG Blob'er i klikrækkefølgen, og antallet af klik svarer til `hint_li.length`. `image` er en animeret WebP Blob.
- `submit(seed, click_li, signal)` modtager de oprindelige billedkoordinater samlet pr. runde som `[[x, y], ...]`. Returnér `[PASS]` ved bestået validering. Returneres `[RETRY]` ved et forkert svar, genkalder komponenten `load`. Returneres `[RETRY, next]`, vises næste opgave direkte. `next` har samme format som `load`'s returværdi.
- Ved en undtagelse i forespørgslen udløses en fejl, og en komponent, der stadig er monteret, henter en ny opgave efter en nedtælling på 3 sekunder. Begge callbacks modtager en `AbortSignal`, som afbryder den aktuelle forespørgsel ved afinstallering.

## Montering og popup-vindue

- `mount(dom, onDone?, challenge?)` returnerer en afinstallationsfunktion. Når valideringen er gennemført, kaldes `onDone()`.
- `open(signal?, challenge?, dom?)` åbner det tilknyttede popup-vindue. Returnerer `true`, når valideringen er bestået, og `false`, hvis vinduet lukkes eller afbrydes. Du kan overføre en eksisterende opgave og en angivet container til popup-vinduet.
- Ved indlejring bruges `const unmount = mount(dom, onDone)`. Når brugeren forlader siden, kaldes `unmount()`.
- Når komponenten kun skal indlejres, kan du også bruge standardudførslen `Captcha(dom, load, submit, onDone?, challenge?)`, hvor hente- og indsendelsesfunktionerne overføres i den angivne rækkefølge.
- Ved at indsende en allerede dekodet `challenge` kan den første opgavehenting udelades.

## Lokal demonstrering

Demonstreringen indlæser statiske filer fra webstedets `/captcha/`-mappe og kører den Rust-kode, der deles med serveren, i en Web Worker. Layout, partikeltegning, animeret WebP-kodning og klikvalidering udføres alle i browseren uden at skulle forbinde til forretnings-API'et.

Indlejring og popup-vindue gemmer hver især den aktuelle opgave. En opdatering erstatter den gamle opgave, mens et forkert svar eller udløb genererer en ny. Lukning af popup-vinduet eller afinstallation af komponenten afslutter den tilhørende Worker.

Ved opdatering af demonstreringen: kør `./wasm.sh` og `bun tests/wasm.js` i `captcha_verify`-mappen, og kopiér `captcha_verify.js` og `captcha_verify_bg.wasm` fra `npm/` sammen til webstedets `public/captcha/`.

Ved officiel integration genererer serveren opgaven og validerer svaret, mens browseren afspiller den modtagne animation direkte. Komponenten konverterer kun koordinaterne i originalbilledet ud fra opgavebilledets område; skalering eller linjeskift medregner ikke tipstriben i klikpositionen.
