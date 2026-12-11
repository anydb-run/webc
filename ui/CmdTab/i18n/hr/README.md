# Panel za prebacivanje zapova s više izvora

Složeni panel za prikaz zapova koji kombinira `Tab`, `Select`, `Code` i `store`. Podržava ugrađene padajuće izbornike u naslovima kartica, sinkronizaciju izlaza zapova u realnom vremenu i trajno spremanje lokalnih postavki.

## Primjer korištenja

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    ['online', 'Online', ['cdn.jsdelivr.net'], (h) => 'import ... ' + h, 'js', 'cdn_key'],
    ['local', 'Lokalno', ['bun', 'npx'], (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box', 'sh', 'pm_key']
  ],
  'online',
  'tab_key'
)
```

## Parametri i vraćane vrijednosti

- `dom`：čvor domaćina za montažu
- `tab_li`：popis tuplova kartica `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`
- `active_val`：zadani ključ aktivne kartice
- `store_key`：izborni naziv ključa za trajno spremanje odabira kartice
- Vraća `[setLabels, refresh, unmount]`: dinamičko ažuriranje naslova kartica, prisilno osvježavanje sadržaja zapova i funkcija za odmontiranje i čišćenje
