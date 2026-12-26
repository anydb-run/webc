# Minimalistiese inheemse Web-DOM-primitiefbiblioteek

’n Gereedskapstel vir inheemse DOM-bewerking, gebeurteniskoppeling en idempotente opruiming in die blaaier, sonder derdeparty-afhanklikhede; vervang handgeskrewe sjabloonkode en is versoenbaar met koplose DOM-toetsing.

## Sleutelpunte vir integrasie

Nadat 'n nodus geskep is, gebruik `$on` om die loskoppelingsfunksie vir elke gebeurtenis te bewaar. Gebruik `$un(un_li, onDone)` om hulle saam te voeg tot een de-installasiefunksie; wanneer dit uitgevoer word, word hulle in omgekeerde volgorde vrygestel en daarna word `onDone` aangeroep. Wanneer 'n plaaslike vertoning vervang moet word, maak `$unClear(un_li)` slegs die huidige lys leeg; daarna kan versameling voortgesit word.

## Gebruiksvoorbeeld

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Bevestig')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Geëksporteerde API

- Node-aanmaak: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (stel outomaties `type="button"` in), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Noduslees- en -skryf: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Boomstruktuur-bediening: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Gebeurtenisse en opruiming: `$on(el, evt, fn, opt)` (ondersteun `tap -> click`-toewysing en passiewe rolluisteraars), `$hub(target, evt, fn)` (gebaseer op `WeakMap + Set`; deel ’n enkele inheemse luisteraar per teikengebeurtenis en ontkoppel outomaties wanneer die telling nul bereik), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` gee 'n herhaalbaar aanroeibare de-installasiefunksie terug. Tydens die eerste de-installasie word die skoonmaakfunksies eers in omgekeerde volgorde uitgevoer en daarna word die wortelnodus verwyder.
- `$trimChildren(el, count)` behou die eerste `count` subelemente en verwyder oortollige elemente aan die einde. Ná die lys se opdatering kan bestaande nodusse hergebruik word.
- `$onEsc(el, close, enabled?)` keer die propagering van die Esc-toets se gebeurtenis wanneer dit losgelaat word en roep `close()` aan; tydens die invoermetode se karakterinvoer word dit geïgnoreer. Wanneer 'n voorwaardelike funksie oorgedra word, word dit slegs verwerk as `enabled()` waar is; andersins word die buitenste laag toegelaat om verder te reageer. Gee die loskoppelingsfunksie terug.
- Voer `resizeBind` standaard in vanaf `dom/resize.js`. `resizeBind(resize, ...el_li)` gebruik een enkele `ResizeObserver` om verskeie nodusse dop te hou en gee die funksie terug wat die dophou verbreek.
- Maak 'n benamingde import van `watchLayout` uit `dom/resize.js`. `watchLayout(onChange, ...el_li)` luister gelyktydig na elementgrootteveranderings en die `document.fonts` laaikom-gebeurtenis, en gee 'n idempotente opruimfunksie terug.
- Benoemde invoer van `onDetach` en `onLeave` uit `dom/detach.js`. `onDetach(el, onRemove)` roep een keer terug via 'n gedeelde, traag-laai `MutationObserver` wanneer 'n gemonteerde node uit die dokument ontkoppel; `onLeave(el, onRemove)` verenig node-onthaling met `pagehide` van nie-BFCafe-bladsye en waarborg dat dit slegs een keer aktiveer word.

## Rol, wag en gelaagde sluiting

- Importeer `pointOn` as 'n standaardimport van `dom/point.js`. `pointOn(document, fn)` staan in op wyserbeweging oor die hele bladsy. As 'n element in plaas van `document` oorgedra word, word bewegings slegs op daardie element en sy kindnoods ontvang. Die hele bladsy deel dieselfde invoerbron. Wanneer inheemse wyserbywerkings ondersteun word, luister slegs een keer; in ander omgewings word muis- en raak-invoer deur 'n gedeelde laag eenvormig omgeskakel. Die terugroep lees dieselfde koördinate, wysernommer, tipe en teiken-element. Die teruggegee funksie kansleer die intekening; die luisterer word verwyder wanneer die laaste intekenaar uitstap.
- `$lang(el)` lees die taalmerk van self of die naaste voorouer. As geen verklaring bestaan nie of die merk leeg is, word `undefined` teruggegee, wat geskik is om aan die segmenteerder oor te dra.
- `$pointX(rect, event, width = 1)` en `$pointY(rect, event, height = 1)` gebruik die reeds gemeet reghoek direk en gee onderskeidelik die horisontale of vertikale koördinaat terug, sonder om die uitleg weer te lees.
- `$point(el, event, width = 1, height = 1)` omskep die wyser se posisie na `[x, y]` binne die element. Standaard word die relatiewe posisie teruggegee; deur die oorspronklike beeld se breedte en hoogte oor te dra, kan die beeldkoördinate verkry word. Desimale waardes en buitestaande waardes word behou om deurlopende berekeninge tydens sleepbewegings moontlik te maak.
- `$motionReduce()` gee 'n mediaquery-objek terug wat die stelselvoorkeur vir "minder animasie" weerspieël. Lees `.matches` om die huidige instelling te verkry en luister na `change` om op veranderinge te reageer. As die omgewing `matchMedia` nie beskikbaar het nie, word `undefined` teruggegee.
- `$reveal(view, item, block = 'nearest')` rol slegs die gespesifiseerde vertikale houer sodat die huidige opsie sigbaar word. Deur `'center'` oor te dra, kan die opsie gesentreer word. Dit is geskik vir menus, soekresultate en uittreklysse.
- `$busy(el, active)` stel of verwyder `aria-busy`. `$loadBox(host, target?)` voeg 'n [Load](https://webc.site/zh/ui/Load)-waganimasie by die houer en gee die plekhouer-nodus terug. Standaard word die plekhouer-nodus as besig gemerk; wanneer `target` oorgedra word, word eerder daardie houer gemerk. Wanneer laai voltooi is, word die plekhouer-nodus verwyder en word `$busy(target, false)` aangeroep om die toestand van die buitenste houer uit te vee.
- `$loadWait(task, signal)` vertoon 'n zweef `Load`-animasie terwyl daar op die pop-upmodule gewag word en gee die resultaat van die oorspronklike taak terug. Voer `../Load/_.js` in voordat dit gebruik word. Die animasie word verwyder wanneer die taak voltooi is of wanneer 'n kansellasiesignaal ontvang word. Die dinamiese invoer word steeds voltooi; voor montering moet `signal.aborted` nagegaan word.
- Voer `layerBind` standaard in vanaf `dom/layer.js`. Wanneer 'n vlotlaag oopgemaak word, roep `layerBind(mask, close)` aan; wanneer dit gesluit of de-geïnstalleer word, word die teruggegee skoonmaakfunksie uitgevoer. [Box](https://webc.site/zh/ui/Box) en [Side](https://webc.site/zh/ui/Side) deel dieselfde sluitingsvolgorde; Esc behandel elke keer slegs die laaste oopgemaakte vlotlaag. Deur `close` weg te laat, kan daardie laag vergrendel word om te voorkom dat die onderste laag per ongeluk gesluit word.
