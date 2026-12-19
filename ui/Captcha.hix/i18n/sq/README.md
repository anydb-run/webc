# Për të integruar kodin e verifikimit në kërkesat hix

Pjesa e pasme në Rust e [hix](https://crates.io/crates/hix) përdor [hix_captcha](https://crates.io/crates/hix_captcha) për të trajtuar kërkesat e kodeve të verifikimit, ndërsa [captcha_verify](https://crates.io/crates/captcha_verify) përdoret për të krijuar dhe kontrolluar pyetjet. Në frontend, ekzekutimi i `webc add Captcha.hix` do të instalojë njëkohësisht komponentin e kodit të verifikimit dhe varësitë e rrjetit.

## Demonstrim lokal

Në direktorin `demo` të repozitorit Hix, ekzekutoni `./build.sh` dhe më pas `PORT=18762 ./target/debug/hix_demo`. Demonstrimi ndërveprues i kësaj faqeje përdor `POST /captcha` për të marrë pyetje reale, duke shfaqur përmasat e figurës së pyetjes dhe madhësinë e saj në WebP. Pas plotësimit, thirret `todo.verify` për verifikim nga Rust. Nëse përgjigjja është e gabuar, merrni një pyetje të re; të dhënat e detyrave mbeten të pandryshuara.

Nëse dëshironi vetëm ta eksperimentoni brenda shfletuesit, hapni demonstrimin jashtë linje të [Captcha](https://webc.site/zh/ui/Captcha).

## Konfigurimi parazgjedhës për të gjithë faqen

Pasi të ekzekutoni `webc add api`, thirrni [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` është lidhur tashmë me dritaren pop-up të kodit të verifikimit. Ajo përgjigjet vetëm për konfigurimin e funksionit të marrjes së pyetjeve; përgjigjet kthehen te RPC-ja origjinale përmes adapterit.

Kërkesat që kërkojnë verifikim radhiten njëra pas tjetrës. Dritarja pop-up hapet dhe komponenti i kodit të verifikimit ngarkohet vetëm kur të vijë radha e kërkesës aktuale; gjatë kësaj periudhe shfaqet `Load`. Pas anulimit të kërkesës ose çregjistrimit të faqes, kodi i verifikimit i pavlefshëm nuk instalohet.

## Aktivizimi i veçantë i kodit të verifikimit

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Përshtatja e marrjes së pyetjeve

Redaktoni `ui/Captcha.hix/default.js`. `init(fetchChallenge)` regjistron funksionin e marrjes së pyetjeve dhe kthen funksionin e çregjistrimit. `load(signal)` parazgjedhës merr një `AbortSignal` dhe kthen një `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Përzgjedhja me pikësim rrjedhës

Në mënyrë parazgjedhëse, çdo pyetje ka një cikël. Komponenti ia dorëzon drejtpërdrejt shfletuesit animacionin WebP të kthyer nga serveri, i cili shfaq me radhë tre ikona udhëzuese. Pasi përdoruesi i plotëson të gjitha, adapteri i kodon identifikuesin e pyetjes dhe koordinatat e figurës origjinale si përgjigje dhe riprovon thirrjen aktuale. Ndryshimi i pyetjes lirohet adresat e përkohshme të animacionit dhe figurave udhëzuese më parë.

## Rezultatet e marrjes dhe dorëzimit të pyetjeve

- Trupi i përgjigjes së `POST /captcha` është pyetja në format binar të hix. Adapteri e dekodon në `[seed, round_li, width, height]` dhe ia dorëzon [Captcha](https://webc.site/zh/ui/Captcha). Nëse kërkesa dështon, hidhet një gabim.
- `send(answer)` riprovon RPC-në origjinale duke përdorur përgjigjen e koduar. Kur haset përsëri një kod verifikimi, kthehen bajtet e pyetjes; një shtesë bajtesh bosh tregon se duhet marrë një pyetje e re. Kthimi i `true` tregon se procesi i kodit të verifikimit ka përfunduar; rezultati i biznesit ose gabimi i RPC-së origjinale pritet ende nga thirrësi origjinal.
- Kur kuadri i parë i një kërkese të zakonshme ose rrjedhëse merr `STATE_CAPTCHA`, dritarja pop-up hapet automatikisht. Nëse ka tashmë një pyetje, ajo shfaqet menjëherë; kërkesa `POST https://api.example.com/v1/captcha` bëhet vetëm kur mungon pyetja ose kur klikohet rifreskimi.
- Klienti riprovon veçmas thirrjen origjinale dhe e shkruan përgjigjen në `extra_li` të trupit të kërkesës, me llojin `EXTRA_CAPTCHA_ANSWER`. Përgjigjja përdoret drejtpërdrejt në format binar; zgjerimet e tjera mbeten të pandryshuara. Pas një përgjigjeje të gabuar, pyetja ndryshon brenda së njëjtës dritare pop-up. Kur verifikimi duhet të kryhet para dërgimit të kërkesës së biznesit, thirrni `reqCap` ose `streamCap`.
- Shumë kërkesa hapin dritaret pop-up njëra pas tjetrës dhe secila dërgon përgjigjen e vet. Kur dritarja pop-up mbyllet, kërkesa përkatëse përfundon me `AbortError`. Para kalimit në një faqe tjetër, thirrni `unset()` për të mbyllur dritaren pop-up, për të anuluar radhën dhe për të çregjistruar konfigurimin.
