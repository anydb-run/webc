# Përzgjedhja e pikave CAPTCHA me fluks drite

Sip radhës së tregimeve më lart, klikoni me radhë tre forma në nebulozën lëvizëse. Klikimi mbi numrat e shënuar i anulo atë klikim dhe të gjitha klikimet pasuese; klikimi i butonit të rifreskimit ndërron pyetjen.

Ekzekutoni `webc add Captcha` për të instaluar komponentin; pyetja dhe rezultati i verifikimit sigurohen përmes funksioneve kthimthirrëse. Kur përdorni backend-in [hix](https://crates.io/crates/hix), ekzekutoni drejtpërdrejt `webc add Captcha.hix`; shihni [Integrimi i CAPTCHA-s](https://webc.site/zh/ui/Captcha.hix).

## Integrimi parazgjedhor

Pasi kërkesat për të gjithë faqen të inicializohen me [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` merr automatikisht pyetjen, hap [Box](https://webc.site/zh/ui/Box) dhe riprogon kërkesën fillestare me përgjigjen. Faqja nuk ka më nevojë të krijojë dritare pop-up ose të regjistrojë funksione dërgimi.

## Integrimi i pavarur

Si marrja e pyetjes, ashtu edhe dërgimi janë veprime të domosdoshme; çdo verifikim inicializohet në mënyrë të pavarur.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Vlerat e kthyera nga marrja e pyetjes dhe verifikimi

Të dyja funksionet kthimthirrëse mund të kthejnë drejtpërdrejt një vektor ose ta kthejnë atë asinkronisht me të njëjtën strukturë. Konstantet importohen nga `./ui/Captcha/_.js`.

- `load(signal)` kthen një pyetje `[seed, round_li, width, height]`. `seed` është identifikuesi i pyetjes, i cili kthehet i pandryshuar te dërgimi; gjerësia dhe lartësia përdorin pikselët e imazhit origjinal.
- `round_li` përmban për çdo raund `[kind, hint_li, image]`. `kind` për pyetjet e përzgjedhjes me klikime është `KIND_ICON` (numri 1). `hint_li` rendit Blob-et SVG sipas radhës së klikimeve; numri i klikimeve është `hint_li.length`. `image` është një Blob WebP i animuar.
- `submit(seed, click_li, signal)` merr koordinatat e imazhit origjinal, të bashkuara sipas raundeve `[[x, y], ...]`. Nëse përgjigjja kalon, kthen `[PASS]`. Nëse përgjigjja është e gabuar, kthen `[RETRY]` dhe komponenti e thërret sërish `load`; nëse kthen `[RETRY, next]`, shfaq menjëherë pyetjen tjetër. `next` ka të njëjtën strukturë kthyese si `load`.
- Në rast gabimi të kërkesës, hidhet një përjashtim; komponenti që është ende i montuar pret 3 sekonda para se të marrë pyetje tjetër. Të dyja funksionet kthimthirrëse marrin një `AbortSignal` dhe ndërprejnë kërkesën aktuale gjatë çmontimit.

## Montimi dhe dritaret pop-up

- `mount(dom, onDone?, challenge?)` kthen një funksion çmontimi. Pasi verifikimi kalon, thirret `onDone()`.
- `open(signal?, challenge?, dom?)` hap dritaren pop-up të lidhur; nëse kalon, kthen `true`, ndërsa nëse mbyllet ose ndërpritet, kthen `false`. Mund të kalohen një pyetje ekzistuese dhe një enë e caktuar për dritaren pop-up.
- Për përfshirjen e integruar, përdorni `const unmount = mount(dom, onDone)` dhe kur largoheni nga faqja, thirrni `unmount()`.
- Kur nevojitet vetëm përfshirja e integruar, mund të përdoret edhe eksporti parazgjedhor `Captcha(dom, load, submit, onDone?, challenge?)`; funksionet për marrjen e pyetjes dhe dërgimin kalohen po ashtu sipas pozicionit.
- Kalimi i një `challenge` tashmë të dekoduara anullon marrjen e parë të pyetjes.

## Demonstrimi lokal

Demonstrimi ngarkon skedarë statikë nga direktorja `/captcha/` e faqes dhe ekzekuton brenda një Web Worker kodin Rust të përbashkët me serverin. Rregullimi, vizatimi i grimcave, kodimi i WebP-ve të animuara dhe verifikimi i klikimeve kryhen të gjitha në shfletues, pa pasur nevojë për integrim me ndonjë ndërfaqe biznesi.

Versioni i integruar dhe dritara pop-up mbajnë secili pyetjen aktuale. Rifreskimi e zëvendëson pyetjen e vjetër; përgjigjet e gabuara ose skadimi krijojnë pyetje të reja. Mbyllja e dritares pop-up ose çmontimi i komponentit e ndërpret Worker-in përkatës.

Për të përditësuar demonstrimin, ekzekutoni `./wasm.sh` dhe `bun tests/wasm.js` në direktorinë `captcha_verify`, pastaj kopjoni bashkë `captcha_verify.js` dhe `captcha_verify_bg.wasm` nga `npm/` në `public/captcha/` të kësaj faqeje.

Në integrimin përfundimtar, serveri gjeneron pyetjen dhe verifikon përgjigjen, ndërsa shfletuesi shfaq drejtpërdrejt animacionin e pranuar. Komponenti vetëm konverton koordinatat e imazhit origjinal sipas zonës së imazhit të pyetjes; zmadhimi, zvogëlimi ose ndërrimi i rreshtave nuk i përfshinin shiritat e udhëzimeve në pozicionet e klikimeve.
