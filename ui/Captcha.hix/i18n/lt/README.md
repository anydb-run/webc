# hix užklausoms pritaikytas patvirtinimo kodas

[hix](https://crates.io/crates/hix) Rusto serverio dalis patvirtinimo kodų užklausoms apdoroti naudoja [hix_captcha](https://crates.io/crates/hix_captcha), o klausimus generuoja ir tikrina per [captcha_verify](https://crates.io/crates/captcha_verify). Priekinioje dalyje paleidus `webc add Captcha.hix`, kartu įdiegiami patvirtinimo kodo komponentas ir tinklo priklausomybės.

## Vietinė demonstracija

„Hix" saugyklos kataloge `demo` paleiskite `./build.sh`, o tada `PORT=18762 ./target/debug/hix_demo`. Šio puslapio interaktyviojoje demonstracijoje realus klausimas gaunamas atliekant `POST /captcha`, taip pat rodomas paveikslėlio dydis ir WebP failo dydis. Visus taškus pažymėjus, iškviečiamas `todo.verify`, o Rusto dalis atlieka patikrą. Pasirinkus neteisingą atsakymą pateikiamas naujas klausimas, o neatliktų užduočių duomenys išlieka.

Jei norite tiesiog išbandyti naršyklėje, atidarykite neprisijungus veikiančią [Captcha](https://webc.site/zh/ui/Captcha) demonstraciją.

## Numatytosios svetainės konfigūracija

Paleidus `webc add api`, iškviečiama [init(url)](https://webc.site/zh/ui/api). Failas `ui/Captcha.hix/default.js` jau susietas su patvirtinimo kodo iššokančiuoju langu. Jis tik konfigūruoja klausimo gavimo funkciją, o atsakymą adapteris perduoda atgal į pradinį RPC.

Patvirtinimo reikalaujančios užklausos eilinamos nuosekliai. Iššokantysis langas ir patvirtinimo kodo komponentas įkeliami tik atėjus eilės momentui, tuo metu rodomas `Load`. Atšaukus užklausą arba atsisakius svetainės, nebeveikiamas patvirtinimo kodas neprisijungiamas.

## Atskiras patvirtinimo kodo įjungimas

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Savarankiškas klausimo gavimas

Redaguokite `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registruoja klausimo gavimo funkciją ir grąžina atšaukimo funkciją. Numatytoji `load(signal)` priima `AbortSignal` ir grąžina `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Švytintys taškai

Numatytasis režimas – vienas bandymas kiekvienam klausimui. Komponentas tiesiogiai perduoda serverio grąžintą animuotą WebP naršyklei, kuri nuosekliai rodo tris patarimų piktogramas. Vartotojui pažymėjus visus taškus, adapteris užkoduoja klausimo identifikatorių ir pradinio paveikslėlio koordinates kaip atsakymą bei pakartoja dabartinį iškvietimą. Pakeitus klausimą, ankstesnio animuoto paveikslėlio ir patarimų paveikslėlio laikinosios nuorodos atleidžiamos.

## Klausimo gavimo ir pateikimo rezultatai

- `POST /captcha` atsako kūnas yra hix binarinis klausimas. Adapteris jį dekoduoja į `[seed, round_li, width, height]` ir perduoda [Captcha](https://webc.site/zh/ui/Captcha). Užklausiai nepavykus, išmetama klaida.
- `send(answer)` pakartoja pradinį RPC naudodamas užkoduotą atsakymą. Vėl susidūrus su patvirtinimo kodu grąžinami klausimo baitai, o tuščias baitų masyvas reiškia, kad reikia gauti naują klausimą. Grąžinus `true`, patvirtinimo kodo procesas baigiamas, o pradinio RPC veiklos rezultatą arba klaidą vis tiek gauna pradinis iškvietėjas.
- Įprastos arba srautinės užklausos pirmajam kadrui gavus `STATE_CAPTCHA`, automatiškai atidaromas iššokantysis langas. Jei klausimas jau yra, jis rodomas iškart; naujas klausimas iš `POST https://api.example.com/v1/captcha` gaunamas tik tada, kai jo trūksta arba paspaudžiama atnaujinti.
- Klientas savarankiškai pakartoja pradinį iškvietimą ir įrašo atsakymą į užklausos kūno lauką `extra_li` su tipu `EXTRA_CAPTCHA_ANSWER`. Atsakymas perduodamas tiesiogiai kaip binariniai duomenys, o kitos papildomos informacijos dalys paliekamos nepakeistos. Pasirinkus neteisingą atsakymą, tame pačiame iššokančiajame lange pakeičiamas klausimas. Jei veiklos užklausa turi būti patvirtinta prieš siunčiant, iškviečiami `reqCap` arba `streamCap`.
- Kelioms užklausoms iššokantieji langai atidaromi nuosekliai, o kiekviena pateikia savo atsakymą. Uždarius iššokantįjį langą, atitinkama užklausa baigiasi klaida `AbortError`. Prieš perjungiant svetainę iškvieskite `unset()`, kad uždarytumėte iššokantįjį langą, nutrauktumėte eilę ir atšauktumėte konfigūraciją.
