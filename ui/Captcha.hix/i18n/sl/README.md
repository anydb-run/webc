# Dostop do preverjanja CAPTCHA za zahteve hix

Rustov zaledni sistem projekta [hix](https://crates.io/crates/hix) uporablja [hix_captcha](https://crates.io/crates/hix_captcha) za obravnavo zahtev za preverjanje CAPTCHA ter [captcha_verify](https://crates.io/crates/captcha_verify) za generiranje in preverjanje nalog. Na odjemalni strani izvedite `webc add Captcha.hix`, s čimer se hkrati namestita komponenta za preverjanje CAPTCHA in omrežne odvisnosti.

## Lokalna demonstracija

V imeniku `demo` repozitorija Hix izvedite `./build.sh`, nato pa zaženite `PORT=18762 ./target/debug/hix_demo`. Interaktivna demonstracija na tej strani prek `POST /captcha` pridobi dejansko nalogo ter prikaže dimenzije slike in velikost datoteke WebP. Ko uporabnik izpolni vse zahtevane točke, se kliče `todo.verify`, ki ga Rust preveri. Ob napačnem odgovoru se prejme nova naloga, podatki opravkov pa ostanejo nespremenjeni.

Če želite poskusiti zgolj v brskalniku, odprite izven povezave delujočo demonstracijo [Captcha](https://webc.site/zh/ui/Captcha).

## Privzeta konfiguracija za celotno spletno mesto

Po izvedbi `webc add api` pokličite [init(url)](https://webc.site/zh/ui/api). Datoteka `ui/Captcha.hix/default.js` je že povezana s pojavnim oknom za preverjanje CAPTCHA. Skrbeti mora le za konfiguracijo funkcije za pridobivanje nalog; odgovor adapter vrne izvornemu RPC-ju.

Zahtevam, ki potrebujejo preverjanje, se dodeli zaporedna vrstna številka. Pojavno okno in komponenta za preverjanje CAPTCHA se odpreta šele, ko pride vrsta na trenutno zahtevo; med tem se prikaže `Load`. Če se zahteva prekliče ali se spletno mesto odjavi, se ne namesti več neveljavnega preverjanja CAPTCHA.

## Ločeno omogočanje preverjanja CAPTCHA

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Lastno pridobivanje nalog

Uredite `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registrira funkcijo za pridobivanje nalog in vrne funkcijo za odjavo. Privzeta funkcija `load(signal)` sprejme `AbortSignal` in vrne `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Izbiranje svetlečih točk

Privzeto traja vsaka naloga en krog. Komponenta animacijo WebP, ki jo vrne strežnik, neposredno preda brskalniku, ta pa jo predvaja in zaporedoma prikaže tri namigovalne ikone. Ko uporabnik izpolni vse točke, adapter odgovor kodira kot oznako naloge in koordinate izvirne slike ter znova poskuša trenutni klic. Zamenjava naloge sprosi začasna naslova prejšnje animacije in namigovalne slike.

## Rezultati pridobivanja in oddajanja nalog

- Odzivno telo zahteve `POST /captcha` vsebuje binarno nalogo v obliki hix. Adapter jo dekodira v `[seed, round_li, width, height]` in jo posreduje komponenti [Captcha](https://webc.site/zh/ui/Captcha). Če zahteva ne uspe, se sproži napaka.
- `send(answer)` znova poskuša izvorni RPC s kodiranim odgovorom. Če se preverjanje CAPTCHA ponovi, se vrnejo bajti naloge; prazen niz bajtov pomeni, da je treba nalogo pridobiti znova. Vrnjena vrednost `true` pomeni, da je postopek preverjanja CAPTCHA končan; poslovni rezultat ali napako izvornega RPC-ja še vedno prejme prvotni klicatelj.
- Ob prejemu `STATE_CAPTCHA` v prvem okvirju navadne ali pretočne zahteve se pojavno okno odpre samodejno. Če je naloga že na voljo, se prikaže neposredno; sicer se zahteva šele ob pomanjkanju naloge ali kliku na osvežitev prek `POST https://api.example.com/v1/captcha`.
- Odjemalec lahko samostojno znova poskuša izvorni klic in odgovor zapiše v `extra_li` v telesu zahteve, pri čemer je tip `EXTRA_CAPTCHA_ANSWER`. Odgovor se uporabi neposredno v binarni obliki, vse druge razširitve pa ostanejo nespremenjene. Ob napačnem odgovoru se v istem pojavnem oknu prikaže nova naloga. Če je preverjanje potrebno pred pošiljanjem poslovne zahteve, pokličite `reqCap` ali `streamCap`.
- Več zahtev se obravnava zaporedoma, vsaka odpre svoje pojavno okno ter odda lasten odgovor. Ob zaprtju pojavnega okna se ustrezna zahteva konča z `AbortError`. Pred preklopom na drugo spletno mesto pokličite `unset()`, da zaprete pojavno okno, prekličete čakalno vrsto in razveljavite konfiguracijo.
