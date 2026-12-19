# Captcha de selecție cu urme de lumină

În ordinea indicată de mai sus, faceți clic, pe rând, pe cele trei forme din nebuloasa în mișcare. Apăsarea pe un număr deja marcat anulează clicul curent și pe cele ulterioare; apăsarea pe butonul de reîncărcare schimbă întrebarea.

Executați `webc add Captcha` pentru a instala componenta; întrebarea și rezultatul verificării se furnizează prin callback. În cazul backend-ului [hix](https://crates.io/crates/hix), executați direct `webc add Captcha.hix`; consultați [Integrarea Captcha](https://webc.site/zh/ui/Captcha.hix).

## Integrare implicită

După inițializarea cererilor site-ului cu [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` preia automat întrebarea, deschide [Box](https://webc.site/zh/ui/Box) și reîncearcă cererea originală cu răspunsul. Pagina nu mai trebuie să creeze ferestre pop-up sau să înregistreze funcții de trimitere.

## Integrare independentă

Atât preluarea întrebării, cât și trimiterea răspunsului sunt operațiuni obligatorii; fiecare verificare se inițializează independent.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Valorile returnate de preluarea și verificarea întrebării

Ambele callback-uri pot returna direct un tablou sau pot returna asincron același tablou. Constantele se importă din `./ui/Captcha/_.js`.

- `load(signal)` returnează o întrebare sub forma `[seed, round_li, width, height]`. `seed` este identificatorul întrebării, transmis intact la trimitere; lățimea și înălțimea corespund pixelilor imaginii originale.
- Fiecare rundă din `round_li` are forma `[kind, hint_li, image]`. Pentru întrebarea de tip selectare, `kind` este `KIND_ICON` (numărul 1). `hint_li` conține, în ordinea clicurilor, blob-uri SVG; numărul de clicuri este `hint_li.length`. `image` este un blob WebP al animației.
- `submit(seed, click_li, signal)` primește coordonatele din imaginea originală, consolidate pe runde, sub forma `[[x, y], ...]`. Succesul se indică prin `[PASS]`. În caz de răspuns greșit, `[RETRY]` determină componenta să apeleze din nou `load`; `[RETRY, next]` afișează direct întrebarea următoare. `next` are același format de returnare ca `load`.
- În caz de eroare a cererii, se aruncă o excepție; componenta încă montată preia o nouă întrebare după o numărătoare inversă de 3 secunde. Ambele callback-uri primesc un `AbortSignal` și cererea curentă este anulată la dezmontare.

## Montare și ferestre pop-up

- `mount(dom, onDone?, challenge?)` returnează o funcție de dezmontare. După finalizare, se apelează `onDone()`.
- `open(signal?, challenge?, dom?)` deschide fereastra pop-up asociată; returnează `true` în caz de succes și `false` dacă este închisă sau anulată. Se pot transmite o întrebare existentă și un container specificat pentru fereastra pop-up.
- Pentru încorporare, folosiți `const unmount = mount(dom, onDone)` și apelați `unmount()` la părăsirea paginii.
- Dacă este necesară doar încorporarea, se poate utiliza și exportul implicit `Captcha(dom, load, submit, onDone?, challenge?)`, transmițând funcțiile de preluare și trimitere în ordinea corespunzătoare.
- Transmiterea unui `challenge` deja decodat permite omiterea primei preluări a întrebării.

## Demonstrație locală

Demonstrația încarcă fișiere statice din directorul `/captcha/` al site-ului și execută în interiorul unui Web Worker codul Rust partajat cu serverul. Aranjamentul, desenarea particulelor, codificarea animației WebP și verificarea selecției se realizează integral în browser, fără a necesita integrarea cu interfețele de business.

Fie instanța încorporată, fie cea din fereastra pop-up deține întrebarea curentă. Reîncărcarea înlocuiește întrebarea veche; un răspuns greșit sau expirarea generează o întrebare nouă. Închiderea ferestrei pop-up sau dezmontarea componentei oprește Worker-ul corespunzător.

Pentru a actualiza demonstrația, executați `./wasm.sh` și `bun tests/wasm.js` în directorul `captcha_verify`, apoi copiați `captcha_verify.js` și `captcha_verify_bg.wasm` din `npm/` în `public/captcha/` al site-ului.

În integrarea finală, serverul generează întrebarea și răspunsul de verificare, iar browserul redă direct animația primită. Componenta calculează doar coordonatele din imaginea originală pe baza zonei întrebării; redimensionarea sau trecerea la o nouă linie nu includ bara de indicii în pozițiile clicurilor.
