# Llyfrgell fân-fyw DOM gwreiddiol ar gyfer y we

Set o offer gwreiddiol y porwr ar gyfer gweithredu DOM, rhwymo digwyddiadau a glanhau idempotent heb unrhyw ddibyniaethau trydydd parti, yn disodli cod sampl ysgrifennedig â llaw ac yn gydnaws â phrofiadau DOM di-anglodd.

## Pwyntiau cysylltu allweddol

Ar ôl creu nod, defnyddiwch `$on` i gadw ffwythiant dadgymeriannu pob digwyddiad. Defnyddiwch `$un(un_li, onDone)` i'w cyfuno'n un ffwythiant dadlwytho; ar weithredu, ryddheir y rhain mewn trefn wrthdro ac yna caiff `onDone` ei galw. Pan fydd angen disodli'r golwg leol, dim ond y rhestr bresennol y mae `$unClear(un_li)` yn ei glirio, a gellir parhau i gasglu ar ôl hynny.

## Enghraifft o ddefnydd

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Cadarnhau')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Rhyngwynebau allforio

- Creu nōdau: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (yn gosod `type="button"` yn awtomatig), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Darllen a ysgrifennu nodau: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$one(root, cls)`、`$find(root, cls)`、`$style(el, obj)`
- Gweithrediadau coeden: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(el)`、`$clear(el)`、`$root()`
- Digwyddiadau a glanhau: `$on(el, evt, fn, opt)` (yn cefnogi mapio `tap -> click` a gwrando ar sgrolio pasif), `$hub(target, evt, fn)` (yn seiliedig ar `WeakMap + Set` i rannu un gwrthrych gwreiddiol ar gyfer digwyddiadau'r un targed ac yn datgysylltu'n awtomatig pan fydd y cyfrif yn sero), `$esc(fn)`, `un = $un(un_li, onDone)`
- Mae `$unRoot(root, un_li = [])` yn dychwelyd ffwythiant dadlwytho y gellir ei alw droeon. Ar y dadlwythiad cyntaf, gweithredir y ffwythiannau clirio mewn trefn wrthdro yn gyntaf, ac yna tynnir y nod craidd.
- Mae `$trimChildren(el, count)` yn cadw'r `count` is-elfen gyntaf ac yn tynnu'r elfennau diwethaf ychwanegol. Ar ôl diweddaru'r rhestr, gellir aildefnyddio nodau presennol.
- Mae `$onEsc(el, close, enabled?)` yn atal ffrwdio ar ryddhau Esc ac yn galw `close()`, ond yn anwybyddu hyn tra bod y dull mewnbwn yn adeiladu testun. Pan dderbynnir ffwythiant penderfynu, dim ond pan fydd `enabled()` yn wir y caiff ei drin; mewn amgylchiadau eraill, gadaelir i'r haen allanol barhau i ymateb. Mae'n dychwelyd ffwythiant dadgymeriannu.
- Mae `resizeBind` yn cael ei fewnforio'n ddiofyn o `dom/resize.js`. Mae `resizeBind(resize, ...el_li)` yn defnyddio un `ResizeObserver` i fanylonio sawl nod ac yn dychwelyd ffwythiant i dorri'r fanyloniant.
- Mewnfuddglaniad enw'n `watchLayout` o `dom/resize.js`. `watchLayout(onChange, ...el_li)` yn gwylio newidiadau maint elfennau a digwyddiad cwblhau llwytho `document.fonts` ar un pryd, yn dychwelyd ffwythiant glanhau idempotent.
- Mewneillio enwaydd `onDetach` a `onLeave` o `dom/detach.js`. Mae `onDetach(el, onRemove)` yn defnyddio `MutationObserver` cymhag a lwythir araf i galw atunol unwaith pan fydd nōd sydd wedi'i osod yn gadael y ddogfen; mae `onLeave(el, onRemove)` yn cyfuno datgysylltu nōd a `pagehide` tudalennau heb BFCache, gan sicrhau mai unwaith yn unig y mae'n cael ei driglo.

## Sgrolio, aros a chau haenau

- Allforir `pointOn` yn rhagosodol o `dom/point.js`. Tanysgrifir `pointOn(document, fn)` at symudiad pwyntydd y tudalen gyfan. Os cyflwynir elfen yn lle `document`, cawn symudiad ar yr elfen honno a'i nodiadau plant yn unig. Rhannir yr un ffynhonnell mewnian gan y tudalen gyfan. Pan gefnir diweddariadau pwyntydd gwreiddiol, golygir dim ond unwaith; mewn amgylcheddau eraill, mae'r haen gyfrannu yn trawsnewid mewnbazi llygoden a thogydd yn unffurf. Darllennir gan yr ad-destyrrwr yr un set o gyfesurynnau, rhif pwyntydd, math a'r elfen darged. Cansloir tanysgrifiad drwy'r ffwythiant a ddelir gan y galw; pan wnaeth y diwedd tanysgryfwr adael, dileir y golygwr.
- Mae `$lang(el)` yn darllen label iaith ei hun neu'r hynafyn agosaf. Pan nad oes datganiad neu bod y label yn wag, mae'n dychwelyd `undefined`, sy'n addas i'w gyflwyno i dtokeniser.
- Mae `$pointX(rect, event, width = 1)` a `$pointY(rect, event, height = 1)` yn defnyddio'r petrygl mesuredig yn uniongyrch, gan ddychwelyd cyfesuriant llorweddol neu fertig ar wahân, heb darllen y trefniad eto.
- Mae `$point(el, event, width = 1, height = 1)` yn trosi safle'r pwyntiwr i `[x, y]` o fewn yr elfen. Fel arfer, mae'n dychwelyd safle cymharol; os cyflwynir lled a uchder y ddelw wreiddiol, gellir cael cyfesurynnau ddelw. Cadwir ffraciynau a gwerthoedd y tu hwnt i'r ystod er mwyn cyfrifo parhaus wrth ddal.
- Mae `$motionReduce()` yn dychwelyd gwrthrych ymholiad cyflwr ar gyfer dewis y system i «leihau effeithiau symud». Darllenwch `.matches` i gael y gosodiad presennol, a gwrando ar `change` i ymateb i newidiadau. Os nad yw `matchMedia` yn bresennol yn yr amgylchedd, mae'n dychwelyd `undefined`.
- Mae `$reveal(view, item, block = 'nearest')` yn sgrolio dim ond y cynhwysydd fertigol penodol er mwyn dod â'r dewis presennol i'r ardal weledol. Os cyflwynir `'center'`, canolbwyntiwch y dewis. Mae'n addas ar gyfer dewisfyrddau, canlyniadau chwiliadau a rhestrau disgyn.
- Mae `$busy(el, active)` yn gosod neu'n tynnu `aria-busy`. Mae `$loadBox(host, target?)` yn ychwanegu animeiddiad aros [Load](https://webc.site/zh/ui/Load) i'r cynhaliwr ac yn dychwelyd y nod cadw lle. Fel arfer, caiff y nod cadw lle ei farcio fel prysur; os cyflwynir `target`, caiff y cynhwysydd hwnnw ei farcio yn lle hynny. Pan fydd y llwythiad yn gorffen, tynnir y nod cadw lle ac defnyddir `$busy(target, false)` i glirio cyflwr y cynhwysydd allanol.
- Mae `$loadWait(task, signal)` yn dangos `Load` arnofiwr wrth aros am fodiwl ffenestr ymddangosiadol ac yn dychwelyd canlyniad y tasg wreiddiol. Cyn defnyddio, mewnforiwch `../Load/_.js`. Tynnir yr animeiddiad pan fydd y tasg yn gorffen neu pan dderbynnir signal canslo. Bydd y mewnforiad dynamol yn dal i orffen, felly gwiriwch `signal.aborted` cyn ei seilio.
- Mae `layerBind` yn cael ei fewnforio'n ddiofyn o `dom/layer.js`. Pan fydd haen yn agor, galwch `layerBind(mask, close)`; pan fydd yn cau neu'n cael ei dadlwytho, gweithredwch y ffwythiant clirio a ddychwelir. Mae [Box](https://webc.site/zh/ui/Box) a [Side](https://webc.site/zh/ui/Side) yn rhannu'r un drefn cau; bob tro y caiff Esc ei ryddhau, dim ond yr haen agored olaf y caiff ei thrin. Os caiff `close` ei heithrio, caiff yr haen honno ei chludo i atal cau haenau isod yn ddamweiniol.
