# Flytande lyspunkt CAPTCHA

Følg rekkjefølgja i tipsa ovanfor og klikk på dei tre forma i den flytande stjernetåka i den visa rekkjefølgja. Ved å klik

Kjør `webc add Captcha` for å installere komponenten, og lever inn spørsmål og valideringsresultat via callback-funksjonar. Når du brukar [hix](https://crates.io/crates/hix) som backend, køyr berre `webc add Captcha.hix`. Sjå [CAPTCHA-tilkopling](https://webc.site/zh/ui/Captcha.hix).

## Standardtilkopling

Etter at du har initialisert alle førespurnadar på heile nettsida med [api](https://webc.site/zh/ui/api), hentar `Captcha.hix/default.js` automatisk eit spørsmål, opnar [Box](https://webc.site/zh/ui/Box) og prøver den opphavlege førespurnaden på nytt med svaret. Sida treng ikkje lenger å opprette eit popup-vindauge eller registrere ein innsendingsfunksjon.

## Uavhengig tilkopling

Både henting av spørsmål og innsending er obligatoriske operasjonar, og kvar validering blir initialisert uavhengig.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Tilbakeverdiar ved henting og validering

Begge callback-funksjonane kan anten returnere ei array direkte eller asynkront returnere same array. Konstantane blir importerte frå `./ui/Captcha/_.js`.

- `load(signal)` returnerer eit spørsmål som `[seed, round_li, width, height]`. `seed` er identifikatoren for spørsmålet som blir sendt tilbake uendra ved innsending, medan breidda og høgdene svarar til pikslane i originalbiletet.
- I `round_li` er kvart rund `[kind, hint_li, image]`. For klikkvaloppgåver er `kind` lik `KIND_ICON` (nummer 1). `hint_li` inneheld SVG Blob-ar i klikkrekkjefølgje, og talet på klikk er `hint_li.length`. `image` er ein animert WebP Blob.
- `submit(seed, click_li, signal)` tek imot samla originalbiletkoordinatar etter runde, `[[x, y], ...]`. Ved bestått oppgåve returnerer ein `[PASS]`. Ved feil svar returnerer ein `[RETRY]`, og komponenten kallar på nytt `load`. Returnerer ein `[RETRY, next]`, blir neste oppgåve vist direkte. `next` har same returformat som `load`.
- Ved unntak i førespurnaden kastar ein ein feil. Montera komponentar tel ned i 3 sekundar før dei hentar ein ny oppgåve. Begge callback-ane tek imot ein `AbortSignal`, og ved avmontering blir den gjeldande førespurnaden avbroten.

## Montering og popup-vindauge

- `mount(dom, onDone?, challenge?)` returnerer ein avmonteringsfunksjon. Når oppgåva er bestått, blir `onDone()` kalla.
- `open(signal?, challenge?, dom?)` opnar det knytte popup-vindauget. Returnerer `true` ved bestått oppgåve og `false` ved lukking eller avbrot. Ein kan sende med ein eksisterande oppgåve og eit spesifisert containerelement for popup-vindauget.
- Ved innbygging bruk `const unmount = mount(dom, onDone)`, og kall `unmount()` når ein forlèt sida.
- Når ein berre treng innbygging, kan ein òg bruke standardutporten `Captcha(dom, load, submit, onDone?, challenge?)`, der hente- og innsendingsfunksjonane overførast posisjonsbasert på same måte.
- Ved å sende med ein allereie dekoda `challenge` kan ein hoppe over den første oppgåvehentinga.

## Lokal demonstrasjon

Demonstrasjonen lastar statiske filer frå katalogen `/captcha/` på nettstaden, og køyrer Rust-kode som er felles med tenarsida i ein Web Worker. Utforming, partikkelteikning, koding av animerte WebP-filar og validering av klikk blir alle utførte i nettlesaren, utan at det trengst tilkopling til forretningsgrensesnitt.

Innbygging og popup-vindauge har kvar sin gjeldande oppgåve. Oppdatering erstattar den gamle oppgåva, medan feil svar eller utløpt tid fører til at ei ny oppgåve blir generert. Lukking av popup-vindauget eller avmontering av komponenten avsluttar den tilhøyrande Worker-en.

Ved oppdatering av demonstrasjonen køyrer ein `./wasm.sh` og `bun tests/wasm.js` i katalogen `captcha_verify`, og kopierer `captcha_verify.js` og `captcha_verify_bg.wasm` frå `npm/` til `public/captcha/` på nettstaden.

Ved produksjonsbruk genererer tenaren oppgåver og validerer svar, medan nettlesaren spelar av den mottatte animasjonen direkte. Komponentaren omreknar berre originalbiletkoordinatar ut frå området til oppgåvebiletet. Skalering eller linjeskift medfører ikkje at hintlinjene blir rekna med i klikkposisjonane.
