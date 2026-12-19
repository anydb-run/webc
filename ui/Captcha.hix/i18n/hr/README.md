# Uključivanje provjere pristupa za hix zahtjeve

Rust pozadinski sustav za [hix](https://crates.io/crates/hix) koristi [hix_captcha](https://crates.io/crates/hix_captcha) za obradu zahtjeva za provjeru pristupa, a [captcha_verify](https://crates.io/crates/captcha_verify) za postavljanje i provjeru zadataka. Na frontendu izvršite `webc add Captcha.hix`; čime se istodobno instaliraju komponenta provjere pristupa i mrežne ovisnosti.

## Lokalna demonstracija

U direktoriju `demo` spremišta Hix izvršite `./build.sh`, a zatim pokrenite `PORT=18762 ./target/debug/hix_demo`. Interaktivna demonstracija na ovoj stranici doista zadatke dobiva putem `POST /captcha` te prikazuje dimenzije slike zadatka i veličinu WebP datoteke. Nakon što se sve točke označe, poziva se `todo.verify` radi provjere u Rustu. Ako je odgovor netočan, primaju se novi zadatak, dok podaci o zadacima ostaju nepromijenjeni.

Ako želite isprobati samo u pregledniku, otvorite izvanmrežnu demonstraciju [Captcha](https://webc.site/zh/ui/Captcha).

## Zadane postavke za cijelo web-mjesto

Nakon izvršavanja `webc add api` pozovite [init(url)](https://webc.site/zh/ui/api). Datoteka `ui/Captcha.hix/default.js` već je povezana s iskačnim prozorom provjere pristupa. Ona samo konfigurira funkciju za preuzimanje zadataka, dok adapter odgovor vraća izvornom RPC-u.

Zahtjevi koji trebaju provjeru redaju se jedan za drugim. Iskačni prozor otvara se i komponenta provjere pristupa učitava se tek kada dođe red na trenutačni zahtjev, a tijekom učitavanja prikazuje se `Load`. Nakon otkazivanja zahtjeva ili odjave s web-mjesta, ne montiraju se nevažeće provjere pristupa.

## Pojedinačno uključivanje provjere pristupa

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Prilagodba preuzimanja zadatka

Uredite `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registrira funkciju za preuzimanje zadataka i vraća funkciju za odjavu. Zadana funkcija `load(signal)` prima `AbortSignal` i vraća `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Odabir točaka uz animirani efekt

Zadano se za svaki zadatak prikazuje jedan krug. Komponenta animirani WebP koji vraća poslužitelj izravno predaje pregledniku za reprodukciju te redom prikazuje tri ikone uputa. Nakon što korisnik označi sve točke, adapter kodira identifikator zadatka i koordinate izvorne slike kao odgovor te ponovno pokušava trenutačni poziv. Zamjena zadatka oslobađa privremene adrese prethodne animacije i slika uputa.

## Rezultati preuzimanja i slanja zadatka

- Tijelo odgovora za `POST /captcha` sadrži binarni zadatak u hix formatu. Adapter ga dekodira u `[seed, round_li, width, height]` i predaje komponenti [Captcha](https://webc.site/zh/ui/Captcha).
- `send(answer)` ponovno pokušava izvorni RPC pomoću kodiranog odgovora. Ako se ponovno susretne s CAPTCHA-om, vraćaju se bajtovi pitanja; prazan bajtni niz označava da treba ponovno dohvatiti pitanje. Povratna vrijednost `true` označava kraj postupka CAPTCHA, a poslovni rezultat ili pogreška izvornog RPC-a i dalje stižu do izvornog pozivatelja.
- Kada se u prvom okviru običnog ili strujnog zahtjeva primi `STATE_CAPTCHA`, automatski se otvara iskačući prozor. Postojeće pitanje odmah se prikazuje; zahtjev `POST https://api.example.com/v1/captcha` šalje se tek ako pitanje nedostaje ili ako korisnik klikne za osvježenje.
- Klijent zasebno ponovno izvršava izvorni poziv i upisuje odgovor u polje `extra_li` tijela zahtjeva, s tipom `EXTRA_CAPTCHA_ANSWER`. Odgovor se izravno koristi u binarnom obliku, a ostale ekstenzije ostaju nepromijenjene. Nakon pogrešnog odgovora, u istom iskačućem prozoru prikazuje se novo pitanje. Kada je potrebno prvo provjeriti CAPTCHA, a zatim poslati poslovni zahtjev, poziva se `reqCap` ili `streamCap`.
- Više zahtjeva redom otvara iskačnje prozore, a svaki šalje vlastiti odgovor. Prije zatvaranja iskačućeg prozora, odgovarajući zahtjev završava pogreškom `AbortError`. Prije promjene domene pozovite `unset()` radi zatvaranja iskačućeg prozora, poništavanja reda čekanja i opoziva konfiguracije.
