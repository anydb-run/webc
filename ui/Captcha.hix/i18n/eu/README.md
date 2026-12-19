# hix eskaerako sarbide-egiaztapen-kodea

[hix](https://crates.io/crates/hix) atzealdeak Rust bidez [hix_captcha](https://crates.io/crates/hix_captcha) erabiltzen du sarbide-egiaztapen-kodearen eskaerak kudeatzeko, eta [captcha_verify](https://crates.io/crates/captcha_verify) bidez planteatzen eta egiaztatzen ditu galderak. Aurrealdeak `webc add Captcha.hix` exekutatzen duenean, sarbide-egiaztapen-kodearen osagaia eta sareko mendekotasunak instalatzen dira aldi berean.

## Tokiko erakustaldia

Hix biltegiko `demo` direktorioan, exekutatu `./build.sh`, eta ondoren `PORT=18762 ./target/debug/hix_demo`. Orrialde honetako interakzio-erakustaldiak benetako galdera lortzen du `POST /captcha` bidez, eta galdera-irudiaren neurriak eta WebP tamaina erakusten ditu. Puntu guztiak bete ondoren, `todo.verify` deitzen da, Rustek egiaztatzeko. Erantzun okerra emanez gero, galdera berri bat jasotzen da, eta egiteko zerrendako datuak ez dira aldatzen.

Nabigatzaile barruan soilik probatu nahi baduzu, ireki [Captcha](https://webc.site/zh/ui/Captcha) erakustaldi deskonektatua.

## Webgune osoaren konfigurazio lehenetsia

`webc add api` exekutatuz gero, [init(url)](https://webc.site/zh/ui/api) deitzen da. `ui/Captcha.hix/default.js` fitxategiak sarbide-egiaztapen-kodearen leiho pop-upa lotuta dauka. Hark galderak lortzeko funtzioa konfiguratzeko soilik arduratzen da; erantzuna egokitzailuak jatorrizko RPCra itzultzen du.

Egiaztapena behar duten eskaerak ilaran sartzen dira. Une jakin bateko eskaeraren txandara iritsi arte ez da leihoa irekitzen eta sarbide-egiaztapen-kodearen osagaia kargatzen; bitartean, `Load` erakusten da. Eskaera bertan behera utzi edo webgunea desautentifikatu ondoren, balioa galdu duten sarbide-egiaztapen-kodeak ez dira muntatzen.

## Sarbide-egiaztapen-kodea bereizita aktibatzea

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Galderak lortzeko modua pertsonalizatzea

Editatu `ui/Captcha.hix/default.js`. `init(fetchChallenge)` funtzioak galderak lortzeko funtzioa erregistratzen du, eta desautentifikazio-funtzio bat itzultzen du. `load(signal)` lehenetsiak `AbortSignal` bat jasotzen du, eta `Promise<Uint8Array>` bat itzultzen du.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Argi-jarioaren bidezko hautaketa

Lehenetsiz, galdera bakoitzak ziklo bakarra du. Osagaiak zerbitzariak itzultzen duen WebP animazioa zuzenean ematen dio nabigatzaileari, hark erreproduzitzeko, eta hiru iradokizun-ikono erakusten ditu ordenan. Erabiltzaileak puntu guztiak bete ondoren, egokitzailuak galderaren identifikatzailea eta jatorrizko irudiaren koordenatuak kodetzen ditu erantzun gisa, eta uneko deia berriz saiatzen da. Galdera aldatzean, aurreko animazioaren eta iradokizun-irudiaren behin-behineko helbideak askatzen dira.

## Galderak lortzearen eta bidaltzearen emaitzak

- `POST /captcha` eskaeraren erantzun-korputza hix formatuko galdera binarioa da. Egokitzailuak `[seed, round_li, width, height]` gisa deskodetzen du, eta [Captcha](https://webc.site/zh/ui/Captcha) osagaiari ematen dio. Eskaerak huts eginez gero, errorea jaurten da.
- `send(answer)` funtzioak erantzun kodetua erabiltzen du jatorrizko RPCa berriz saiatzeko. Sarbide-egiaztapen-kodea berriro agertzen denean, galderaren byteak itzultzen ditu; byte-tailu hutsak galdera berri bat lortu behar dela adierazten du. `true` itzultzeak sarbide-egiaztapen-kodearen prozesua amaitu dela adierazten du; jatorrizko RPCaren emaitza edo errorea jatorrizko deitzaileak jasotzen du oraindik.
- Eskaera arrunt edo fluxuko eskaera baten lehen fotograman `STATE_CAPTCHA` jasotzen denean, leihoa automatikoki agertzen da. Galdera badago, zuzenean erakusten da; galderarik ez badago edo berrkargatzeko botoia sakatzen bada, `POST https://api.example.com/v1/captcha` eskaera egiten da.
- Bezeroak jatorrizko deia bereizita berriz saiatzen da, eta erantzuna eskaera-korputzeko `extra_li` atalean idazten du, `EXTRA_CAPTCHA_ANSWER` motarekin. Erantzuna zuzenean erabiltzen da binario moduan, eta gainerako hedapenek beren balioa mantentzen dute. Erantzun okerra emanez gero, galdera aldatzen da leiho berean. Negozio-eskaera bidali aurretik egiaztapena egin behar bada, `reqCap` edo `streamCap` deitzen da.
- Eskaera anitzek, banan-banan, leihoak agertzen dituzte, eta bakoitzak bere erantzuna bidaltzen du. Leihoa ixtean, dagokion eskaera `AbortError` bidez amaitzen da. Webgunea aldatu aurretik, `unset()` deitu behar da leihoa ixteko, ilara bertan behera uzteko eta konfigurazioa desautentifikatzeko.
