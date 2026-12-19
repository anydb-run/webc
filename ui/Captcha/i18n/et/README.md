# Valgusjoonte valikukontroll

Vajutage ülaltoodud juhiste kohaselt järjest kolme kuju liikuvates tähtedevahelistes pilvedes. Juba märgitud numbritele vajutades saab selle ja järgnevad vajutused tagasi võtta; uue ülesande saamiseks vajutage värskendusklahvi.

Käivitage `webc add Captcha` komponendi installimiseks ning edastage tagasiside kaudu ülesanne ja kontrollitulemus. Kui kasutate [hix](https://crates.io/crates/hix) tagaotsa, käivitage otse `webc add Captcha.hix`. Vt [kontrolli integreerimine](https://webc.site/zh/ui/Captcha.hix).

## Vaikimisi integreerimine

Pärast kogu saidi päringute alustamist [api](https://webc.site/zh/ui/api) abil laeb `Captcha.hix/default.js` automaatselt ülesande, avab [Box](https://webc.site/zh/ui/Box) ja proovib vastusega algset päringut uuesti. Lehel ei pea enam hüpikakent looma ega esitamisfunktsiooni registreerima.

## Sõltumatu integreerimine

Nii ülesande hankimine kui ka esitamine on kohustuslikud; iga kontroll algustatakse eraldi.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Ülesande hankimise ja kontrolli tagastusväärtused

Mõlemad tagasisidefunktsioonid võivad tagastada otse massiivi või tagastada asünkroonselt sama massiivi. Konstandid imporditakse failist `./ui/Captcha/_.js`.

- `load(signal)` tagastab ülesande vormis `[seed, round_li, width, height]`. `seed` on ülesande identifikator, mis esitamisel tagastatakse muutumatul kujul; laius ja kõrgus põhinevad algse pildi pikslitel.
- `round_li` iga voor sisaldab vormi `[kind, hint_li, image]`. Valikuülesande `kind` on `KIND_ICON` (number 1). `hint_li` sisaldab SVG Blob-e vajutuste järjekorras ning vajutuste arv on `hint_li.length`. `image` on animeeritud WebP Blob.
- `submit(seed, click_li, signal)` võtab vastu voorude kaupa ühendatud algse pildi koordinaadid `[[x, y], ...]`. Õnnestumise korral tagastatakse `[PASS]`. Vale vastuse korral tagastatakse `[RETRY]`, mil komponent käivitab uuesti `load`-i; kui tagastatakse `[RETRY, next]`, kuvatakse otse järgmine ülesanne. `next` on sama vorminguga nagu `load` tagastus.
- Päringu tõrke korral visatakse viga; endiselt kinnitatud komponent ootab 3 sekundit ja laeb seejärel uue ülesande. Mõlemad tagasisidefunktsioonid saavad `AbortSignal`-i ning komponenti eemaldamisel katkestatakse käimasolev päring.

## Kinnitamine ja hüpikaken

- `mount(dom, onDone?, challenge?)` tagastab eemaldamisfunktsiooni. Pärast kinnitamist kutsutakse esile `onDone()`.
- `open(signal?, challenge?, dom?)` avab sidustatud hüpikakna; edukalt kinnitamise korral tagastab `true`, sulgemise või katkestamise korral `false`. Võimalik on edastada juba olemasolev ülesanne ja määratud hüpikakna konteiner.
- Sisemiseks kasutamiseks kasutage `const unmount = mount(dom, onDone)` ja lehel lahkudes kutsuge esile `unmount()`.
- Sisemiseks kasutamiseks võib kasutada ka vaikimisi eksporti `Captcha(dom, load, submit, onDone?, challenge?)`, edastades ülesande hankimise ja esitamise funktsioonid samuti positsiooni järgi.
- Dekodeeritud `challenge` edastamine võimaldab esimese ülesande hankimise vahele jätta.

## Kohalik demo

Demo laeb staatilised failid saidi `/captcha/` kaustast ja käivitab Web Worker'is serveriga jagatud Rusti koodi. Paigutus, osakeste joonistamine, animatsiooni WebP-kodeerimine ja klõpsude kontrollimine toimuvad kõik brauseris, ilma et oleks vaja äriinterfeise ühendada.

Sissepõimitatud vaade ja hüpikaken hoiavad mõlemad oma praegust ülesannet. Uuendamine asendab vana ülesande, valevastus või aegumine genereerib uue. Hüpikakna sulgemine või komponendi eemaldamine lõpetab vastava Workeri.

Demo uuendamisel käivitage kauses `captcha_verify` skriptid `./wasm.sh` ja `bun tests/wasm.js`, seejärel kopeerige kaustast `npm/` failid `captcha_verify.js` ja `captcha_verify_bg.wasm` mõlemad üle selle saidi kausta `public/captcha/`.

Tegeliku integreerimise korral genereerib server ülesanded ja valideerib vastuseid; brauser esitab saadud animatsiooni otse. Komponent teisendab koordinaadid ainult ülesannepildi piiride alusel tagasi algpildisse – skaleerimine või reaside jagunemine ei arvesta vihjetribi klõpsuasukohta.
