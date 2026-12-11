# Kerimisel alla peidetakse, üles kerimisel näidatakse

Jälgib keritava konteineri suunda ja aktiveerib debounsi lävendi abil navigeerimisriba või hõljuva tööriistariba peitmise või näitamise oleku.

## Kasutusnäide

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parameetrid ja tagastusväärtused

- `scroll_view`: kerimist jälgiv konteinerielement
- `onChange(hide)`: oleku muutumise tagasisidefunktsioon; alla kerimisel peitmiseks edastatakse `true`, üles kerimisel näitamiseks `false`
- `offset = 48`: ülemine ohutusläv, kui kerimiskaugus seda väärtust ei ületa, hoitakse element alati nähtaval
- `delta = 6`: debounsi sammuläv, filtreerib väikesed vibratsioonid, et vältida sagedast vilkumist
- Tagastab puhastusfunktsiooni `unmount()`, mis eemaldab kerimise jälgimise
