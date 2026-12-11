# Barkeftina modûlên asînkron û barînera dubarekirinê

Amûrekî JS-ê tenê ji bo bar kirina sandbox-a asînkron e; di dema bar kirinê de bi awayekî xweber animasyona bar kirinê ya tenê-CSS [Load](../Load/) nîşan dide, pêşî li rakirina pêşbirkî ya `import()`-a dînamîk digire, xeletan digire û bişkojka dubarekirina bi klîkê çêdike, û di dema rakirinê de jî jiyana modulên jêrîn bi awayekî xweber paqij dike.

## Mînaka bikaranînê

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Barandin bi ser neket, ji bo dubarekirinê klîk bikin'
)
```

## Parametre û nirxên vegerandî

- `host`: girêka konteynerê ya barkeftinê
- `loader`: fonksiyona barandina modûlê ku Promise vedigere `() => import(...)`; divê bi awayê standard `(dom) => unmount` derxe
- `onReady`: fonksiyona vegerandina bijare ya piştî temamkirinê (piştî barkeftina serkeftî an nîşandana bişkojka dubarekirinê tê xebitandin)
- `errTextGet`: fonksiyona bijare ya xwendina nivîsa xeletiyê `() => string`
- Nirxê vegerandî fonksiyona paqijkirinê `unmount()` e; barandina neqediyayî betal dike û dîtinên jêrîn ên barkeftî radibe
