# Barkeftina modûlên asînkron û barînera dubarekirinê

Di dema barkirinê de [Load](../Load/) yekser nîşan bide; heke têk biçe, bişkoka dubarekirinê nîşan bide. Piştî rakirinê, encamên derengmayî tên paşguhkirin.

## Xalên girêdanê

Parametreyên pêwîst host û `loader(signal)` in. Loader modul vedigerîne; fonksiyona standard a modulê host wekî arguman distîne û dikare fonksiyoneke rakirinê vegerîne. Piştî barkirina serkeftî an nîşandana bişkoka dubarekirinê, `onReady()` ya vebijarkî tê pêkanîn. `errTextGet()` nivîsa dubarekirinê peyda dike. Piştî bangkirina fonksiyona rakirinê, modulên derengmayî êdî nayên girêdan.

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

## Barkirina modul û daneyan bi hev re

`lazyView(host, load, render, failed?, onReady?, target?)` di konteynerekî taybet de rewşa bendê nîşan dide. Her hewldanekê `AbortSignal`-eke nû dişîne `load`. Piştî serkeftinê, `render(result)` tê bangkirin; ew dikare fonksiyoneke paqijkirinê vegerîne. Heke hewce be bişkoka dubarekirinê bi awayekî xweser were diyarkirin, `failed(button, host)` bişîne. `target` nodeya ku rewşa mijûlî nîşan dide diyar dike.

Di callback-a renderkirinê ya [Box](../Box/) de `lazyDialog(card, load, render, failed?)` bang bike; ev ê dialogê yekser fokus bike û `aria-busy` nîşan bide. Fonksiyona paqijkirinê ya vegerandî bidin dialogê, da ku dema girtinê daxwaz were betalkirin.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
