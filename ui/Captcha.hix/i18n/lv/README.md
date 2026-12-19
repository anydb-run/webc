# hix pieprasījumiem integrēta verifikācijas koda piekļuve

[hix](https://crates.io/crates/hix) Rust backendā verifikācijas koda pieprasījumus apstrādā [hix_captcha](https://crates.io/crates/hix_captcha), bet jautājumu ģenerēšanai un pārbaudei izmanto [captcha_verify](https://crates.io/crates/captcha_verify). Frontendā izpildot `webc add Captcha.hix`, vienlaikus tiek instalēts verifikācijas koda komponents un nepieciešamās tīkla atkarības.

## Lokāla demonstrācija

Hix repozitorijas `demo` direktorijā izpildiet `./build.sh`, pēc tam palaidiet `PORT=18762 ./target/debug/hix_demo`. Šīs lapas interaktīvā demonstrācija ar `POST /captcha` iegūst reālu jautājumu un parāda attēla izmēru un WebP faila lielumu. Pēc visu punktu izvēlēšanās tiek izsaukts `todo.verify`, ko pārbauda Rust. Pie nepareizas atbildes tiek saņemts jauns jautājums, bet uzdevumu saraksta dati paliek nemainīti.

Ja vēlaties to izmēģināt tikai pārlūkā, atveriet [Captcha](https://webc.site/zh/ui/Captcha) bezsaistes demonstrāciju.

## Visas vietnes noklusējuma konfigurācija

Pēc `webc add api` izpildes izsauciet [init(url)](https://webc.site/zh/ui/api). Failā `ui/Captcha.hix/default.js` verifikācijas koda uznirstošais logs jau ir piesaistīts. Tas atbild tikai par jautājuma iegūšanas funkcijas konfigurēšanu; atbildi adapteris nosūta atpakaļ sākotnējam RPC.

Verifikācijai nepieciešamie pieprasījumi tiek sakārtoti rindā. N uznirstošais logs ar verifikācijas koda komponentu tiek atvērts tikai tad, kad pienāk kārtā pašreizējam pieprasījumam; šajā laikā tiek parādīts `Load`. Atceļot pieprasījumu vai atreģistrējot vietni, novecojušais verifikācijas kods netiek piesaistīts.

## Verifikācijas koda aktivizēšana atsevišķi

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Pašrocīga jautājuma iegūšana

Rediģējiet `ui/Captcha.hix/default.js`. `init(fetchChallenge)` reģistrē jautājuma iegūšanas funkciju un atgriež atreģistrēšanas funkciju. Noklusējuma `load(signal)` saņem `AbortSignal` un atgriež `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Gaismas strāvas punktu izvēle

Noklusējumā katram jautājumam tiek atskaņots viens cikls. Komponents tieši nodod servera atgriezto animēto WebP pārlūkprogrammai, secīgi parādot trīs norādes ikonas. Kad lietotājs ir izvēlējies visus punktus, adapteris kodē jautājuma identifikatoru un koordinātas kā atbildi un atkārtoti izsauc pašreizējo funkciju. Nomainot jautājumu, tiek atbrīvotas iepriekšējās animācijas un norādes attēla pagaidu atmiņas adreses.

## Jautājuma iegūšanas un nosūtīšanas rezultāti

- `POST /captcha` atbildes saturs ir hix binārais jautājums. Adapteris to dekodē kā `[seed, round_li, width, height]` un nodod [Captcha](https://webc.site/zh/ui/Captcha). Ja pieprasījums neizdodas, tiek izraisīta kļūda.
- `send(answer)` ar kodēto atbildi atkārtoti izsauc sākotnējo RPC. Ja verifikācijas kods tiek prasīts atkal, tiek atgriezti jautājuma baiti; tukšs baitu masīvs norāda, ka jautājums jāiegūst no jauna. `true` nozīmē, ka verifikācijas koda process ir pabeigts, un sākotnējā RPC darbības rezultātu vai kļūdu joprojām saņem sākotnējais izsaukējs.
- Parastu vai straumēšanas pieprasījumu pirmajā kadrā, saņemot `STATE_CAPTCHA`, uznirstošais logs tiek atvērts automātiski. Ja jautājums jau ir pieejams, tas tiek parādīts uzreiz; `POST https://api.example.com/v1/captcha` tiek izsaukts tikai tad, ja jautājuma nav vai tiek noklikšķināta atjaunināšanas poga.
- Klients atsevišķi atkārtoti izsauc sākotnējo funkciju un ieraksta atbildi pieprasījuma ķermeņa laukā `extra_li` ar tipu `EXTRA_CAPTCHA_ANSWER`. Atbildi izmanto tieši binārā veidā, pārējās paplašinājuma daļas paliek nemainīgas. Pie nepareizas atbildes tajā pašā uznirstošajā logā tiek parādīts cits jautājums. Ja pirms darbības pieprasījuma nosūtīšanas nepieciešama verifikācija, izsauciet `reqCap` vai `streamCap`.
- Vairāki pieprasījumi secīgi atver uznirstošos logus, un katrs iesniedz savu atbildi. Aizverot uznirstošo logu, attiecīgais pieprasījums beidzas ar `AbortError`. Pirms vietnes maiņas izsauciet `unset()`, lai aizvērtu uznirstošo logu, atceltu rindu un atreģistrētu konfigurāciju.
