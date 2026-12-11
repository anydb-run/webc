# Iturri anitzeko komandoak txandatzeko panela

`Tab`, `Select`, `Code` eta `store` konbinatzen dituen komando konposatuen erakusketa-panela; fitxaren izenburuetan beherako aukerak integratzea, komandoen irteerarekin errealitatean lotutako koordinazioa eta tokiko hobespenen iraunkortasuna ahalbidetzen ditu.

## Erabilera-adibidea

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    ['online', 'Online', ['cdn.jsdelivr.net'], (h) => 'import ... ' + h, 'js', 'cdn_key'],
    ['local', 'Lokala', ['bun', 'npx'], (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box', 'sh', 'pm_key']
  ],
  'online',
  'tab_key'
)
```

## Parametroak eta itzulketak

- `dom`: muntatzeko nodo nagusia
- `tab_li`: fitxetako tupla-zerrenda `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`
- `active_val`: leheniz aktibatutako fitxaren giltza-balioa
- `store_key`: aukerako giltza izena fitxa hautatuaren iraunkortasun gordailurako
- Itzultzen du `[setLabels, refresh, unmount]`: fitxetaren izenburuak dinamikoki eguneratzeko, komandoaren edukia behartzeko freskatzeko eta deskonektatzeko garbiketa-funtzioak
