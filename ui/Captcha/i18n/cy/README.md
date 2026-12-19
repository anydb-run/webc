# Gwiriadur dewis pwyntiau â golau llifol

Dilynwch y drefn a dangosir uchod, a chliciwch y tri siâp yn olynol ymhlith y cymylau sêr sy'n llifo. Gallwch ddileu'r clic hwnnw a'r holl gliciau dilynol drwy glicio'r rhif a farciwyd; gallwch newid y cwestiwn drwy glicio'r botwm adnewyddu.

Rhowch `webc add Captcha` i osod y gydran, gan ddarparu'r cwestiwn a'r canlyniad gwirio drwy galw'n ôl. Pan fyddwch yn defnyddio'r cefndir [hix](https://crates.io/crates/hix), rhowch `webc add Captcha.hix` yn uniongyrchol; gweler [cysylltu'r gwiriadur](https://webc.site/zh/ui/Captcha.hix).

## Cysylltu rhagosodedig

Ar ôl cychwyn cais ar draws y wefan gyfan gyda [api](https://webc.site/zh/ui/api), bydd `Captcha.hix/default.js` yn tynnu cwestiwn yn awtomatig, yn agor [Box](https://webc.site/zh/ui/Box), ac yn ailgeisio'r cais gwreiddiol gyda'r ateb. Nid oes angen i'r dudalen greu ffenestr bop-up na chofrestru ffwythiant anfon mwyach.

## Cysylltu annibynnol

Mae tynnu cwestiwn a'i anfon yn ddau weithred hanfodol; mae pob gwiriad yn cael ei gychwyn yn annibynnol.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Gwerthoedd dychwelyd tynnu a gwirio

Gall y ddau alw'n ôl ddychwelyd trefn yn uniongyrchol, neu ddychwelyd yr un trefn yn anghydfeithredol. Mewnforiwch y cysonion o `./ui/Captcha/_.js`.

- Dychwelir cwestiwn gan `load(signal)` fel `[seed, round_li, width, height]`. Y `seed` yw adnabyddiad y cwestiwn a anfonir yn ôl fel y mae wrth anfon; defnyddir pixelau gwreiddiol y ddelwedd ar gyfer y lled a'r uchder.
- Mae pob rownd yn `round_li` yn `[kind, hint_li, image]`. Ar gyfer cwestiwn dewis, mae'r `kind` yn `KIND_ICON` (rhif 1). Mae `hint_li` yn rhestr o SVG Blobau yn drefn y cliciau, a nifer y cliciau yw `hint_li.length`. Mae `image` yn WebP Blob animeiddiedig.
- Mae `submit(seed, click_li, signal)` yn derbyn `[[x, y], ...]` o gyfesurynnau'r ddelwedd wreiddiol wedi'u cyfuno fesul rownd. Dychwelwch `[PASS]` i lwyddo. Os yw'r ateb yn anghywir, dychwelwch `[RETRY]` i'r cydran alw `load` eto; os ydych yn dychwelyd `[RETRY, next]`, dangosir y cwestiwn nesaf yn syth. Mae fformat `next` yr un fath â fformat `load`.
- Pan fydd cais yn methu, caiff gwall ei ysgwyd; os yw'r gydran yn dal wedi'i mowntio, bydd yn disgwyl 3 eiliad cyn tynnu cwestiwn newydd. Mae'r ddau alw'n ôl yn derbyn `AbortSignal`, ac mae torri'r cais cyfredol ar daith dadmowntio.

## Mowntio a ffenestri pop-up

- Dychwelir ffwythiant dadmowntio gan `mount(dom, onDone?, challenge?)`. Galwch `onDone()` ar ôl cwblhau'n llwyddiannus.
- Mae `open(signal?, challenge?, dom?)` yn agor y ffenestr bop-up sydd wedi'i pherthyn; dychwelir `true` os llwyddir, a `false` os caiff ei chau neu ei thorrï. Gallwch ddanfon cwestiwn presennol a chynhwysydd penodol ar gyfer y ffenestr bop-up.
- Wrth fewnosod, defnyddiwch `const unmount = mount(dom, onDone)`; wrth adael y dudalen, galwch `unmount()`.
- Os mai dim ond mewnbynnu sydd ei angen, gallwch hefyd ddefnyddio'r allforio rhagosodedig `Captcha(dom, load, submit, onDone?, challenge?)`, gan ddanfon y ffwythiant tynnu cwestiwn a'r ffwythiant anfon yn ôl safle.
- Os ydych yn danfon `challenge` wedi'i ddaichodi, gellir gwneud i'r cwestiwn cyntaf gael ei orchymyn.

## Dangosydd lleol

Mae'r dangosydd yn llwytho ffeiliau statig o ddosbarth `/captcha/` y safle, ac yn rhedeg y cod Rust a rannir â'r gweinydd o fewn Web Worker. Mae'r drefn, lluniadu gronynnau, codio WebP animeiddiedig a gwirio cliciau i gyd yn cael eu cwblhau yn y porwr, heb angen cysylltu â rhyngwyneb busnes.

Mae pob un o'r moddau mewnbynnu a ffenestr bop-up yn cadw'r cwestiwn cyfredol. Bydd adnewyddu'n disodli'r hen gwestiwn, a bydd ateb anghywir neu gwestiwn wedi'i gymeradwyo'n creu cwestiwn newydd. Bydd cau'r ffenestr bop-up neu dadmowntio'r gydran yn torri'r Worker cyfatebol.

Wrth ddiweddaru'r dangosydd, rhowch `./wasm.sh` a `bun tests/wasm.js` yn y dosbarth `captcha_verify`, a chopiwch `captcha_verify.js` a `captcha_verify_bg.wasm` o `npm/` i `public/captcha/` y safle.

Wrth gysylltu'n swyddogol, y gweinydd sy'n cynhyrchu'r cwestiwn a'r ateb gwirio, ac mae'r porwr yn chwarae'r animeiddiad a dderbyniwyd yn uniongyrchol. Dim ond cyfrif cyfesurynnau'r ddelwedd wreiddiol yn ôl ardal y ddelwedd cwestiwn y mae'r gydran yn ei wneud; ni fydd graddio na newid llinellau'n ychwanegu'r bar cyfarwyddiadau at safle'r clic.
