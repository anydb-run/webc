# Xwe-êrêjîya qebara tîpê ya nivîsê

Bi pîvandinê li ser canvasê veqetandî (offscreen) û plansaziya dînamîk ji bo şikandina rêzan, di bin şertê reflowa DOM a sifir de, qebara tîpê ya herî hevseng û guncav li gorî firehiya qonaxê bi awayê xwezayî tê hesibandin.

## Xalên sereke yên entegrasyonê

Exporta bingehîn: `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Dîrê dexe `[sync, stop]`. Dema `prop` tê dayîn, li guhê CSS  ya diyarkirî tê nivîsandin (mînak `'--hero-size'`); dema neyê danîn, rasterast li `fontSize` tê nivîsandin.

Pîvan dema girandinê bi awayekî rast carekê hesab dike û `watchLayout` ji `dom/resize.js` ji nû ve bikar tîne da ku bi heman demê li `ResizeObserver`, `document.fonts.ready` û `loadingdone` guhdarî bike; piştî guherîna nivîsê an zimanê `sync()` bixwîne da ku nû bike. Dema naver vala be an firehîya konteynerê `0` be, nûvekirinê terike. Dema `stop()` bixwînin, guhdarîkirinê qut dike û şêweyên inline an guhêrbarên hatine nivîsînê jê dike.

Vegihewandina algorîtmî ya saf `ui/textFit/fit.js` li DOM  ne girêdayî ye; dikare bi awayekî serbixwe were vexwendin û di ceribandinê an dema avakirinê de were dubare bikaranîn.

## Mînakên bikaranînê

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Piştî guherîna nivîsê bi destê tê bixwazkirin
sync()
// Dema derxistinê paqijkirin
stop()
```

## Parametre û dîrêx

- `el`: Elemanê nivîsê yê ku qebara tîpê lê ya xwe-êrêjk e
- `min_size = 16`: Qebarê tîpê yê herî biçûk (px)
- `max_size = 26`: Qebarê tîpê yê herî mezin (px)
- `prop = ''`: Navê guha CSS  ya armanc; heke valî be, rasterast li `el.style.fontSize` tê nivîsandin
- `max_lines = 4`: Hejmara herî zêde ya rêzan a qebûlkirî
- Dîrê dexe `[sync, stop]`: Fonksiyona hesibandina ji nû ve ya bi destê û fonksiyona paqijkirina idempotent
