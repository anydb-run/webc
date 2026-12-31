# Itago pag-scroll pababa, ipakita pag-scroll pataas

Subaybayan ang direksyon ng pag-scroll ng container, gamit ang may debounce threshold, i-trigger ang pag-collapse at pagpapakita ng navigation bar o floating toolbar.

## Mga Pangunahing Punto sa Pag-integrate

Ang mga kinakailangang parameter ay ang scrollable container at ang `onChange(hidden, floated)`. Ang `offset` ang tumutukoy sa posisyon kung saan magsisimula ang pag-float, samantalang ang `delta` naman ang tumutukoy sa dami ng pag-scroll bago magbago ang visibility. Ang callback ay naa-trigger lamang kapag nagbago ang estado; kapag umalis na sa page, tawagin ang nareturn na unbind function.

## Halimbawa ng paggamit

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Mga parameter at return value

- `scroll_view`: elementong container para sa pagsubaybay ng pag-scroll
- `onChange(hide)`: callback kapag nagbago ang estado; magpapasa ng `true` kapag itinatago sa pag-scroll pababa, at `false` kapag ipinapakita sa pag-scroll pataas
- `offset = 48`: itaas na safe threshold; mananatiling nakikita palagi kapag hindi lumampas sa halagang ito ang distansya ng pag-scroll
- `delta = 6`: debounce step threshold; sinasala ang maliliit na pagyanig para maiwasan ang madalas na pag-flash
- Magbabalik ng cleanup function na `unmount()`, na ginagamit para tanggalin ang scroll listener
