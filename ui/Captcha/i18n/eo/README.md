# Kaptĉo: Lumfluanta Punktselektado

Laŭ la supraj instrukcioj, unu post alia alklaku tri figurojn en la fluanta nebulo. Alklakante jam markitan nombron, vi povas nuligi tiun kaj ĉiujn sekvajn alklakojn; alklakante la refreŝigan butonon, vi povas ŝanĝi la demandon.

Rulu `webc add Captcha` por instali la komponanton; la demando kaj la kontrolrezulto estas provizataj per revenokrioj. Kiam uzata la [hix](https://crates.io/crates/hix)-fonservo, rekte rulu `webc add Captcha.hix`; vidu [Konekto de kaptĉo](https://webc.site/zh/ui/Captcha.hix).

## Defaŭlta konekto

Post inicialigo de ĉiuj retejaj petoj per [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` aŭtomate prenos demandon, malfermos [Box](https://webc.site/zh/ui/Box) kaj provos denove la originan peton per la respondo. La paĝo ne plu bezonas krei pop-upon aŭ registri sendan funkcion.

## Sendependa konekto

La demandoakiro kaj la sendado estas ambaŭ nepraĵoj; ĉiu validigo estas memstare inicialigata.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Returnoj de la demandoakiro kaj validigo

Ambaŭ revenokrioj povas rekte returni vektoron aŭ asinkrone returni la saman vektoron. Konstantojn importu el `./ui/Captcha/_.js`.

- `load(signal)` returnas demandon `[seed, round_li, width, height]`. `seed` estas la identigilo de la demando, kiu estas sendata senŝanĝe reen dum la sendado; larĝo kaj alto estas en originalaj bildaj pikseloj.
- En `round_li` ĉiu rondo estas `[kind, hint_li, image]`. La `kind` de punktselekt-a demando estas `KIND_ICON` (numero 1). `hint_li` enhavas SVG-Blobojn laŭ alklaka sinsekvo; la nombro de alklakoj estas `hint_li.length`. `image` estas animacia WebP-Blobo.
- `submit(seed, click_li, signal)` ricevas laŭrondajn kunigitajn originalajn bildajn koordinatojn `[[x, y], ...]`. Sukceso returnas `[PASS]`. Se malĝusta respondo returnas `[RETRY]`, la komponanto ree vokas `load`; se returnas `[RETRY, next]`, ĝi rekte montras la sekvan demandon. `next` havas la saman formaton kiel la retorno de `load`.
- Kiam peto fiaskas, eraro estas ĵetata; ankoraŭ montita komponanto post 3-sekunda nombrado denove prenas demandon. Ambaŭ revenokrioj ricevas `AbortSignal` kaj ĉesas la aktualan peton ĉe malmuntado.

## Montado kaj pop-upo

- `mount(dom, onDone?, challenge?)` returnas malmuntan funkcion. Post sukceso, voku `onDone()`.
- `open(signal?, challenge?, dom?)` malfermas la ligitan pop-upon; post sukceso returnas `true`, post fermo aŭ ĉeso returnas `false`. Oni povas transdoni jam ekzistantan demandon kaj specifan pop-upan ujon.
- Por enmeto uzu `const unmount = mount(dom, onDone)`; forlasante la paĝon, voku `unmount()`.
- Se necesas nur enmeto, oni povas ankaŭ uzi la defaŭltan eksporton `Captcha(dom, load, submit, onDone?, challenge?)`, transdonante la demandoakiran kaj sendan funkciojn laŭvice.
- Transdonante jam malkoditan `challenge`, oni povas preterlasi la unuan demandoakiron.

## Loka demonstrado

La demonstrado ŝargas statikajn dosierojn el la katalogo `/captcha/` de la retejo kaj rulas en Web Worker la Rustan kodon komunan kun la fonservo. Aranĝo, partikla desegnado, kodado de animacia WebP kaj kontrolado de punktselektado estas ĉiuj farataj en la retumilo, sen bezono konektiĝi al komerca interfaco.

La enmetita versio kaj la pop-upo ambaŭ tenas sian propran aktualan demandon. Refreŝigo anstataŭigas la malnovan demandon; malĝusta aŭ eksvalidiĝinta respondo generas novan demandon. Fermando de la pop-upo aŭ malmuntado de la komponanto ĉesas la respondan Worker.

Por ĝisdatigi la demonstradon, rulu `./wasm.sh` kaj `bun tests/wasm.js` en la katalogo `captcha_verify`, kaj kopiu kune `captcha_verify.js` kaj `captcha_verify_bg.wasm` el `npm/` al la katalogo `public/captcha/` de ĉi tiu retejo.

Dum oficiala konekto, la fonservo generas la demandon kaj la validigan respondon, kaj la retumilo rekte ludas la ricevitan animacion. La komponanto nur konvertas la originalajn bildajn koordinatojn laŭ la areo de la demandobildo; skaloŝanĝo aŭ linioŝanĝo ne inkluzivas la indikbendon en la alklakajn poziciojn.
