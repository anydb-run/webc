# Bi skrolkirina ber bi jêr ve veşêre, bi skrolkirina ber bi jor ve nîşan bide

Arasteya konteynera skrolê bişopîne û bi heyaşandina pêşîlêgirtina lerizînê rewşa veşartin an nîşandana pola navigasyonê an pola amûrên asoyî çalak bike.

## Xalên girêdanê

Parametreyên pêwîst konteynera skrolkirinê û `onChange(hidden, floated)` in. `offset` cihê destpêka asêbûnê diyar dike, `delta` jî diyar dike ku piştî çiqas skrolkirinê rewşa xuyang û veşartinê diguhere. Callback tenê dema rewş biguhere tê xebitandin; dema ji rûpelê derdikevin, fonksiyona berhevkirinê ya vegerandî bixebitînin.

## Mînaka bikaranînê

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametre û nirxên vegerandî

- `scroll_view`: Elementa konteynerê ku skrola wê tê şopandin
- `onChange(hide)`: Fonksiyona vegerandina guherîna rewşê; dema bi skrolkirina ber bi jêr ve tê veşartin `true` tê şandin, dema bi skrolkirina ber bi jor ve tê nîşandan `false` tê şandin
- `offset = 48`: Hêya ewlehiya jorîn; dema mesafeya skrolê ji vê nirxê zêdetir nebe, her tim tê nîşandan
- `delta = 6`: Hêya gavên pêşîlêgirtina lerizînê; ji bo pêşîlêgirtina lêdanên pir caran, lerizînên biçûk filtre dike
- Fonksiyona paqijkirinê `unmount()` vedigere, ku ji bo rakirina girêdana şopandina skrolê tê bikaranîn
