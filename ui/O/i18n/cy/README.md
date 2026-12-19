# Is-enw adran cylch glas

Pennawd adran ysgafn â marcwr cylch glas gwag `#0071e3`, sy'n cefnodi atodi slotiau rheolyddion ychwanegol ar y dde.

## Pwyntiau cysylltu allweddol

Dim ond `O(dom, title)` sydd angen i gynhyrchu teitl is-adran. Pan fo angen botymau gweithredu ar y dde, darparwch `rightRender(extra)` a rhoddwch y ffwythiant dadgysylltu digwyddiadau fel gwerth dychwelyd i gydran y teitl ei glirio. Pan ddefnyddir `setTitle(text)` i ddiweddaru'r teitl, caiff y cynnwys ar y dde ei gadw.

## Enghraifft defnydd

```js
const [setTitle, unmount] = O(section_el, 'Ddogfennau cydran')
```

## Paramedrau a gwerthoedd dychwelyd

- `dom`: nod hos i'w ffwrw
- `title`: testun y pennawd
- `rightRender(extra)`: ffwythiant darlledu slot dde detholol, a all ddychwelyd ffwythiant glanhau
- Dychwela `[setTitle, unmount]`: ffwythiant diweddaru'r pennawd a ffwythiant glanhau dad-ffwrw
