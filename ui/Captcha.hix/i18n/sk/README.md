# Pripojenie overovacieho kódu pre požiadavky hix

Rustový backend [hix](https://crates.io/crates/hix) spracúva požiadavky na overovací kód prostredníctvom [hix_captcha](https://crates.io/crates/hix_captcha) a generovanie aj overovanie otázok zabezpečuje [captcha_verify](https://crates.io/crates/captcha_verify). Na strane klienta sa spustí `webc add Captcha.hix`, čím sa súčasne nainštaluje komponent overovacieho kódu aj sieťové závislosti.

## Lokálna ukážka

V priečinku `demo` v úložisku Hix spustite `./build.sh` a potom `PORT=18762 ./target/debug/hix_demo`. Interaktívna ukážka na tejto stránke získa skutočnú otázku cez `POST /captcha` a zobrazí rozmery obrázka otázky aj veľkosť formátu WebP. Po doplnení všetkých bodov sa zavolá `todo.verify` a overenie prebehne v Ruste. Pri nesprávnej odpovedi sa zobrazí nová otázka, údaje úloh zostanú nezmenené.

Ak chcete funkciu vyskúšať iba v prehliadači, otvorte offline ukážku komponentu [Captcha](https://webc.site/zh/ui/Captcha).

## Predvolené nastavenie pre celú lokalitu

Po spustení `webc add api` zavolajte [init(url)](https://webc.site/zh/ui/api). Súbor `ui/Captcha.hix/default.js` je už prepojený s vyskakovacím oknom overovacieho kódu. Zodpovedá iba za nastavenie funkcie na získavanie otázok; odpoveď adaptér prenesie späť do pôvodného RPC.

Požiadavky vyžadujúce overenie sa radia do frontu postupne. Vyskakovacie okno a komponent overovacieho kódu sa načítajú až keď príde rada na aktuálnu požiadavku; počas toho sa zobrazuje `Load`. Po zrušení požiadavky alebo odhlásení lokality sa nepripojí neplatný overovací kód.

## Samostatné zapnutie overovacieho kódu

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Vlastné získavanie otázok

Upravte súbor `ui/Captcha.hix/default.js`. Funkcia `init(fetchChallenge)` zaregistruje funkciu na získavanie otázok a vráti funkciu na odhlásenie. Predvolená `load(signal)` prijíma `AbortSignal` a vráti `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Výber svetelnou stopou

Predvolene prebieha pre každú otázku jedno kolo. Komponent odovzdá animovaný WebP obrázok vrátený serverom priamo prehliadaču, ktorý ho prehrá a postupne zobrazí tri podporné ikony. Keď používateľ doplní všetky body, adaptér zakóduje identifikátor otázky a súradnice na pôvodnom obrázku ako odpoveď a opätovne spustí aktuálne volanie. Pri výmene otázky sa uvoľnia dočasné adresy predchádzajúcej animácie a podporného obrázka.

## Výsledky získavania a odosielania

- Telo odpovede na `POST /captcha` obsahuje binárnu podobu otázky hix. Adaptér ju dekoduje na `[seed, round_li, width, height]` a odovzdá komponentu [Captcha](https://webc.site/zh/ui/Captcha). Ak požiadavka zlyhá, vyvolá sa chyba.
- `send(answer)` opätovne spustí pôvodné RPC s zakódovanou odpoveďou. Ak sa overovací kód objaví znova, vrátia sa bajty otázky; prázdne pole bajtov znamená, že je potrebné otázku získať nanovo. Hodnota `true` označuje koniec procesu overovacieho kódu; obchodný výsledok alebo chybu pôvodného RPC naďalej prijíma pôvodný volajúci.
- Pri bežných alebo streamovaných požiadavkách sa vyskakovacie okno automaticky otvorí po prijatí prvého snímku so stavom `STATE_CAPTCHA`. Ak už otázka existuje, zobrazí sa priamo; v prípade jej neprítomnosti alebo po kliknutí na obnovenie sa odošle požiadavka `POST https://api.example.com/v1/captcha`.
- Klient opätovne spustí pôvodné volanie, zapíše odpoveď do poľa `extra_li` v tele požiadavky s typom `EXTRA_CAPTCHA_ANSWER`. Odpoveď sa používa priamo v binárnej podobe, ostatné rozšírenia zostávajú nezmenené. Po nesprávnej odpovedi sa v tom istom vyskakovacom okne zobrazí nová otázka. Ak je overenie potrebné pred odoslaním obchodnej požiadavky, zavolajte `reqCap` alebo `streamCap`.
- Viaceré požiadavky postupne otvárajú vyskakovacie okná a každá odosiela vlastnú odpoveď. Po zatvorení vyskakovacieho okna sa príslušná požiadavka ukončí chybou `AbortError`. Pred prepnutím lokality zavolajte `unset()` na zatvorenie vyskakovacieho okna, zrušenie frontu a odhlásenie nastavenia.
