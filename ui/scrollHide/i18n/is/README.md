# Niðurrúllun fela, upprrúllun sýna

Heyrni eftir stefnu í rúllunarbúningnum og, með skakvarnarthröskuld, kalli á að fela eða sýna siglingarstikuna eða fljótandi verkfærastikuna.

## Dæmi um notkun

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Stuðlar og skilagildi

- `scroll_view`: element í rúllunarbúningnum sem heyrt er eftir
- `onChange(hide)`: afturkall við stöðubreytingu; `true` sent við niðurrúllun til að fela, `false` sent við upprrúllun til að sýna
- `offset = 48`: öryggisþröskuldur að ofan; sýnt altíð þegar rúllunarfjarlægð er ekki meiri en þetta gildi
- `delta = 6`: skrefþröskuldur skakvarnar; sía út smávist hristingar til að koma í veg fyrir tíðan blásleik
- Skilar hreinsifalli `unmount()` til að losa rúllunareyðslu
