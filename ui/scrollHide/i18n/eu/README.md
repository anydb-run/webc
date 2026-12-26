# Desplazamendua beherantz: ezkutatu; gorantz: erakutsi

Zaindu scroll-ontziaren norabidea, debouncing-ko atalasearekin nabigazio-barraren edo irtendako tresna-barraren ezkutatzeko edo erakusteko egoera abiaraziz.

## Konexio-puntu nagusiak

Beharrezko parametroak irristagailuaren edukiontzia eta `onChange(hidden, floated)` dira. `offset`-ek flotazioa hasiko den posizioa zehazten du, eta `delta`-k zenbat irristatu behar den ikusgarritasuna aldatzeko. Deituketa egoera aldatzen denean bakarrik gertatzen da; orrialdea utzita, itzultzen den deskonektatze-funtzioa deitu behar da.

## Erabilera-adibidea

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametroak eta itzulketak

- `scroll_view`: scroll-a zaintzeko ontziaren elementua
- `onChange(hide)`: egoera-aldaketaren callback-a; beherantz desplazatzean `true` pasatzen da, gorantz desplazatzean `false`
- `offset = 48`: goiko segurtasun-atalasea; desplazamendu-distantzia balio hori gainditzen ez bada, beti erakutsi
- `delta = 6`: debouncing-eko urrats-atalasea; astindu txikiak iragazi, maiz distiratzea saihesteko
- Itzultzen du garbitze-funtzioa `unmount()`, scroll-eko zainketa desmuntatzeko
