# Kapča za izbiro točk z tekočo svetlobo

Po navodilih zgoraj zaporedoma kliknite tri oblike v tekoči meglici. S klikom na označeno številko prekličete ta in vse nadaljnje klikke, s klikom na gumb za osvežitev pa zamenjate nalogo.

Izvedite `webc add Captcha` za namestitev komponente in prek povratnih klicev posredujte naloge ter rezultate preverjanja. Če uporabljate zaledje [hix](https://crates.io/crates/hix), neposredno izvedite `webc add Captcha.hix`; oglejte si [vključitev CAPTCHA-ja](https://webc.site/zh/ui/Captcha.hix).

## Privzeto vključevanje

Ko z [api](https://webc.site/zh/ui/api) inicializirate zahteve za celotno spletno mesto, bo `Captcha.hix/default.js` samodejno pridobil nalogo, odprl [Box](https://webc.site/zh/ui/Box) in z odgovorom znova poskusil izvesti prvotno zahtevo. Strani ni več treba ustvarjati pojavnega okna ali registrirati funkcije za oddajo.

## Samostojno vključevanje

Pridobitev naloge in oddaja odgovora sta obvezni; vsako preverjanje se inicializira neodvisno.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Vračljane vrednosti pridobitve naloge in preverjanja

Oba povratna klica lahko neposredno vrnejo polje ali pa asinhrono vrnejo isto polje. Konstante uvozite iz `./ui/Captcha/_.js`.

- `load(signal)` vrne nalogo v obliki `[seed, round_li, width, height]`. `seed` je identifikator naloge, ki se ob oddaji vrne nespremenjen; širina in višina sta podani v izvirnih slikovnih pikslih.
- Vsaka runda v `round_li` je oblike `[kind, hint_li, image]`. Vrednost `kind` za izbiro s klikom je `KIND_ICON` (številka 1). `hint_li` vsebuje SVG Blob-e, razporejene po vrstnem redu klikov; število klikov je enako `hint_li.length`. `image` je animirani WebP Blob.
- `submit(seed, click_li, signal)` sprejme združene koordinate izvirne slike po rundah `[[x, y], ...]`. Ob uspehu vr
- Ob napaki zahteve se vrže napaka; še vedno priklopljene komponente po odštetju 3 sekund ponovno poiščejo vprašanje. Oba povratna klica sprejemata `AbortSignal`, ob odklopu pa se trenutna zahteva prekliče.

## Priklop in pojavno okno

- `mount(dom, onDone?, challenge?)` vrne funkcijo za odklop. Po uspehu se pokliče `onDone()`.
- `open(signal?, challenge?, dom?)` odpre povezano pojavno okno; po uspehu vrne `true`, ob zaprtju ali preklicu pa `false`. Prenesti lahko obstoječe vprašanje in določeno vsebnik pojavnega okna.
- Ob vgrajeni rabi uporabite `const unmount = mount(dom, onDone)` in ob zapustitvi strani pokličite `unmount()`.
- Če potrebujete le vgrajeno rabo, lahko uporabite tudi privzeti izvoz `Captcha(dom, load, submit, onDone?, challenge?)`, pri čemer funkciji za pridobitev vprašanja in oddajo odgovora prav tako prenesete glede na položaj.
- Če prenesete že dekodiran `challenge`, lahko preskočite prvo pridobitev vprašanja.

## Lokalna demonstracija

Demonstracija naloži statične datoteke iz imenika `/captcha/` na spletnem mestu in v delovnem procesu Web Worker zažene Rust kodo, ki jo deli s strežnikom. Postavitev, risanje delcev, kodiranje animiranih slik WebP in preverjanje klikov potekajo v brskalniku, zato ni treba povezati s poslovnim vmesnikom.

Vgrajena različica in pojavno okno vsaka hranita svoje trenutno vprašanje. Osvežitev nadomesti staro vprašanje; napačen odgovor ali potek roka ustvari novo. Zaprtje pojavnega okna ali odklop komponente prekine ustreznega delovnega procesa.

Med posodabljanjem demonstracije v imeniku `captcha_verify` zaženite `./wasm.sh` in `bun tests/wasm.js`, nato pa datoteki `captcha_verify.js` in `captcha_verify_bg.wasm` iz `npm/` skupaj kopirajte v `public/captcha/` tega spletnega mesta.

Ob uradni integraciji strežnik ustvari vprašanja in preveri odgovore, brskalnik pa neposredno predvaja prejeto animacijo. Komponenta le preslika koordinate izvorne slike glede na območje slike vprašanja; povečava ali prelom vrstice ne upošteva vrstice namigov pri določanju mesta klika.
