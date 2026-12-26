# Panel za prebacivanje zapova s više izvora

Složeni panel za prikaz zapova koji kombinira `Tab`, `Select`, `Code` i `store`. Podržava ugrađene padajuće izbornike u naslovima kartica, sinkronizaciju izlaza zapova u realnom vremenu i trajno spremanje lokalnih postavki.

## Ključne točke integracije

Svaka kartica mora osigurati `renderCmd(value)` koji vraća niz komande odgovarajući trenutno odabranoj opciji. Ako padajući izbornik nema opcija, proslijedi se prazan popis. Kartica i padajući izbornik koriste zasebne ključeve za pohranu. Nakon promjene vanjskih parametara pozovi `refresh()` za ponovno izračunavanje komande, a pri uklanjanju pozovi `unmount()`.

## Primjer korištenja

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Online',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lokalno',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Parametri i vraćane vrijednosti

- `dom`：čvor domaćina za montažu
- `tab_li`: popis tuplova kartica `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, pri čemu je `opt_li` popis tuplova u obliku `[[value, label, meta?], ...]`
- `active_val`：zadani ključ aktivne kartice
- `store_key`：izborni naziv ključa za trajno spremanje odabira kartice
- Vraća `[setLabels, refresh, unmount]`: dinamičko ažuriranje naslova kartica, prisilno osvježavanje sadržaja zapova i funkcija za odmontiranje i čišćenje
