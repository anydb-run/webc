# Többforrásos parancsváltó panel

A `Tab`, `Select`, `Code` és `store` komponensből álló összetett parancsmegjelenítő panel, amely támogatja a legördöző opciók beágyazását a lapfülek címébe, a parancskimenet valós idejű összekapcsolását és a helyi beállítások tartós mentését.

## Integrációs szempontok

Minden fülnek rendelkeznie kell a `renderCmd(value)` függvénnyel, amely az aktuális opcióhoz tartozó parancssztringet adja vissza. Ha nincs legördöző opció, üres listát kell átadni. A fülek és a legördöző mezők mindegyike egyedi tárolási kulcsot használ. Külső paraméterek változásakor a `refresh()` függvény hívásával számítsa újra a parancsot, eltávolításkor pedig a `unmount()` függvényt hívja meg.

## Használati példa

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
      'Helyi',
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

## Paraméterek és visszatérési értékek

- `dom`: a csatolási gazdacsomópont
- `tab_li`: a fülek tuple-listája `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, ahol `opt_li` egy `[[value, label, meta?], ...]` tuple-lista
- `active_val`: az alapértelmezés szerint aktív lapfül kulcsértéke
- `store_key`: opcionális kulcsnév a kiválasztott lapfül tartós mentéséhez
- Visszatérési érték: `[setLabels, refresh, unmount]` – dinamikus lapfülcím-frissítés, a parancskimenet kényszeres újratöltése és az eltávolítási/tisztítási függvény
