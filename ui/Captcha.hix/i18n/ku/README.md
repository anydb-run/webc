# Gihandina koda piştrastkirinê ji bo daxwazên hix

[hix](https://crates.io/crates/hix) beşa Rust a paşxanê [hix_captcha](https://crates.io/crates/hix_captcha) bikar tîne da ku daxwazên koda piştrastkirinê bi dest bixe û bi rêya [captcha_verify](https://crates.io/crates/captcha_verify) pirs çêbike û kontrol bike. Li beşa pêşîn `webc add Captcha.hix` bimeşîne; ev yek hem pêkhateya koda piştrastkirinê hem jî girêdayiyên torê saz dike.

## Nîşandana herêmî

Di peldanka `demo` ya depoya Hix de `./build.sh` bimeşîne, paşê `PORT=18762 ./target/debug/hix_demo` bimeşîne. Nîşandana interaktîf a vê rûpelê bi `POST /captcha` pirsên rastîn distîne û pîvana wêneya pirsê û mezinahiya WebP nîşan dide. Piştî ku hemû xal tên hilbijartin, `todo.verify` tê gazîkirin û ji aliyê Rust ve tê kontrolkirin. Heke bersiv şaş be, pirsên nû tên wergirtin û daneyên karên mayî bêguher dimînin.

Heke tenê dixwazî di gerokê de biceribînî, nîşandana offline a [Captcha](https://webc.site/zh/ui/Captcha) veke.

## Rêkxistina standard a tevahiya malperê

Piştî ku `webc add api` tê meşandin, [init(url)](https://webc.site/zh/ui/api) gazî bike. `ui/Captcha.hix/default.js` jixwe pencereya koda piştrastkirinê girêdaye. Ew tenê fonksiyona wergirtina pirsan saz dike; bersiv ji aliyê adapterê ve vedigere RPC-ya orîjînal.

Daxwazên ku hewceyê piştrastkirinê ne bi rêzê tên danîn. Tenê dema ku dor digihîje daxwaza heyî, pencere vedibe û pêkhateya koda piştrastkirinê tê barkirin; di vê demê de `Load` tê nîşandan. Piştî betalkirina daxwazê an jî derketina ji malperê, koda piştrastkirinê ya êdî neçalak nayê girêdan.

## Tenê koda piştrastkirinê çalak bike

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Wergirtina pirsan bi awayê xwe

`ui/Captcha.hix/default.js` bipêve. `init(fetchChallenge)` fonksiyona wergirtina pirsan tomar dike û fonksiyoneke betalkirinê vedigire. `load(signal)` ya standard `AbortSignal` werdigire û `Promise<Uint8Array>` vedigire.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Hilbijartina bi xalên herikbar

Bi xweber her pirs ji bo yek dorê ye. Pêkhate WebP-a anîmasyonê ya ku server vedigerîne rasterast dide gerokê ji bo lêbazandinê û sê îkonên nîşandanê bi rêzê nîşan dide. Piştî ku bikarhêner hemûyan pirtikand, adapter nîşana pirsê û koordînatên wêneya orîjînal wekî bersivê kod dike û bangkirina heyî ji nû ve diceribîne. Dema pirs tê guhertin, navnîşanên demkî yên anîmasyon û wêneya nîşandana berê tên berdan.

## Encamên standina pirsê û şandina bersivê

- Laşê bersiva `POST /captcha` pirsên binary ên hix e. Adapter wê wekî `[seed, round_li, width, height]` dekod dike û dide [Captcha](https://webc.site/zh/ui/Captcha). Dema daxwaz têk diçe, xeletî tê avêtin.
- `send(answer)` bi bersiva kodkirî RPC-ya orîjînal ji nû ve diceribîne. Dema ku dîsa bi captcha re rû bi rû dimîne, byteên pirsê vedigerîne; rêzeke byte ya vala nîşan dide ku divê pirs ji nû ve bên standin. Vegerandina `true` nîşan dide ku pêvajoya captcha bi dawî bûye; encama karî an xeletiya RPC-ya orîjînal hîn jî ji aliyê bangkerê orîjînal ve tê wergirtin.
- Dema ku di çarçoveya pêşîn a daxwaza asayî an jî ya herikbar de `STATE_CAPTCHA` tê wergirtin, pencere bi xweber vedibe. Heke pirs hebe, rasterast tê nîşandan; tenê dema ku pirs tune be an pirtika nûkirinê were pirtikandin, daxwaza `POST https://api.example.com/v1/captcha` tê kirin.
- Karyar bangkirina orîjînal bi serê xwe ji nû ve diceribîne û bersivê dinivîse `extra_li` ya laşê daxwazê, bi cureya `EXTRA_CAPTCHA_ANSWER`. Bersiv rasterast wekî binary tê bikaranîn û berfirehkirinên din bêguher dimînin. Piştî bersiva şaş, di heman pencereyê de pirs tê guhertin. Dema ku pêdivî be pêşî piştrastkirin û paşê daxwaza karî were şandin, `reqCap` an `streamCap` tê bangkirin.
- Çend daxwaz bi rêzê pencereyan vedikin û her yek bersiva xwe dişîne. Dema pencere tê girtin, daxwaza têkildar bi `AbortError` bi dawî dibe. Berî guhertina malperê, `unset()` tê bangkirin da ku pencere were girtin, rêz were betalkirin û mîheng were jêbirin.
