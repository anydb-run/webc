# Panel za preklop med več virov ukazov

Panel za prikaz kombiniranih ukazov, ki združuje `Tab`, `Select`, `Code` in `store`. Podpira vstavljene spustne možnosti v naslovih zavihkov, sinhronizacijo izhodnih podatkov ukazov v realnem času ter trajno shranjevanje lokalnih nastavitev.

## Ključne točke povezave

Vsak zavihek mora zagotavljati `renderCmd(value)`, ki vrne niz ukaza, ki ustreza trenutni izbrani možnosti. Če spustni seznam nima možnosti, se preda prazen seznam. Zavihki in spustni seznami uporabljajo ločene ključe shranjevanja. Po spremembi zunanjih parametrov pokličite `refresh()` za ponovni izračun ukazov, ob odstranitvi pa pokličite `unmount()`.

## Primer uporabe

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'V zvezi',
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

## Parametri in vračane vrednosti

- `dom`: vozlišče gostitelj, na katerega se pripenja komponenta
- `tab_li`: seznam torepov zavihov `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, kjer je `opt_li` seznam torepov `[[value, label, meta?], ...]`
- `active_val`: privzeta ključna vrednost aktiviranega zavihka
- `store_key`: neobvezno ime ključa za trajno shranjevanje izbranega zavihka
- Vrača `[setLabels, refresh, unmount]`: funkcije za dinamično posodabljanje naslovov zavihkov, prisilno osvežitev vsebine ukazov ter odstranitev in čiščenje
