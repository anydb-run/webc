# Minimalistang native na Web DOM primitive library

Isang toolset para sa native na DOM manipulation, event binding, at idempotent cleanup sa browser na walang third-party dependencies, na pumapalit sa manu-manong boilerplate code at compatible sa headless DOM testing.

## Mga Pangunahing Punto sa Pag-integrate

Pagkatapos gumawa ng node, gamitin ang `$on` para i-save ang unbind function ng bawat event. Gamitin ang `$un(un_li, onDone)` para pagsamahin ang mga ito sa isang unload function; kapag isinagawa, pakakawalan ang mga ito nang pabaliktad, at pagkatapos ay tatawagin ang `onDone`. Kung kailangang palitan ang lokal na view, ang `$unClear(un_li)` ay mag-aalis lamang ng kasalukuyang listahan, at maaari pa ring magpatuloy sa pagkolekta pagkatapos nito.

## Halimbawa ng paggamit

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Kumpirmahin')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Mga inilabas na interface

- Paglikha ng node: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (awtomatikong itinao ang `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Pagbasa at pagsulat sa node: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Mga operasyon sa tree: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Mga event at cleanup: `$on(el, evt, fn, opt)` (sumusuporta sa `tap -> click` mapping at passive scroll listening), `$hub(target, evt, fn)` (batay sa `WeakMap + Set`, nagbabahagi ng iisang native listener ayon sa target event at awtomatikong nag-a-unbind kapag umabot sa zero), `$esc(fn)`, `un = $un(un_li, onDone)`
- Ang `$unRoot(root, un_li = [])` ay nagbabalik ng isang unload function na maaaring tawagin nang paulit-ulit. Sa unang pag-unload, isasagawa muna nang pabaliktad ang mga cleanup function, at pagkatapos ay aalisin ang root node.
- Ang `$trimChildren(el, count)` ay nagpapanatili ng unang `count` na mga child element at inaalis ang sobrang mga elemento sa dulo. Pagkatapos i-update ang listahan, maaaring gamitin muli ang mga umiiral na node.
- Ang `$onEsc(el, close, enabled?)` ay pumipigil sa event bubbling at tumatawag sa `close()` kapag binitawan ang Esc; hindi ito isinasagawa habang nagta-type sa input method. Kapag ipinasa ang isang judgment function, ipoproseso lamang ito kung totoo ang `enabled()`; kung hindi, hahayaan ang outer layer na magpatuloy sa pagtugon. Nagbabalik ito ng unbind function.
- Default na ini-import mula sa `dom/resize.js` ang `resizeBind`. Ang `resizeBind(resize, ...el_li)` ay gumagamit ng iisang `ResizeObserver` para subaybayan ang maraming node, at nagbabalik ng function para putulin ang pagsubaybay.
- Mag-import ng `watchLayout` bilang named import mula sa `dom/resize.js`. Ang `watchLayout(onChange, ...el_li)` ay sabay-sabay na namonitahin ang pagbabago sa laki ng mga element at ang pangwakas na pag-load ng `document.fonts`, at nagbabalik ng isang idempotent cleanup function.
- Mga named import ng `onDetach` at `onLeave` mula sa `dom/detach.js`. Ang `onDetach(el, onRemove)` ay gumagamit ng shared na lazy-loaded `MutationObserver` upang tumawag ng isang beses kapag ang naka-mount na node ay umalis sa dokumento; ang `onLeave(el, onRemove)` ay pinagsasama ang unmount ng node at ang `pagehide` ng page na hindi nasa BFCache, upang tiyak na iisang beses lamang itong maitriggahan.

## Pag-scroll, Paghihintay, at Layered na Pagsasara

- Import ng default ang `pointOn` mula sa `dom/point.js`. Ang `pointOn(document, fn)` ay suskrib sa paggalaw ng pointer sa buong pahina. Kung ibinangko ang isang elemento sa halip sa `document`, tanggapin lamang ang paggalaw sa elemento na iyon at sa mga anak na nodo nito. Ginagamitan ng buong pahina ang iisang pinagmumulan ng input. Kung naaaksahan ang raw pointer updates, iisang beses lamang ang pagmamarunong; sa ibang mga kapaligiran, ang shared layer ang nagpapa-convert nang pinagsama ng mouse at touch input. Mababasa ng callback ang iisang set ng coordinate, pointer ID, type, at target element. Ang ibinabalik na function ay nagsasara ng subscription, at tinatanggal ang listener kapag lumabas ang huling subscriber.
- `$lang(el)` Binabasa ang language tag ng sarili o pinakamalapit na ancestor. Kung walang deklarasyon o walang laman ang tag, ibinalik ang `undefined`; angkop na ipasa sa tokenizer.
- `$pointX(rect, event, width = 1)` at `$pointY(rect, event, height = 1)` Gumagamit nang tuwirang ng naiimeasure nang rect, isinusolo ang horizontal o vertical na coordinate, at hindi na muling binabasa ang layout.
- Ang `$point(el, event, width = 1, height = 1)` ay kino-convert ang posisyon ng pointer sa `[x, y]` sa loob ng elemento. Sa default, ibinabalik nito ang relative na posisyon; kung ipapasa ang lapad at taas ng orihinal na imahe, makukuha ang coordinate sa imahe. Pinapanatili nito ang mga decimal at mga value na lumalagpas sa limitasyon para sa tuloy-tuloy na kalkulasyon habang nagda-drag.
- Ang `$motionReduce()` ay nagbabalik ng media query object para sa system preference na "bawasan ang dynamic effects". Basahin ang `.matches` para makuha ang kasalukuyang setting, at makinig sa `change` para tumugon sa mga pagbabago. Kung wala ang `matchMedia` sa environment, magbabalik ito ng `undefined`.
- Ang `$reveal(view, item, block = 'nearest')` ay nag-i-scroll lamang sa tinukoy na vertical container para mapunta ang kasalukuyang opsyon sa visible area. Kung ipapasa ang `'center'`, i-center ang opsyon. Angkop ito para sa menu, resulta ng paghahanap, at dropdown list.
- Ang `$busy(el, active)` ay nagtatakda o nag-aalis ng `aria-busy`. Ang `$loadBox(host, target?)` ay nagdaragdag ng [Load](https://webc.site/zh/ui/Load) waiting animation sa loob ng host at nagbabalik ng placeholder node. Sa default, minamarkahan nito ang placeholder node bilang busy; kung ipapasa ang `target`, minamarkahan nito ang container na iyon. Kapag tapos na ang pag-load, inaalis nito ang placeholder node at ginagamit ang `$busy(target, false)` para linisin ang state ng outer container.
- Ang `$loadWait(task, signal)` ay nagpapakita ng floating `Load` habang naghihintay sa popup module at nagbabalik ng resulta ng orihinal na task. Bago gamitin, i-import ang `../Load/_.js`. Aalisin ang animation kapag tapos na ang task o natanggap na ang cancel signal. Makukumpleto pa rin ang dynamic import; bago i-mount, dapat suriin ang `signal.aborted`.
- Default na ini-import mula sa `dom/layer.js` ang `layerBind`. Kapag binuksan ang floating layer, tatawagin ang `layerBind(mask, close)`; kapag isinara o in-unload, isasagawa ang cleanup function na ibinalik nito. Ang [Box](https://webc.site/zh/ui/Box) at [Side](https://webc.site/zh/ui/Side) ay gumagamit ng parehong pagkakasunod-sunod sa pagsasara; sa bawat pagpindot ng Esc, ang huling binuksang floating layer lamang ang poproseso. Kung lalaktawan ang `close`, mai-lock ang layer na iyon para maiwasan ang aksidenteng pagsasara sa layer sa ilalim.
