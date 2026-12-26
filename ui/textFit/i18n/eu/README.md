# Testuaren letra-tamainaren egokitzapena

Pantaila-kanpoko kanbasarekin neurtuz eta programazio dinamikoarekin lerroak hautsiz, DOM berfluxurik gabe automatikoki kalkulatzen du letra-tamainarik orekatuena eta edukiontziaren zabalerara ondoen egokitzen dena.

## Integrazio-puntu nagusiak

Lehenespenez `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)` esportatzen du. `[sync, stop]` itzultzen du. `prop` pasatzen bada, adierazitako CSS aldagaian idazten du (adibidez, `'--hero-size'`); ez bada ematen, zuzenean `fontSize` idazten du.

Osagaiak muntatzean berehala behin bat kalkulatu eta `dom/resize.js`-eko `watchLayout` berrerabili `ResizeObserver`, `document.fonts.ready` eta `loadingdone` aldi berean behar ahal izateko; testua edo hizkuntza aldatu ondoren `sync()` deitu eguneratzeko. Edukia hutsa bada edo ontziaren zabalera `0` bada, eguneratzea saltzatuko da. `stop()` deitzean entzunak deskonektatuko dira eta idatziak dauden estilo barnekoak edo aldagaiak garbituko dira.

Algoritmo hutsaren sarrera `ui/textFit/fit.js` ez da DOMen mende, eta bereiz inporta daiteke probetan edo eraikuntza-fasean berrerabiltzeko.

## Erabilera-adibidea

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Testua aldatu ondoren eskuz abiarazi
sync()
// Desmuntatzean garbitu
stop()
```

## Parametroak eta itzulera-balioa

- `el`: letra-tamaina automatikoki egokitu behar duen testu-elementua
- `min_size = 16`: gutxieneko letra-tamaina (px)
- `max_size = 26`: gehieneko letra-tamaina (px)
- `prop = ''`: helburuko CSS aldagaiaren izena; hutsik badago, `el.style.fontSize` idazten du
- `max_lines = 4`: onartutako lerro-kopuru handiena
- `[sync, stop]` itzultzen du: eskuz birkalkulatzeko funtzioa eta garbiketa idempotentea egiteko funtzioa
