# Srauto šviesos spustelėjimo CAPTCHA

Srauto šviesos fone iš eilės spustelėkite tris formas pagal aukščiau nurodytą tvarką. Spustelėjus pažymėtą skaičių, panaikinamas šis ir vėlesni spustelėjimai; spustelėjus atnaujinimo mygtuką, klausimas pasikeičia.

Paleidę `webc add Captcha` įdiegiate komponentą; klausimus ir patikrinimo rezultatus pateikiate per atgalines funkcijas. Naudojant [hix](https://crates.io/crates/hix) galinę posistemą, tiesiog paleidžiate `webc add Captcha.hix` – žr. [CAPTCHA įjungimas](https://webc.site/zh/ui/Captcha.hix).

## Numatytasis įjungimas

Suveikus visos svetainės užklausas per [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` automatiškai atsiunčia klausimą, atidaro [Box](https://webc.site/zh/ui/Box) ir su atsakymu pakartoja pradinę užklausą. Nereikia atskirai kurto atskiro langelio ar registruoti pateikimo funkcijos.

## Nepriklausomas įjungimas

Klausimo atsiėmimas ir pateikimas yra privalomi veiksmai; kiekvienas patikrinimas inicializuojamas nepriklausomai.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Klausimo atsiėmimo ir patikrinimo grąžinamosios reikšmės

Abi atgalinės funkcijos gali tiesiogiai grąžinti masyvą arba asinchroniškai grąžinti tą patį masyvą. Konstantos importuojamos iš `./ui/Captcha/_.js`.

- `load(signal)` grąžina klausimą `[seed, round_li, width, height]`. `seed` – tai identifikatorius, pateikiant atsakymą perduodamas nepakeistas; plotis ir aukštis nurodomi originalaus vaizdo pikseliais.
- `round_li` kiekviename etape yra `[kind, hint_li, image]`. Spustelėjimo klausimo `kind` – `KIND_ICON` (nr. 1). `hint_li` – SVG „Blob" objektai, išdėstyti spustelėjimo tvarka; spustelėjimų skaičius – `hint_li.length`. `image` – animacijos WebP „Blob".
- `submit(seed, click_li, signal)` priima pagal etapus suvienytas originalaus vaizdo koordinaates `[[x, y], ...]`. Praleidus grąžinama `[PASS]`. Klaidingo atsakymo metu grąžinus `[RETRY]`, komponentas iš naujo kviečia `load`; grąžinus `[RETRY, next]`, tiesiog rodomas kitas klausimas. `next` formatas toks pats kaip `load` grąžinamojo.
- Iškilus klaidai, pakeliama išimtis; vis dar pritvirtintas komponentas po 3 s atvirkštinio skaičiavimo perima kitą klausimą. Abi atgalinės funkcijos priima `AbortSignal`; atjungiant, esanti užklausa nutraukiama.

## Pritvirtinimas ir atskiras langas

- `mount(dom, onDone?, challenge?)` grąžina atjungimo funkciją. Praleidus, kviečiama `onDone()`.
- `open(signal?, challenge?, dom?)` atidaro paruoštą atskirą langą; praleidus grąžinama `true`, uždarius ar nutraukus – `false`. Galima perduoti jau turimą klausimą ir nurodytą langelio konteinerį.
- Įterpus įlapį naudokite `const unmount = mount(dom, onDone)`; paliekant puslapį – `unmount()`.
- Jei reikia tik įterptos versijos, galima naudoti numatytąjį eksportą `Captcha(dom, load, submit, onDone?, challenge?)` – klausimo atsiėmimo ir pateikimo funkcijos perduodamos pagal poziciją.
- Perduodant jau dekoduotą `challenge`, pirmojo klausimo atsiėmimas praleidžiamas.

## Vietinė demonstracija

Demonstracija iš svetainės `/captcha/` katalogo krauna statinius failus, o Web darbuotoje vykdo Rust kodą, bendrinamą su serverine puse. Dėstymo, dalelių piešimo, animacijos WebP kodavimo ir spustelėjimo patikrinimo procesai atliekami naršyklėje – verslo API prijungimas nereikalingas.

Įterptas versija ir atskiras langas kiekvienas turi savo dabartinį klausimą. Atnaujinimas pakeičia seną klausimą, klaidingas atsakymas ar pasibaigus galiojimo laikas sukuria naują. Uždarius langą ar atjungus komponentą, nutraukiamas atitinkamas Web darbuotojas.

Atnaujinant demonstraciją, `captcha_verify` kataloge paleidkite `./wasm.sh` ir `bun tests/wasm.js`, o iš `npm/` kartu su `captcha_verify.js` ir `captcha_verify_bg.wasm` kopijuokite į svetainės `public/captcha/`.

Produkcijos režime klausimus generuoja ir atsakymus patikrina serverinis pusis; naršyklė rodo gautą animaciją. Komponentas pagal klausimo vaizdo sritį konvertuoja koordinaates į originalaus vaizdo reikšmes – mastelio keitimas ar eilutės lūžis nepadaro, kad informacinės juostos būtų įskaičiuotos į spustelėjimo poziciją.
