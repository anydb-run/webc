# Panelo por interŝanĝi komandojn el pluraj fontoj

Panelo por prezenti kombinitajn komandojn de `Tab`, `Select`, `Code` kaj `store`, kiu subtenas enmetitajn falmenujn en la titoloj de paĝfolioj, realtempan kunligon de komandaj eligoj kaj daŭrigon de lokaj preferoj.

## Ekzemplo de uzo

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    ['online', 'Enrete', ['cdn.jsdelivr.net'], (h) => 'import ... ' + h, 'js', 'cdn_key'],
    ['local', 'Loke', ['bun', 'npx'], (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box', 'sh', 'pm_key']
  ],
  'online',
  'tab_key'
)
```

## Parametroj kaj revenaj valoroj

- `dom`: la gastiga nodo por montado
- `tab_li`: listo de paĝfoliaj tupletoj `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`
- `active_val`: la ŝlosilvaloro de la defaŭlte aktivigita paĝfolio
- `store_key`: opcia daŭrigoŝlosilo por la elektita paĝfolio
- Revenas `[setLabels, refresh, unmount]`: funkcioj por dinamike ĝisdatigi paĝfoliajn titolojn, devige refreŝigi la komandan enhavon kaj malmonti kun purigo
