# Vêrîfîkasyona Hilbijartina Xalên Ronahiyê

Li gorî rêza nîşanan li jor, di nav stêrkbarana herikbar de sê şêwe bi rêzê bipijînin. Bi pêlkirina hejmarên nîşankirî vê pêlkirin û hemû pêlînên piştre têne betal kirin; bi pêlkirina bişkoka nûkirinê pirsê tê guhertin.

Ji bo sazkirina pêkhateyê `webc add Captcha` bimeşînin û bi rêya callbackê pirs û encama lêkolînê peyda bikin. Dema ku backendê [hix](https://crates.io/crates/hix) bikar tînin, rasterast `webc add Captcha.hix` bimeşînin; ji bo zêdetir agahî binêre [Girêdana Vêrîfîkasyonê](https://webc.site/zh/ui/Captcha.hix).

## Girêdana Standard

Pîştî ku bi [api](https://webc.site/zh/ui/api) daxwazên tevahiya malperê dest pê dikin, `Captcha.hix/default.js` bixweber pirsê distîne, [Box](https://webc.site/zh/ui/Box) vedike û bi bersivê daxwaza berê ji nû ve dimeşîne. Rûpel êdî hewce nake dergehê biafirîne an fonksiyona şandinê tomar bike.

## Girêdana Serbixwe

Hem bistîna pirsê hem jî şandina wê pêdiviya bingehîn e; her vêrîfîkasyon bi awayekî serbixwe tê destpêkirin.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Nirxên Vegerandî yên Bistîna Pirsê û Lêkolînê

Her du callback jî dikarin rasterast rêzek vegerînin an jî bi awayekî asînkron heman rêzê vegerînin. Sabîtan ji `./ui/Captcha/_.js` tên importkirin.

- `load(signal)` pirsêk wekî `[seed, round_li, width, height]` vegerîne. `seed` nîşanderê pirsê ye ku dema şandinê bêyî guhertinê tê vegerandin; firehî û bilindahî li gorî pikselên wêneya orîjînal tên diyarkirin.
- Di `round_li` de her dor wekî `[kind, hint_li, image]` e. `kind` ya pirsên hilbijartina bi klîkê `KIND_ICON` e (hejmar 1). `hint_li` li gorî rêza klîkan SVG Blob rêz dike, û hejmara klîkan `hint_li.length` e. `image` Blob-a WebP ya anîmasyonê ye.
- `submit(seed, click_li, signal)` koordînatên wêneya orîjînal ên li gorî doran yekxistî `[[x, y], ...]` werdigire. Dema serkeftî `[PASS]` vedigere. Dema ku bersiv şaş be û `[RETRY]` were vegerandin, pêkhate dîsa `load` bang dike; dema ku `[RETRY, next]` were vegerandin, pirsa din rasterast tê nîşandan. `next` heman formata vegerandinê ya `load` heye.
- Dema ku daxwaz bi xeletiyê re rû bi rû dibe, xeletî tê avêtin; pêkhateya ku hîn jî hatiye girêdan piştî demjimêreke 3 saniyeyî pirsa din distîne. Her du callback jî `AbortSignal` werdigirin û dema ku tê rakirin, daxwaza heyî tê rawestandin.

## Girêdan û pencereya pop-up

- `mount(dom, onDone?, challenge?)` fonksiyona rakirinê vedigere. Piştî serkeftinê `onDone()` tê bangkirin.
- `open(signal?, challenge?, dom?)` pencereya pop-up a girêdayî vedike. Piştî serkeftinê `true` vedigere; piştî girtin an rawestandina daxwazê `false` vedigere. Dikare pirsa heyî û konteynereke diyarkirî ya pop-up were şandin.
- Dema ku tê embedkirin, `const unmount = mount(dom, onDone)` bi kar bînin; dema ku ji rûpelê derdikevin, `unmount()` bang bikin.
- Dema ku tenê embedkirin pêwîst e, dikare exporta standard `Captcha(dom, load, submit, onDone?, challenge?)` jî were bikaranîn; fonksiyonên standina pirsê û şandina bersivê jî li gorî cihê wan tên şandin.
- Heke `challenge` ya dekodekirî were şandin, dikare gava yekem a standina pirsê were derbas kirin.

## Nîşandana herêmî

Nîşandan pelên statîk ji peldanka `/captcha/` ya malperê bar dike û di hundirê Web Worker de koda Rust a ku bi server re tê parvekirin dixebitîne. Sazkirina rûpelê, xêzkirina parçikan, kodkirina WebP ya anîmasyonê û piştrastkirina hilbijartinê hemû di hundirê gerokê de tên kirin; tu pêwîstî bi girêdana bi API-ya karûbarê re tune ye.

Embedkirin û pencereya pop-up her yek pirsa heyî diparêzin. Nûkirina rûpelê pirsa kevn diguherîne; bersiva şaş an pirsa kevnbûyî pirseke nû diafirîne. Girtina pencereya pop-up an rakirina pêkhateyê Worker-a têkildar rawestîne.

Dema ku nîşandan tê nûkirin, di peldanka `captcha_verify` de `./wasm.sh` û `bun tests/wasm.js` bimeşînin; paşê `captcha_verify.js` û `captcha_verify_bg.wasm` ji `npm/` bi hev re kopî bikin bo `public/captcha/` ya vê malperê.

Dema ku tê girêdana fermî, server pirsên û bersivên piştrastkirinê diafirîne, gerok jî anîmasyona wergirtî rasterast pêşkêş dike. Pêkhate tenê li gorî herêma wêneya pirsê koordînatên wêneya orîjînal hesab dike; mezinanîn an veguhastina rêzê rêza nîşanan nav cihê klîkan naxînin.
