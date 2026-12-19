# Plūstošās gaismas klikšķu verifikācijas kods

Sekojot augšpusē norādītajai secībai, plūstošajā miglājā pēc kārtas noklikšķiniet uz trim figūrām. Noklikšķinot uz atzīmēta skaitļa, tiek atcelta šī un visi turpmākie klikšķi; noklikšķinot uz atjaunošanas pogas, tiek nomainīts uzdevums.

Izpildiet `webc add Captcha`, lai instalētu komponentu, un ar atpakaļsaisti nodrošiniet uzdevumu un validācijas rezultātu. Izmantojot [hix](https://crates.io/crates/hix) backendu, tieši izpildiet `webc add Captcha.hix`; skatiet [Verifikācijas koda pieslēgšana](https://webc.site/zh/ui/Captcha.hix).

## Pieslēgšana pēc noklusējuma

Pēc visu vietnes pieprasījumu inicializēšanas ar [api](https://webc.site/zh/ui/api) fails `Captcha.hix/default.js` automātiski iegūs uzdevumu, atvērs [Box](https://webc.site/zh/ui/Box) un ar atbildi atkārtoti izpildīs sākotnējo pieprasījumu. Lapā vairs nav jāizveido uznirstošais logs vai jāreģistrē nosūtīšanas funkcija.

## Neatkarīga pieslēgšana

Uzdevuma iegūšana un nosūtīšana ir obligātas darbības; katra validācija tiek inicializēta neatkarīgi.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Uzdevuma iegūšanas un validācijas atgriežamās vērtības

Abas atpakaļsaistes var tieši atgriezt masīvu vai asinhroni atgriezt tādu pašu masīvu. Konstantes tiek importētas no `./ui/Captcha/_.js`.

- `load(signal)` atgriež vienu uzdevumu `[seed, round_li, width, height]`. `seed` ir uzdevuma identifikators, kas nosūt
- Katrā `round_li` kārtā ir `[kind, hint_li, image]`. Klikšķināšanas tipa jautājuma `kind` ir `KIND_ICON` (numurs 1). `hint_li` ir pēc klikšķu secības sakārtoti SVG blobi, un klikšķu skaits ir `hint_li.length`. `image` ir animēts WebP blob.
- `submit(seed, click_li, signal)` saņem pēc kārtām apvienotās oriģinālās attēla koordinātas `[[x, y], ...]`. Sevišķi izietot atgriež `[PASS]`. Pie kļūdainas atbildes, atgriežot `[RETRY]`, komponents atkārtoti izsauc `load`; atgriežot `[RETRY, next]`, tieši tiek parādīts nākamais jautājums. `next` atgriešanas formāts ir tāds pats kā `load`.
- Pie pieprasījuma kļūdas tiek izmests kļūdas paziņojums, un joprojām piesaistītais komponents pēc 3 sekunžu atlikšanas mēģina iegūt nākamo jautājumu. Abi atgriezeniskie izsaukumi saņem `AbortSignal`; atinstalēšanas laikā pašreizējais pieprasījums tiek pārtraukts.

## Piesaiste un uznirstošais logs

- `mount(dom, onDone?, challenge?)` atgriež atinstalēšanas funkciju. Pēc sekmīgas atbildes tiek izsaukts `onDone()`.
- `open(signal?, challenge?, dom?)` atver iepriekš piesaistīto uznirstošo logu; pēc sekmīgas atbildes atgriež `true`, bet aizvēršanas vai pārtraukšanas gadījumā — `false`. Var norādīt jau esošu jautājumu un konkrētu uznirstošā loga konteineru.
- Iegultā lietojumā izmantojiet `const unmount = mount(dom, onDone)` un, pametot lapu, izsauciet `unmount()`.
- Ja nepieciešama tikai iegulšana, var izmantot arī noklusējuma eksportu `Captcha(dom, load, submit, onDone?, challenge?)`, kur funkcijas jautājuma iegūšanai un nosūtīšanai tiek ievadītas tādā pašā secībā.
- Ievadot jau atšifrētu `challenge`, var izlaist pirmo jautājuma iegūšanu.

## Lokālā demonstrācija

Demonstrācija ielādē statiskos failus no vietnes direktorijas `/captcha/` un Web Worker ietvaros izpilda ar serveri kopīgo Rust kodu. Izkārtojums, daļiņu zīmēšana, animēto WebP failu kodēšana un klikšķu pārbaude tiek veikta pārlūkprogrammā, tāpēc nav nepieciešams pieslēgties biznesa saskarnēm.

Iegultais un uznirstošais logs katrs glabā pašreizējo jautājumu. Atsvaidzinot lapu, vecais jautājums tiek aizstāts; pie nepareizas atbildes vai derīguma termiņa beigām tiek ģenerēts jauns jautājums. Aizverot uznirstošo logu vai atinstalējot komponentu, tiek pārtraukts attiecīgais Worker.

Atdzīvinot demonstrāciju, direktorijā `captcha_verify` izpildiet `./wasm.sh` un `bun tests/wasm.js`, pēc tam kopējiet `npm/` failus `captcha_verify.js` un `captcha_verify_bg.wasm` uz šīs vietnes direktoriju `public/captcha/`.

Oficiālā integrācijā serveris ģenerē jautājumus un pārbauda atbildes, bet pārlūkprogramma tieši atskaņo saņemto animāciju. Komponents tikai aprēķina oriģinālās attēla koordinātas atbilstoši jautājuma attēla apgabalam; mērogošana vai pāreja uz nākamo rindu norādes joslu neietver klikšķu pozīcijas aprēķinā.
