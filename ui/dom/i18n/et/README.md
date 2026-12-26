# Minimalistiline natiivne veebi DOM primaaride raamatukogu

Natiivse brauseri DOM-operatsioonide, sündmuste sidumise ja idempotentse puhastamise tööriistade komplekt ilma kolmande isiku sõltuvusteta, mis asendab käsitsi kirjutatud šablonkoodi ja on ühilduv peata DOM testidega.

## Ühenduspunktid

Pärast sõlme loomist salvesta iga sündmuse lahtiühendusfunktsioon `$on` abil. Ühenda need `$un(un_li, onDone)` abil üheks desinstallimiseks funktsiooniks, mis käivitamisel vabastab need vastupidises järjekorras ja kutsub seejärel esile `onDone`. Kui on vaja asendada kohalikku vaadet, tühjendab `$unClear(un_li)` ainult praeguse loendi; pärast seda saab kogumist jätkata.

## Kasutusnäide

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Kinnita')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Ekspordi liides

- Sõlme loomine: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automaatselt määratleb `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Sõlmede lugemine ja kirjutamine: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$one(root, cls)`、`$find(root, cls)`、`$style(el, obj)`
- Puuoperatsioonid: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(el)`、`$clear(el)`、`$root()`
- Sündmused ja puhastamine: `$on(el, evt, fn, opt)` (toetab `tap -> click` vastendust ja passiivset kerimiskuulamist), `$hub(target, evt, fn)` (põhineb `WeakMap + Set`-il, jagab iga sihtsündmuse kohta ühte natiivset kuulajat ja eemaldab selle automaatselt, kui loendur jõuab nulli), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` tagastab korduvalt käivitatava desinstallimise funktsiooni. Esimesel desinstallimisel täidetakse esmalt puhastusfunktsioonid vastupidises järjekorras ja seejärel eemaldatakse juursõlm.
- `$trimChildren(el, count)` jätab alles esimesed `count` alamelementi ja eemaldab ülejäänud lõpus olevad elemendid. Pärast loendi uuendamist saab olemasolevaid sõlmi uuesti kasutada.
- `$onEsc(el, close, enabled?)` takistab Esc-klahvi vabastamisel sündmuse mullumist ja kutsub esile `close()`; sisestusmeetodi teksti koostamise ajal ignoreeritakse see. Tingimusfunktsiooni andmisel töödeldakse sündmust ainult siis, kui `enabled()` tagastab tõeväärtuse; muul juhul lastakse välisemal tasandil sündmusele edasi reageerida. Tagastab lahtiühendusfunktsiooni.
- Failist `dom/resize.js` imporditakse vaikimisi `resizeBind`. `resizeBind(resize, ...el_li)` jälgib ühe `ResizeObserver` abil mitut sõlme ja tagastab jälgimise katkestamise funktsiooni.
- Impordi `dom/resize.js` failist nimega `watchLayout`. `watchLayout(onChange, ...el_li)` jälgib korraga nii elementide mõõtmete muutusi kui ka `document.fonts` laadimise lõppemise sündmust ning tagastab idempotentsed puhastusfunktsioonid.
- Nimetusega import `onDetach` ja `onLeave` moodulist `dom/detach.js`. `onDetach(el, onRemove)` käivitab jagatud lahese laadimise `MutationObserver`i kaudu ühekordse tagasisideme, kui kinnitatud sõlm eraldatakse dokumentist; `onLeave(el, onRemove)` ühendab sõlme lahkumise ja BFCache-i väljaspool olevate lehtede `pagehide`-sündmuse, tagades, et sündmus käivitub ainult ühe korra.

## Kerimine, ootamine ja kihtide järjestikune sulgemine

- Vaikimisi importi `pointOn` failist `dom/point.js`. `pointOn(document, fn)` tellib sisse kogu lehe näitajaliikumised. Elemendi edastades `document`-i asemel piiratakse liikumiste vastuvõtmist ainult selle elemendi ja selle alamnoodideni. Kogu lehe jagab üht sisseseidmiku allikat. Natiivsete näitajavärskenduste toetusel toimub kuulamine ainult üks kord; teistes keskkondades teisendab jagatud kiht ühtlaseks hiire- ja puutesirde sisendid. Tagasiside lugedes on koordinaadid, näitaja number, tüüp ja sihielement ühesugused. Naasva funktsiooni kutsudes tühistatakse tellimus; viimase tellija lahkumisel eemaldatakse kuulaja.
- `$lang(el)` loeb enda või lähima eelkäija keelesildi. Kui silti pole deklareeritud või see on tühi, tagastab `undefined`, sobib edastada tokeniseerijale.
- `$pointX(rect, event, width = 1)` ja `$pointY(rect, event, height = 1)` kasutavad otse juba mõõdetud ristnurga, tagastavad eraldi horisontaalse või vertikaalse koordinaadi ega loe paigutust uuesti.
- `$point(el, event, width = 1, height = 1)` teisendab kursori asukoha elemendi siseseks `[x, y]` kahteks koordinaadiks. Vaikejuhul tagastatakse suhteline asukoht; pildi laiuse ja kõrguse andmisel saadakse pildikoordinaadid. Kümnendkohad ja piiridest väljapoole jäävad väärtused säilitatakse, et lohistamisel saaks arvutust jätkata.
- `$motionReduce()` tagastab süsteemi „dünamiilsete efektide vähendamine" eelistuse meediapäringu objektina. Hetke seadistuse saamiseks loe `.matches`; muutuste jälgimiseks kuula `change` sündmust. Kui keskkond ei toeta `matchMedia`, tagastatakse `undefined`.
- `$reveal(view, item, block = 'nearest')` kerib ainult määratud vertikaalset konteinerit, et aktiivne valik muutuks nähtavaks. Väärtusega `'center'` saab valiku keskele joondada. Sobib menüüde, otsingutulemuste ja ripploendite jaoks.
- `$busy(el, active)` seadistab või eemaldab `aria-busy`. `$loadBox(host, target?)` lisab peremeeskontainerisse [Load](https://webc.site/zh/ui/Load) ootusanimatsiooni ja tagastab hoidikusõlme. Vaikejuhul märgitakse hoidikusõlm hõivatud olekusse; `target` andmisel märgistatakse selle asemel antud konteiner. Laadimise lõppedes eemaldatakse hoidikusõlm ja `$busy(target, false)` puhastab väliskonteineri oleku.
- `$loadWait(task, signal)` kuvab ooteakenmooduli ootamisel hõljuva `Load` animatsiooni ja tagastab algse ülesande tulemuse. Enne kasutamist impordi `../Load/_.js`. Animatsioon eemaldatakse ülesande lõppedes või tühistussignaali saamisel. Dünaamiline impordimine jätkub siiski kuni lõpuni; enne kinnitamist tuleks kontrollida `signal.aborted`.
- Failist `dom/layer.js` imporditakse vaikimisi `layerBind`. Kihhi avamisel kutsutakse esile `layerBind(mask, close)`; sulgemisel või desinstallimisel täidetakse tagastatud puhastusfunktsioon. [Box](https://webc.site/zh/ui/Box) ja [Side](https://webc.site/zh/ui/Side) kasutavad ühist sulgemisjärjekorda ning Esc-klahv käsitleb iga kord ainult viimati avatud kihhi. Kui `close` jäetakse välja, lukustatakse kiht, et vältida allpool asuvate kihtide juhuslikku sulgemist.
