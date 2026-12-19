# Pagsama ng verification code sa mga hix request

Gumagamit ang Rust backend ng [hix](https://crates.io/crates/hix) ng [hix_captcha](https://crates.io/crates/hix_captcha) para iproseso ang mga request sa verification code, at gamit ang [captcha_verify](https://crates.io/crates/captcha_verify) para magbigay at mag-verify ng mga tanong. Sa frontend, patakbuhin ang `webc add Captcha.hix`; sabay na mai-install ang verification code component at ang mga network dependency.

## Lokal na demonstrasyon

Sa `demo` directory ng Hix repository, patakbuhin ang `./build.sh`, pagkatapos ay patakbuhin ang `PORT=18762 ./target/debug/hix_demo`. Ang interaktibong demonstrasyon sa pahinang ito ay kumukuha ng totoong tanong gamit ang `POST /captcha`, at ipinapakita ang sukat ng larawan ng tanong at ang laki ng WebP. Kapag napuno na ang mga tuldok, tatawagin ang `todo.verify` para i-verify gamit ang Rust. Kung mali ang sagot, makakatanggap ng bagong tanong habang mananatili ang data ng todo list.

Kung gusto mo lang subukan ito sa loob ng browser, buksan ang offline na demonstrasyon ng [Captcha](https://webc.site/zh/ui/Captcha).

## Default na configuration para sa buong site

Pagkatapos patakbuhin ang `webc add api`, tawagin ang [init(url)](https://webc.site/zh/ui/api). Ang `ui/Captcha.hix/default.js` ay naka-bind na sa verification code popup. Responsibilidad nito ang pag-configure ng function para kumuha ng tanong; ibabalik ng adapter ang sagot sa orihinal na RPC.

Ang mga request na nangangailangan ng verification ay sunod-sunod na naka-queue. Kapag dating na sa kasalukuyang request, saka lang bubuksan ang popup at ilo-load ang verification code component; sa panahong ito, ipapakita ang `Load`. Kapag na-cancel ang request o i-unregister ang site, hindi i-mount ang verification code na hindi na valid.

## Pang-iisa ring i-enable ang verification code

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## I-customize ang pagkuha ng tanong

I-edit ang `ui/Captcha.hix/default.js`. Ang `init(fetchChallenge)` ay nagre-register ng function para kumuha ng tanong at nagbabalik ng unregister function. Ang default na `load(signal)` ay tumatanggap ng `AbortSignal` at nagbabalik ng `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Pag-click sa mga tuldok na may alon ng liwanag

Sa default, isang round lang ang bawat tanong. Ipinaagud ng component ang animated WebP na ibinalik ng server sa browser para i-play, na sunod-sunod na nagpapakita ng tatlong prompt icon. Kapag napuno na ng user ang mga tuldok, iko-encode ng adapter ang identifier ng tanong at mga coordinate ng orihinal na larawan bilang sagot, at susubukan muli ang kasalukuyang tawag. Kapag pinalitan ang tanong, aalisin ang mga temporary na address ng nakaraang animation at prompt image.

## Mga resulta ng pagkuha at pagsusumite

- Ang response body ng `POST /captcha` ay ang binary na tanong ng hix. I-decode ito ng adapter bilang `[seed, round_li, width, height]` at ipinasa sa [Captcha](https://webc.site/zh/ui/Captcha). Kapag nabigo ang request, maglalabas ito ng error.
- Gumagamit ang `send(answer)` ng naka-encode na sagot para subukan muli ang orihinal na RPC. Kapag muling nakaharap sa verification code, ibabalik nito ang mga byte ng tanong; ang empty byte array ay nangangahulugang kailangang kumuha muli ng tanong. Ang pagbabalik ng `true` ay nangangahulugang tapos na ang proseso ng verification code; ang resulta o error ng orihinal na RPC ay tatanggapin pa rin ng orihinal na tumawag.
- Kapag natanggap ng unang frame ng isang ordinaryo o streaming na request ang `STATE_CAPTCHA`, awtomatikong magbubukas ang popup. Kung mayroon nang tanong, ipapakita ito agad; hihilingin ang `POST https://api.example.com/v1/captcha` lamang kung wala pang tanong o kapag pinindot ang refresh.
- Susubukan ng client muli ang orihinal na tawag nang hiwalay, at isusulat ang sagot sa `extra_li` ng request body, na may uri na `EXTRA_CAPTCHA_ANSWER`. Direktang gagamitin ang sagot bilang binary, habang mananatili ang ibang extension. Kapag mali ang sagot, papalitan ang tanong sa parehong popup. Kapag kailangan munang mag-verify bago ipadala ang business request, tawagin ang `reqCap` o `streamCap`.
- Sunod-sunod na magbubukas ng popup ang maraming request, at bawat isa ay magpasa ng sariling sagot. Kapag isinara ang popup, matatapos ang kaukulang request bilang `AbortError`. Bago lumipat ng site, tawagin ang `unset()` para isara ang popup, kanselahin ang pila, at i-unregister ang configuration.
