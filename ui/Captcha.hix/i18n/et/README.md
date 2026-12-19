# Pääsukoodi lisamine hix-i päringutele

[hix](https://crates.io/crates/hix) Rusti tagaosa kasutab [hix_captcha](https://crates.io/crates/hix_captcha) moodulit pääsukoodipäringute töötlemiseks ning [captcha_verify](https://crates.io/crates/captcha_verify) kaudu ülesannete loomiseks ja kontrollimiseks. Frontendis käivitades `webc add Captcha.hix` installitakse korraga nii pääsukoodikomponent kui ka võrgusõltuvused.

## Kohalik esitlus

Täitke Hix-i repoo `demo` kataloogis `./build.sh` ja seejärel käivitage `PORT=18762 ./target/debug/hix_demo`. Selle lehe interaktiivne esitlus hankib päringuga `POST /captcha` tegeliku ülesande, kuvab pildi mõõtmed ja WebP-faili suuruse. Pärast kõigi punktide täitmist kutsutakse välja `todo.verify`, mille Rusti osa seejärel kontrollib. Vastuse vea korral saadetakse uus ülesanne, kuid nimekirja andmed jäävad muutumatuks.

Kui soovite seda ainult brauseris proovida, avage [Captcha](https://webc.site/zh/ui/Captcha) võrguühenduseta esitlus.

## Kogu saidi vaikeseaded

Pärast `webc add api` käivitamist kutsutakse välja [init(url)](https://webc.site/zh/ui/api). Failis `ui/Captcha.hix/default.js` on pääsukoodi hüpikaken juba sidestatud. See vastutab üksnes ülesande hankimise funktsiooni seadistamise eest; vastuse tagastab adapter algsele RPC-le.

Kontrollimist vajavad päringud seatakse järjekorda. Hüpikaken avatakse ja pääsukoodikomponent laaditakse alles siis, kui järjekord on jõudnud käesoleva päringuni; selle aja jooksul kuvatakse tekst `Load`. Päringu tühistamise või saidilt logimise korral aegunud pääsukoodi ega seadistusi enam ei paigaldata.

## Pääsukoodi eraldi lubamine

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Ülesande hankimise kohandamine

Redigeerige faili `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registreerib ülesande hankimise funktsiooni ja tagastab deregistreerimise funktsiooni. Vaikeversiooni `load(signal)` võtab vastu `AbortSignal`i ja tagastab `Promise<Uint8Array>`i.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Valgusjoonega punktide valimine

Vaikekorral on igal ülesandel üks voor. Komponent edastab serverilt saadud animeeritud WebP-faili otse brauserile, mis esitab järjest kolm vihjeikooni. Pärast kasutaja poolt kõigi punktide täitmist kodeerib adapter ülesande identifikaatori ja algpildi koordinaadid vastuseks ning proovib käesolevat kutset uuesti. Uue ülesande valimisel vabastatakse eelmise animatsiooni ja vihjepildi ajutised aadressid.

## Ülesande hankimise ja vastuse esitamise tulemused

- `POST /captcha` vastuse keha sisaldab hix-i binaarset ülesannet. Adapter dekodeerib selle väärtusteks `[seed, round_li, width, height]` ja edastab need [Captcha](https://webc.site/zh/ui/Captcha) moodulile. Päringu ebaõnnestumise korral esitatakse viga.
- `send(answer)` proovib kodeeritud vastusega algset RPC-d uuesti. Järgmise pääsukoodi korral tagastatakse ülesande baitid; tühi baitide massiiv tähendab, et ülesanne tuleb uuesti hankida. Väärtus `true` annab märku pääsukoodiprotsessi lõpust; algse RPC töö tulemuse või vea saab endiselt algne kutsepool.
- Tavalise või voogedastatava päringu esimese raami saamisel kuvatakse `STATE_CAPTCHA` korral automaatselt hüpikaken. Juba olemasolev ülesanne kuvatakse kohe; uut ülesannet päritakse ainult siis, kui see puudub või klõpsatakse värskendamist: `POST https://api.example.com/v1/captcha`.
- Klient proovib algset kutset eraldi uuesti ja kirjutab vastuse päringukehasse väljale `extra_li` tüübiga `EXTRA_CAPTCHA_ANSWER`. Vastus kasutatakse otse binaarkujul, ülejäänud laiendused jäävad muutumatuks. Vastuse vea korral vahetatakse ülesannet samas hüpikaknas. Kui enne äripäringu saatmist on vaja esmalt pääsukoodi kontrollida, kutsutakse välja `reqCap` või `streamCap`.
- Mitme päringu korral avatakse hüpikaken igaühele järjest ning igaüks esitab oma vastuse. Hüpikakna sulgemisel lõpetatakse vastav päring veaga `AbortError`. Enne saidi vahetamist kutsuge välja `unset()`, et sulgeda hüpikaken, tühistada järjekord ja eemaldada seadistused.
