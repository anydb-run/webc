# Itago pag-scroll pababa, ipakita pag-scroll pataas

Subaybayan ang direksyon ng pag-scroll ng container, gamit ang may debounce threshold, i-trigger ang pag-collapse at pagpapakita ng navigation bar o floating toolbar.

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
