# Integrarea codului de verificare pentru cererile hix

Backendul Rust al [hix](https://crates.io/crates/hix) folosește [hix_captcha](https://crates.io/crates/hix_captcha) pentru a gestiona cererile de coduri de verificare, iar [captcha_verify](https://crates.io/crates/captcha_verify) pentru generarea și verificarea întrebărilor. Front-endul rulează comanda `webc add Captcha.hix`, care instalează simultan componenta de cod de verificare și dependențele de rețea.

## Demonstrație locală

În directorul `demo` din depozitul Hix, rulați `./build.sh`, apoi `PORT=18762 ./target/debug/hix_demo`. Demonstrația interactivă de pe această pagină obține întrebări reale prin `POST /captcha` și afișează dimensiunea imaginii întrebării și dimensiunea în format WebP. După selectarea tuturor punctelor, se apelează `todo.verify` pentru validare de către Rust. La un răspuns greșit se primește o nouă întrebare, iar datele din lista de sarcini rămân neschimbate.

Dacă doriți doar să testați în browser, deschideți demonstrația offline a [Captcha](https://webc.site/zh/ui/Captcha).

## Configurare implicită pentru întregul site

După rularea comenzii `webc add api`, apelați [init(url)](https://webc.site/zh/ui/api). Fișierul `ui/Captcha.hix/default.js` este deja legat de fereastra pop-up a codului de verificare. Acesta se ocupă doar de configurarea funcției de obținere a întrebărilor; răspunsul este returnat de adaptor către RPC-ul original.

Cererile care necesită verificare sunt așezate în coadă. Fereastra pop-up și componenta de cod de verificare se deschid doar când vine rândul cererii curente; în acest interval se afișează `Load`. După anularea cererii sau deconectarea site-ului, codurile de verificare expirate nu vor fi atașate.

## Activarea separată a codului de verificare

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Personalizarea obținerii întrebărilor

Editați `ui/Captcha.hix/default.js`. Funcția `init(fetchChallenge)` înregistrează funcția de obținere a întrebărilor și returnează funcția de anulare. Funcția implicită `load(signal)` primește un `AbortSignal` și returnează un `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Selecție prin urme luminoase

În mod implicit, fiecare întrebare are o singură rundă. Componenta transmite direct browserului animația WebP returnată de server, care redă trei pictograme de indiciu în ordine. După ce utilizatorul le selectează pe toate, adaptorul codifică identificatorul întrebării și coordonatele din imaginea originală ca răspuns și reîncearcă apelul curent. Schimbarea întrebării eliberează adresele temporare ale animației și imaginii de indiciu anterioare.

## Rezultatele obținerii și trimiterii întrebărilor

- Corpul răspunsului de la `POST /captcha` conține întrebarea binară a hix. Adaptorul o decodifică în `[seed, round_li, width, height]` și o transmite către [Captcha](https://webc.site/zh/ui/Captcha). În caz de eșec al cererii, se aruncă o eroare.
- `send(answer)` reîncearcă RPC-ul original folosind răspunsul codificat. La următoarea apariție a codului de verificare, returnează octeții întrebării; un tablou de octeți vid indică necesitatea de a obține din nou o întrebare. Returnarea valorii `true` înseamnă că procesul de verificare s-a încheiat; rezultatul operațional sau eroarea RPC-ului original sunt tot primite de către apelantul inițial.
- Când primul cadru al unei cereri obișnuite sau al uneia în flux primește `STATE_CAPTCHA`, fereastra pop-up se deschide automat. Dacă există deja o întrebare, aceasta este afișată direct; o nouă întrebare este solicitată prin `POST https://api.example.com/v1/captcha` doar dacă lipsește sau dacă se apasă pe reîncărcare.
- Clientul reîncearcă separat apelul original și scrie răspunsul în câmpul `extra_li` al corpului cererii, cu tipul `EXTRA_CAPTCHA_ANSWER`. Răspunsul este utilizat direct în format binar, iar celelalte extensii rămân neschimbate. După un răspuns greșit, întrebarea se schimbă în aceeași fereastră pop-up. Când validarea trebuie efectuată înainte de trimiterea cererii operaționale, se apelează `reqCap` sau `streamCap`.
- Mai multe cereri deschid ferestre pop-up succesiv, fiecare trimițând propriul răspuns. La închiderea ferestrei pop-up, cererea corespunzătoare se termină cu `AbortError`. Înainte de a schimba site-ul, apelați `unset()` pentru a închide fereastra pop-up, a anula coada și a revoca configurarea.
