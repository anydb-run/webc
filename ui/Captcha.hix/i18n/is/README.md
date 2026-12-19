# Aðgangsvottun fyrir hix-fyrirspurnir

Rust-bakendinn fyrir [hix](https://crates.io/crates/hix) notar [hix_captcha](https://crates.io/crates/hix_captcha) til að vinna úr aðgangsvottunarfyrirspurnum og [captcha_verify](https://crates.io/crates/captcha_verify) til að búa til og sannreyna spurningar. Á framenda keyrirðu `webc add Captcha.hix`, sem setur jafnframt upp aðgangsvottunarþáttinn og netháðleikana.

## Staðbundin sýning

Keyrðu `./build.sh` í `demo`-möppu Hix-vöruhússins og keyrðu síðan `PORT=18762 ./target/debug/hix_demo`. Víxlanasýningin á þessari síðu sækir raunverulegar spurningar með `POST /captcha` og sýnir stærð spurningarmyndarinnar og WebP-stærð hennar. Þegar öll merki hafa verið valin er `todo.verify` kallað og Rust-sniðið sannreynir svarið. Ef svarið er rangt fæst ný spurning en gögnin um eftirfarandi verkefni haldast óbreytt.

Ef þú vilt aðeins prófa þetta í vafranum skaltu opna afskiptasýninguna án nettengingar fyrir [Captcha](https://webc.site/zh/ui/Captcha).

## Gjöfarsamstilling fyrir allan vefinn

Eftir að keyra `webc add api` skaltu kalla [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` er þegar bundið við sprettiglugga aðgangsvottunar. Hann sér aðeins um að stilla fallið sem sækir spurningar; aðlögunarlagið sendir svörin aftur til upprunalegs RPC-ferils.

Fyrirspurnir sem þurfa sannprófun eru settar í röð. Sprettilugginn og aðgangsvottunarþátturinn eru aðeins opnaðir þegar röðin kemur að viðkomandi fyrirspurn og á meðan birtist `Load`. Ef fyrirspurn er hætt eða staðsetning aflýst er engin úrelt aðgangsvottun fest við.

## Virkja aðgangsvottun aðskilið

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Sérsniðin sækning spurninga

Breyttu `ui/Captcha.hix/default.js`. `init(fetchChallenge)` skráir fallið sem sækir spurningar og skilar afturkallsfalli. Sjálfgefna `load(signal)` tekur við `AbortSignal` og skilar `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Val með fljótandi birtum

Sjálfgefið er að hver spurning sé í einni umferð. Þátturinn lætur vafrann spila beint þá WebP-hreyfimynd sem þjónninn skilar og sýnir þrjár vísbendingarmyndir í röð. Þegar notandinn hefur valið öll merki kóðar aðlögunarlagið spurningarauðkennið og hnit upprunamyndarinnar sem svar og reynir aftur á sömu köllun. Þegar spurning er skipt út eru tímabundnu slóðirnar að fyrri hreyfimyndinni og vísbendingarmyndunum losaðar.

## Niðurstöður sækningar og sendingar spurninga

- Vörpunin við `POST /captcha` inniheldur spurninguna í hix-tvíundarformi. Aðlögunarlagið afkóðar hana í `[seed, round_li, width, height]` og sendir hana til [Captcha](https://webc.site/zh/ui/Captcha). Ef fyrirspurnin mistekst er villa kastað.
- `send(answer)` reynir aftur á upprunalegu RPC-ferlið með kóðuðu svarinu. Ef aðgangsvottun krefst aftur er skilað byte-röð spurningarinnar; tóm byte-röð merkir að ný spurning þarf að vera sótt. `true` merkir að aðgangsvottunarferlið er lokið; viðtakandi upprunalegs RPC-ferlis tekur áfram við viðskiptaniðurstöðu eða villu.
- Við venjulegar eða streymdar fyrirspurnir opnast sprettiglugginn sjálfkrafa þegar fyrsta rammann berst með `STATE_CAPTCHA`. Ef spurning er þegar til staðar er hún sýnd beint; annars er `POST https://api.example.com/v1/captcha` sótt aðeins þegar spurning vantar eða endurnýjun er valin.
- Viðskiptavinurinn getur reynt upprunalegu köllunina að nýju aðskilið og skrifað svarið í `extra_li` í fyrirspurnarhlutanum, með gerðinni `EXTRA_CAPTCHA_ANSWER`. Svarið er notað beint í tvíundarformi en önnur viðbætur haldast óbreytt. Ef svarið er rangt er ný spurning sýnd í sama sprettiglugga. Þegar þarf að sannreyna fyrirspurn áður en hún er send skaltu kalla `reqCap` eða `streamCap`.
- Sprettiluggar opnast í röð fyrir hverja fyrirspurn og hver þeirra sendir sitt svar. Þegar sprettigluggi er lokað lýkur viðkomandi fyrirspurn með `AbortError`. Áður en skipt er um staðsetningu skaltu kalla `unset()` til að loka sprettiglugganum, hætta röðuninni og aflýta stillingunni.
