# Ychwanegu cod prawf i geisiadau hix

Mae backend Rust [hix](https://crates.io/crates/hix) yn defnyddio [hix_captcha](https://crates.io/crates/hix_captcha) i drin ceisiadau cod prawf, gan ddefnyddio [captcha_verify](https://crates.io/crates/captcha_verify) i greu a gwirio cwestiynau. Ar y llwyth blaen, mae rhedeg `webc add Captcha.hix` yn gosod y gydran cod prawf a'r ddibyniaethau rhwydwaith ar yr un pryd.

## Dangosfa leol

Yn y cyfeiriadur `demo` o'r repo Hix, rhedeg `./build.sh`, ac yna `PORT=18762 ./target/debug/hix_demo`. Mae'r dangosfa ryngweithiol ar y dudalen hon yn derbyn cwestiynau go iawn drwy `POST /captcha`, gan ddangos maint y llun cwestiwn a maint y ffeil WebP. Ar ôl i'r defnyddiwr glicio'r holl bwyntiau, galwir `todo.verify` i wirio gan Rust. Os yw'r ateb yn anghywir, caiff cwestiwn newydd, tra bydd data'r tasgau i'w gwblhau yn aros yn ddigyfnewid.

Os ydych chi eisiau profi yn y porwr yn unig, agorwch y dangosfa all-lein ar [Captcha](https://webc.site/zh/ui/Captcha).

## Gosodiadau rhagosodedig ar draws y wefan

Ar ôl rhedeg `webc add api`, galwir [init(url)](https://webc.site/zh/ui/api). Mae `ui/Captcha.hix/default.js` eisoes wedi'i gysylltu â'r ffenestr bop-up cod prawf. Dim ond ffwythiant cael cwestiynau y mae'n ei chonfiguro; mae'r atebion yn cael eu hanfon yn ôl i'r RPC gwreiddiol gan yr addasydd.

Mae ceisiadau sydd angen gwirio'n cael eu rhoi mewn ciw yn dilyn ei gilydd. Dim ond pan fydd y gil yn cyrraedd y cais cyfredol y agorir y ffenestr bop-up ac llwythir y gydran cod prawf; yn ystod y cyfnod hwn, dangosir `Load`. Os caiff y cais ei ganslo neu'r safle ei ddadgysylltu, ni fydd y cod prawf sydd wedi dod yn ddiduedd yn cael ei fowntio.

## Galluogi cod prawf ar wahân

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Addasu cael cwestiynau

Golygwch `ui/Captcha.hix/default.js`. Mae `init(fetchChallenge)` yn cofrestru'r ffwythiant cael cwestiynau ac yn dychwelyd ffwythiant dadgysylltu. Mae'r `load(signal)` rhagosodedig yn derbyn `AbortSignal` ac yn dychwelyd `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Dadlunio pwyntiau

Yn rhagosodedig, mae pob cwestiwn yn un rownd. Mae'r gydran yn anfon yr WebP animeiddiedig a ddychwelir gan y gweinydd yn syth i'r porwr i'w chwarae, gan ddangos tri eicon awgrym yn dilyn ei gilydd. Ar ôl i'r defnyddiwr glicio'r holl bwyntiau, mae'r addasydd yn codio nodiannwr y cwestiwn a chydlynoddiadau'r llun gwreiddiol fel ateb, ac yn ailgeisio'r galwad cyfredol. Pan newidi cwestiwn, rhyddhir y cyfeiriadau dros dro ar gyfer yr animeiddiad a'r lluniau awgrym blaenorol.

## Canlyniadau cael a chyflwyno cwestiynau

- Mae corff ymateb `POST /captcha` yn cwestiwn binaraidd hix. Mae'r addasydd yn ei ddehongli'n `[seed, round_li, width, height]` ac yn ei roi i [Captcha](https://webc.site/zh/ui/Captcha). Os yw'r cais yn methu, codir gwall.
- Mae `send(answer)` yn ailgeisio'r RPC gwreiddiol gyda'r ateb wedi'i godio. Pan fydd cod prawf yn cael ei wynebu eto, dychwelir byciau'r cwestiwn; mae trefniant byciau gwag yn golygu bod angen cael cwestiwn newydd. Pan dychwelir `true`, mae proses y cod prawf wedi gorffen, a bydd canlyniad busnes neu wall y RPC gwreiddiol yn dal i gael ei dderbyn gan y galwyr gwreiddiol.
- Pan fydd y ffrâm gyntaf cais arferol neu gais ffrwd yn derbyn `STATE_CAPTCHA`, agorir y ffenestr bop-up yn awtomatig. Os oes cwestiwn eisoes, dangosir ef yn syth; dim ond pan nad oes cwestiwn neu pan glicir ar adnewyddu y caiff `POST https://api.example.com/v1/captcha` ei alw.
- Mae'r cleient yn ailgeisio'r galwad gwreiddiol ar wahân, gan ysgrifennu'r ateb i `extra_li` yng nghorff y cais, gyda'r math yn `EXTRA_CAPTCHA_ANSWER`. Defnyddir y binaraidd yn uniongyrchol, tra bydd y gweddill o'r estyniadau yn aros yn ddigyfnewid. Os yw'r ateb yn anghywir, caiff y cwestiwn ei newid yn yr un ffenestr bop-up. Pan fo angen gwirio cyn anfon cais busnes, galwir `reqCap` neu `streamCap`.
- Mae ceisiadau lluosog yn agor ffenestri bop-up yn dilyn ei gilydd, ac mae pob un yn cyflwyno'i ateb ei hun. Pan gauir y ffenestr bop-up, mae'r cais cyfatebol yn dod i ben gyda `AbortError`. Cyn newid safle, galwir `unset()` i gau'r ffenestr bop-up, canslo'r ciw a dadgysylltu'r gosodiadau.
