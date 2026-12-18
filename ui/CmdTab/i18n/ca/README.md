# Panell de commutació de comandaments de múltiples fonts

Panell de comandaments compostos que combina `Tab`, `Select`, `Code` i `store`, amb suport per incrustar opcions desplegables als títols de les pestanyes, vinculació en temps real de la sortida dels comandaments i persistència de les preferències locals.

## Exemple d'ús

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'En línia',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Local',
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

## Paràmetres i valors de retorn

- `dom`: node amfitrió de muntatge
- `tab_li`: llista de tuples de pestanyes `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, on `opt_li` és una llista de tuples `[[value, label, meta?], ...]`
- `active_val`: clau de la pestanya activada per defecte
- `store_key`: clau opcional de persistència de la selecció de pestanya
- Retorna `[setLabels, refresh, unmount]`: actualització dinàmica dels títols de les pestanyes, renovació forçosa del contingut dels comandaments i funció de neteja de desmuntatge
