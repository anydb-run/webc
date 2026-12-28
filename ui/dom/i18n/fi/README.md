# Minimalistinen natiivi Web-DOM-primitiivikirjasto

Työkalukokoelma selaimen natiiveja DOM-operaatioita, tapahtumien sitomista ja idempotenttia siivousta varten ilman kolmansien osapuolten riippuvuuksia. Korvaa käsin kirjoitetun boilerplate-koodin ja toimii headless-DOM-testauksessa.

## Yhdistämisen avainkohdat

Kun solmu on luotu, tallenna kunkin tapahtuman irrotustoiminto `$on`-funktiolla. Yhdistä ne `$un(un_li, onDone)`-funktiolla yhdeksi poistotoiminnoksi; suoritettaessa ne vapautetaan käänteisessä järjestyksessä ja sen jälkeen kutsutaan `onDone`. Kun paikallinen näkymä on vaihdettava, `$unClear(un_li)` tyhjentää vain nykyisen luettelon, minkä jälkeen keräämistä voidaan jatkaa.

## Käyttöesimerkki

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Vahvista')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Viedyt rajapinnat

- Solmun luonti: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (asettaa automaattisesti `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Solmujen luku ja kirjoitus: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$one(root, cls)`、`$find(root, cls)`、`$style(el, obj)`
- Puumuotoiset operaatiot: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(el)`、`$clear(el)`、`$root()`
- Tapahtumat ja siivous: `$on(el, evt, fn, opt)` (tukee `tap -> click` -kartoitusta ja passiivista vierityskuuntelua), `$hub(target, evt, fn)` (jakaa `WeakMap + Set` -toteutuksella yhden natiivin kuuntelijan kutakin kohde–tapahtuma-yhdistelmää kohti ja irrottaa sen automaattisesti kuuntelijoiden määrän nollautuessa), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` palauttaa useaan kertaan kutsuttavan poistotoiminnon. Ensimmäisellä poistolla suoritetaan ensin puhdistustoiminnot käänteisessä järjestyksessä ja poistetaan sitten juurisolmu.
- `$trimChildren(el, count)` säilyttää ensimmäiset `count` alkelementtiä ja poistaa ylimääräiset päätteessä olevat alkelementit. Luettelon päivittämisen jälkeen käytössä olevia solmuja voidaan käyttää uudelleen.
- `$onEsc(el, close, enabled?)` estää tapahtuman kuplimisen Esc-näppäimen vapautuessa ja kutsuu `close()`-funktiota; tekstinsyöttötilanteessa toiminto ohitetaan. Jos mukana annetaan arviointifunktio, tapahtumaa käsitellään vain, jos `enabled()` palauttaa totta; muussa tapauksessa ulompi taso jatkaa reagointia. Palauttaa irrotustoiminnon.
- `dom/resize.js`-moduulista tuodaan oletusarvoisesti `resizeBind`. `resizeBind(resize, ...el_li)` käyttää yhtä `ResizeObserver`-seurantaa useiden solmujen seuraamiseen ja palauttaa seurannan katkaisevan toiminnon.
- Tuota `watchLayout` nimettynä tiedostosta `dom/resize.js`. `watchLayout(onChange, ...el_li)` kuuntelee yhtä aikaa elementin koon muutoksia ja `document.fonts`-latauksen valmiutustapahtumia, ja palauttaa idempotentin siistimisfunktion.
- `dom/detach.js`:sta tuodaan nimikkeistetysti `onDetach` ja `onLeave`. `onDetach(el, onRemove)` käyttää jaettua myöhäisladattavaa `MutationObserver`:iä ja kutsuu takaisinkutsun kerran, kun liitetty solmu irtoaa dokumentista. `onLeave(el, onRemove)` yhdistää solmun irrotuksen BFCacheen kuulumattomien sivujen `pagehide`-tapahtuman ja takaa, että se laukaisee vain kerran.

## Vieritys, odotus ja kerrosten sulkeminen

- Vie `pointOn` oletusvientenä tiedostosta `dom/point.js`. `pointOn(document, fn)` tilaa osoittimen liikkumisen koko sivulla. Elementin siirto `document`in sijaan rajaa liikkeiden vastaanottamisen kyseiselle elementille ja sen tytäsolmuille. Koko sivu käyttää samaa syöttölähdettä. Jos alkuperäiset osoitinpäivitykset tuetaan, kuuntelu rekisteröidään vain kerran; muissa ympäristöissä jaettu kerros muuntaa hiiri- ja kosketuspannan syötteet yhdenmukaisesti. Takaisinkutsu lukee samat koordinaatit, osoittimen tunnuksen, tyypin ja kohdeelementin. Kutsun palauttama funktio peruuttaa tilauksen, ja viimeisen tilaajan poistuessa kuuntelija poistetaan.
- `$lang(el)` lukee elementin tai lähimmän esi-isän kielimerkinnän. Jos määrittelyä ei ole tai merkkinnästä on tyhjä, palauttaa `undefined`, joka sopii tokenisoijan syötteeksi.
- `$pointX(rect, event, width = 1)` ja `$pointY(rect, event, height = 1)` käyttävät suoraan jo mitattua suorakulmiota ja palauttavat vain vaakasuoran tai pystysuuren koordinaatin, ilman asettelun uudelleen lukemista.
- `$point(el, event, width = 1, height = 1)` muuntaa osoittimen sijainnin elementin sisäiseksi `[x, y]`-koordinaatiksi. Oletusarvoisesti palautetaan suhteellinen sijainti; kun mukana annetaan alkuperäisen kuvan leveys ja korkeus, saadaan kuvakoordinaatit. Desimaalit ja rajojen ulkopuolelle jäävät arvot säilytetään, jotta vetämistä voidaan laskea jatkuvasti.
- `$motionReduce()` palauttaa järjestelmän "pienennä dynaamisia vaikutuksia" -asetusta vastaavan mediaquery-objektin. Lue `.matches`-ominaisuudesta nykyinen asetus ja kuuntele `change`-tapahtumaa muutosten seuraamiseksi. Jos ympäristössä ei ole `matchMedia`-toimintoa, palautetaan `undefined`.
- `$reveal(view, item, block = 'nearest')` vierittää vain määritettyä pystysuuntaista sisältöaluetta, jotta nykyinen vaihtoehto tulee näkyviin. Kun mukana annetaan `'center'`, vaihtoehto keskitetään näkyvälle alueelle. Soveltuu valikoihin, hakutuloksiin ja pudotusluetteloihin.
- `$busy(el, active)` asettaa tai poistaa `aria-busy`-attribuutin. `$loadBox(host, target?)` lisää isäntäelementtiin [Load](https://webc.site/zh/ui/Load)-odotusanimaation ja palauttaa paikanvaraussolmun. Oletusarvoisesti paikanvaraussolmu merkitään kiireiseksi; kun mukana annetaan `target`, kiireiseksi merkitään sen sijaan kyseinen sisältöalue. Kun lataus päättyy, paikanvaraussolmu poistetaan ja ulomman sisältöalueen tila tyhjennetään `$busy(target, false)`-funktiolla.
- `$loadWait(task, signal)` näyttää odotettaessa ponnahdusikkunamoduulia kelluvan `Load`-animaation ja palauttaa alkuperäisen tehtävän tuloksen. Tuota `../Load/_.js` ennen käyttöä. Animaatio poistetaan, kun tehtävä päättyy tai kun vastaanotetaan keskeytysmerkki. Dynaaminen tuonti suoritetaan silti loppuun, joten ennen kiinnittämistä on tarkistettava `signal.aborted`.
- `dom/layer.js`-moduulista tuodaan oletusarvoisesti `layerBind`. Kun ponnahduskerros avataan, kutsutaan `layerBind(mask, close)`-funktiota; sulkemisen tai poistamisen yhteydessä suoritetaan palautettu puhdistustoiminto. [Box](https://webc.site/zh/ui/Box) ja [Side](https://webc.site/zh/ui/Side) käyttävät samaa sulkemisjärjestystä, ja Esc-näppäin käsittelee kerrallaan vain viimeksi avatun ponnahduskerroksen. Kun `close` jätetään pois, kyseinen kerros lukitaan, jolloin alemman kerroksen vahingollinen sulkeminen estyy.
