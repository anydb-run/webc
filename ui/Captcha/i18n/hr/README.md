# Provjera klikom s efektom svjetlosnog toka

Uredno kliknite tri oblika u pokretnim maglinama prema poredku prikazanom iznad. Klikom na označeni broj poništavate taj i sve kasnije klikove, a klikom na gumb za osvježavanje zamijenite zadatak.

Pokrenite `webc add Captcha` za instalaciju komponente te putem povratnih poziva dostavite zadatak i rezultat provjere. Kada koristite backend [hix](https://crates.io/crates/hix), izravno pokrenite `webc add Captcha.hix`. Pogledajte [Uključivanje provjere](https://webc.site/zh/ui/Captcha.hix).

## Zadanom načinu uključivanja

Nakon inicijalizacije zahtjeva za cijelu stranicu pomoću [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` automatski preuzima zadatak, otvara [Box](https://webc.site/zh/ui/Box) i ponovno izvršava izvorni zahtjev s odgovorom. Stranica više ne mora stvarati iskačaći prozor niti registrirati funkciju za slanje.

## Nezavisnom načinu uključivanja

Preuzimanje zadatka i slanje odgovora obvezni su postupci, a svaka se provjera zasebno inicijalizira.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Vrijednosti povrata preuzimanja i provjere

Oba povratna poziva mogu izravno vratiti niz ili asinkrono vratiti isti niz. Konstante uvozite iz `./ui/Captcha/_.js`.

- `load(signal)` vraća zadatak `[seed, round_li, width, height]`. `seed` je identifikator zadatka koji se pri slanju vraća nepromijenjen, a širina i visina koriste izvorne piksele slike.
- Svaka runda u `round_li` sadrži `[kind, hint_li, image]`. Za zadatak s klikanjem vrijednost `kind` je `KIND_ICON` (broj 1). `hint_li` poredava SVG Blobove u redoslijedu klikova, a broj klikova jednak je `hint_li.length`. `image` je animirani WebP Blob.
- `submit(seed, click_li, signal)` prima koordinate izvorne slike spojene po rundama `[[x, y], ...]`. Pri uspješnoj provjeri vratite `[PASS]`. Vraćanjem `[RETRY]` pri pogrešnom odgovoru komponenta ponovno poziva `load`, a vraćanjem `[RETRY, next]` odmah se prikazuje sljedeći zadatak. `next` ima isti format kao povratna vrijednost `load`.
- Pri pogrešci zahtjeva baca se iznimka, a komponenta koja je još uvijek pričvršćena nakon odbrojavanja od 3 sekunde ponovno preuzima zadatak. Oba povratna poziva primaju `AbortSignal`, a pri uklanjanju prekida se trenutačni zahtjev.

## Pričvršćivanje i iskačaći prozor

- `mount(dom, onDone?, challenge?)` vraća funkciju za uklanjanje. Nakon uspješnog dovršetka poziva se `onDone()`.
- `open(signal?, challenge?, dom?)` Otvori vezani prozorčić; nakon odobrenja vraća `true`, nakon zatvaranja ili prekida vraća `false`. Može se proslijediti postojeći zadatak i zadani kontejner prozorčića.
- Prilikom ugradnje koristite `const unmount = mount(dom, onDone)`, a pri napuštanju stranice pozovite `unmount()`.
- Ako je potrebna samo ugradnja, možete koristiti zadani izvoz `Captcha(dom, load, submit, onDone?, challenge?)`, također po položaju proslijedite funkcije za dohvaćanje i slanje zadatka.
- Proslijeđivanjem dekodiranog `challenge`a može se preskočiti prvo dohvaćanje zadatka.

## Lokalna demonstracija

Demonstracija učitava statičke datoteke iz direktorija `/captcha/` na stranici i u Web Workeru pokreće Rust kod koji se dijeli s poslužiteljem. Postavljanje, iscrtavanje čestica, WebP kodiranje animacije i provjera točnosti klika izvode se u pregledniku, bez potrebe za povezivanjem s poslovnim sučeljima.

Ugrađena verzija i prozorčić svaki drže svoj trenutni zadatak. Osvježavanje zamjenjuje stari zadatak, a pogrešan odgovor ili istek roka generira novi. Zatvaranje prozorčića ili odjavljivanje komponente završava odgovarajući worker.

Pri ažuriranju demonstracije pokrenite `./wasm.sh` i `bun tests/wasm.js` u direktoriju `captcha_verify`, a zatim kopirajte `captcha_verify.js` i `captcha_verify_bg.wasm` iz `npm/` zajedno u `public/captcha/` na ovoj stranici.

Pri službenom spajanju poslužitelj generira zadatak i provjerava odgovore, a preglednik izravno reproducira primljenu animaciju. Komponenta isključivo prema području zadatka na slici računa koordinate originalne slike; skaliranje ili prelom reda ne ubrajaju traku za upute u položaj klika.
