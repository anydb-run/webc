# Piliin-Captcha na May Galaw na Liwanag

Ayos sa pagkakasunod-sunod ng mga tagubilin sa itaas, i-click nang sunud-sunod ang tatlong hugis sa loob ng gumagalaw na nebula. Kapag naka-click ang naminarkahang numero, maaari itong bawiin kasama ang lahat ng mga sumunod na pag-click; kapag naka-click ang refresh button, palalitan ang tanong.

Patakbuhin ang `webc add Captcha` para i-install ang component at magbigay ng tanong at resulta ng pag-verify gamit ang callback. Kapag ginagamit ang [hix](https://crates.io/crates/hix) bilang backend, direktang patakbuhin ang `webc add Captcha.hix`, tingnan ang [Pag-integrate ng captcha](https://webc.site/zh/ui/Captcha.hix).

## Default na Pag-integrate

Matapos i-initialize ang mga request para sa buong site gamit ang [api](https://webc.site/zh/ui/api), awtomatikong kukuha ang `Captcha.hix/default.js` ng tanong, bubuksan ang [Box](https://webc.site/zh/ui/Box), at susubukang ulitin ang orihinal na request gamit ang sagot. Hindi na kailangang gumawa ng popup o magrehistro ng submit function ang page.

## Independiyenteng Pag-integrate

Ang pagkuha ng tanong at pag-submit ay parehong kinakailangan; bawat pag-verify ay kailangang i-initialize nang hiwalay.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Mga Return Value ng Pagkuha at Pag-verify

Maaaring direktang mag-return ng array o mag-return nang asynchronous ng parehong array ang dalawang callback. I-import ang mga constant mula sa `./ui/Captcha/_.js`.

- Ibabalik ng `load(signal)` ang isang tanong na `[seed, round_li, width, height]`. Ang `seed` ay ang identifier ng tanong na ibabalik nang buo kapag nag-submit; ang lapad at taas ay batay sa orihinal na pixel ng imahe.
- Sa bawat round sa `round_li`, ang format ay `[kind, hint_li, image]`. Ang `kind` ng tanong na kinlik ay `KIND_ICON` (numero 1). Nakaayos ang `hint_li` ayon sa pagkakasunod-sunod ng pag-click at naglalaman ng mga SVG Blob; ang bilang ng pag-click ay `hint_li.length`. Ang `image` ay isang animated na WebP Blob.
- Tatanggapin ng `submit(seed, click_li, signal)` ang mga orihinal na coordinate na pinagsama ayon sa round, na nasa format na `[[x, y], ...]`. Ibabalik ang `[PASS]` kung tama. Kung mali at ibabalik ang `[RETRY]`, tatawagin muli ng component ang `load`; kung ibabalik ang `[RETRY, next]`, direktang ipapakita ang susunod na tanong. Ang format ng `next` ay kapareho ng return value ng `load`.
- Kapag nagkaroon ng error sa request, maglalabas ito ng exception; kung naka-mount pa rin ang component, maghihintay ito ng 3 segundo bago kumuha ng bagong tanong. Parehong tumatanggap ang dalawang callback ng `AbortSignal` at ititigil ang kasalukuyang request kapag na-unmount.

## Pag-mount at Popup

- Ibabalik ng `mount(dom, onDone?, challenge?)` ang isang unmount function. Pagkatapos, tatawagin ang `onDone()`.
- Ang `open(signal?, challenge?, dom?)` ay magbubukas ng naka-bind na popup. Magbabalik ito ng `true` kung matagumpay, at `false` kung isinara o itinigil. Maaaring magpasa ng umiiral na tanong at tukuyin ang container para sa popup.
- Para sa pag-embed, gamitin ang `const unmount = mount(dom, onDone)`, at tawagin ang `unmount()` kapag aalis na sa page.
- Kung kailangan lang mag-embed, maaari ring gamitin ang default export na `Captcha(dom, load, submit, onDone?, challenge?)`, at ipasa rin ang mga function para kumuha ng tanong at mag-submit ayon sa posisyon.
- Ang pagpasa ng na-decode nang `challenge` ay maaaring laktawan ang unang pagkuha ng tanong.

## Lokal na Demostrasyon

Kinakarga ng demonstrasyon ang mga static file mula sa `/captcha/` directory ng site at pinapatakbo sa loob ng Web Worker ang Rust code na ginagamit din ng server. Ang layout, pagguhit ng particle, pag-encode ng animated na WebP, at pag-verify sa pag-click ay ginagawa lahat sa browser, kaya hindi na kailangang kumonekta sa business interface.

Ang embedded view at popup ay may kanya-kanyang kasalukuyang tanong. Kapag nag-refresh, papalitan ang lumang tanong; kapag mali o nag-expire, bubuo ng bagong tanong. Kapag isinara ang popup o na-unmount ang component, ititigil ang kaukulang Worker.

Para i-update ang demonstrasyon, patakbuhin ang `./wasm.sh` at `bun tests/wasm.js` sa `captcha_verify` directory, at kopyahin ang `captcha_verify.js` at `captcha_verify_bg.wasm` mula sa `npm/` patungo sa `public/captcha/` ng site.

Sa aktwal na pag-integrate, ang server ang bubuo ng tanong at sagot para sa pag-verify, at direktang ipapalabas ng browser ang natanggap na animation. Kinakalkula lang ng component ang mga orihinal na coordinate batay sa area ng tanong; hindi isasama ng pag-scale o paglipat ng linya ang hint bar sa posisyon ng pag-click.
