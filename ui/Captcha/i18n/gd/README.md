# Captcha taghadh-buain le solas ruith

A-rèir òrdugh nan comharran gu h-àrd, briog air na cruthan a-rithist san neul-ghaisg ruith. Briog air àireamh chomharraichte gus an t-uidhir sin agus na brioghan a leanas a dhì-bhualadh, no briog air a bhiatan ùrachaidh gus ceist eile fhaighinn.

Gnaigh `webc add Captcha` gus am pàirt a chur ris, a' toirt seachad cheistean agus toraidhean dearbhaidh tro airais-gairmean. Air cùl-bhall [hix](https://crates.io/crates/hix), gnaigh `webc add Captcha.hix` gu dìreach; faic [Captcha ceangal](https://webc.site/zh/ui/Captcha.hix).

## Ceangal àbhaisteach

An dèidh [api](https://webc.site/zh/ui/api) a chleachdadh gus iarrtasan a' phlana gu lèir a thòiseachadh, gheibh `Captcha.hix/default.js` cheist gu fèin-ghluasadach, fosglaidh e [Box](https://webc.site/zh/ui/Box) agus feuchaidh e an t-iarrtas tùsail a-rithist leis a' fhreagairt. Chan eil feum air an duilleag bogsa-glacaidh a chruthachadh no air gnìomh cur a-steach a chlàradh.

## Ceangal neo-eisimeileach

Tha faighinn cheistean agus cur a-steach nan gnìomhan riatanach; gach dearbhadh air a thòiseachadh gu neo-eisimeileach.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Luachan a thillear airson faighinn cheistean agus dearbhadh

Faodaidh an dà airais-gairm abairt a thilleadh gu dìreach no abairt cho-ionann a thilleadh gu neo-sheasmhach. Gheibhear na constantan bho `./ui/Captcha/_.js`.

- Thilleas `load(signal)` ceist `[seed, round_li, width, height]`. 'S e aonad sgrìobhaidh na ceiste a th' air `seed`, air a thilleadh mar a bha e nuair a chuirear a-steach; thathar a' cleachdadh pixels an ìomhaigh tùsail airson fad is àirde.
- Ann an `round_li`, tha gach cuairt mar `[kind, hint_li, image]`. Airson ceist taghadh-buain, is e `KIND_ICON` (àireamh 1) a th' air `kind`. Tha `hint_li` a' seòrsachadh Blobs SVG a-rèir òrdugh nan briogadh, agus 's e `hint_li.length` an àireamh briogadh. 'S e Blob WebP beòthachaidh a th' air `image`.
- Gabh `submit(seed, click_li, signal)` co-àraidhean tùsail air an aonachadh a-rèir cuairt `[[x, y], ...]`. Thillear `[PASS]` nuair a thèid seachad. Nuair a thillear `[RETRY]` airson freagairt mhearachd, gairtear `load` a-rithist; nuair a thillear `[RETRY, next]`, seallaidh e an ath-cheist gu dìreach. 'S e an aon fhoirmle a th' air `next` agus air a' phrìomh-thilleadh bho `load`.
- Ma tha iarrtas a' cèilleadh, bheirear earrann; air a' phàirt a tha fhathast ceangailte, gabhaidh e 3 diogan ro fhaithe ris a' cheist eile. Gabhaidh an dà airais-gairm `AbortSignal`; nuair a dhì-chuairtear, cuiridh e an t-iarrtas làithreach air dheireadh.

## Ceangal agus bogsa-glacaidh

- Thilleas `mount(dom, onDone?, challenge?)` gnìomh dhì-chuairt. Ma thèid seachad, gairtear `onDone()`.
- Fosgail `open(signal?, challenge?, dom?)` a' bhogsa-glacaidh ceangailte; thilleas e `true` nuair a thèid seachad, `false` nuair a dhùthar no cuirtear air dheireadh. Faodaidh tu ceist a tha ann mu thràth agus coineal bogsa-glacaidh shònraichte a phasachd a-steach.
- Airson aonachadh a-staigh, cleachd `const unmount = mount(dom, onDone)`; ma fhàg thu an duilleag, gairtear `unmount()`.
- Ma chuireas tu a-steach a-mhàin, faodaidh tu an t-èillidhe àbhaisteach `Captcha(dom, load, submit, onDone?, challenge?)` a chleachdadh, leis na gnìomhan faighinn cheistean agus cur a-steach air an pasachd a-rèir àite.
- Ma phasaidh tu `challenge` a chaidh a dhì-chòdachadh, faodaidh tu an chiad thogalach cheistean a leum thar.

## Sealladh ionadail

Luchdaicheas an t-sealladh faidhlichean stèidhichte bhon roinn `/captcha/` aig an làraich, a' ruith còd Rust a tha co-roinnte leis a' chùl-bhall ann an Web Worker. Tha làimhseachadh, grafaic gràinean, còdachadh WebP beòthachaidh agus dearbhadh taghadh-buain uile air an dèanamh san lorgaire; chan eil feum air ceangal ris an eadar-faighne gnothachais.

Ghabhas gach aon de an aonachadh a-staigh agus a' bhogsa-glacaidh a' cheist làithreach aca fhèin. Ma thèid ùrachadh, thèid a' cheist shaor a chur an àite; ma thig mearachd no ma dol thar an ùine, ginear ceist ùr. Ma dhùthar a' bhogsa-glacaidh no dhì-chuairtear a' phàirt, cuiridh e an Worker co-fhreagarrach air dheireadh.

Nuair a nùthaicheas an t-sealladh, gnaigh `./wasm.sh` agus `bun tests/wasm.js` san roinn `captcha_verify`, agus leudaich `captcha_verify.js` agus `captcha_verify_bg.wasm` à `npm/` gu `public/captcha/` air an làrach.

Ann an ceangal foirmeal, gineas a' chùl-bhall cheistean agus dearbhadh freagairtean; claonaidh an lorgaire a' bheòthachadh a gheibh e gu dìreach. Chan eil a' phàirt a' dèanamh ach atharrachadh co-àraidhean an ìomhaigh tùsail a-rèir raon na h-ìomhaigh; cha bhi meudachadh no ath-loidhne a' cunntadh a' bharra comharrais ann an suigh briogaidh.
