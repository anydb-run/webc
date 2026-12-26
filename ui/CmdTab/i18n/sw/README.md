# Kioo cha kubadilisha amri kutoka vyanzo vingi

Kioo cha kuonyesha amri changamano zinazounganisha `Tab`, `Select`, `Code` na `store`, kinachounga mkono uwekaji wa chaguo za drop-down ndani ya kichwa cha tab, uendeshaji wa amri unaobadilika kwa wakati halisi na kuhifadhi mipangilio ya ndani.

## Mada muhimu za uunganishaji

Kila tabu lazima itoe `renderCmd(value)` inayorudisha mstari wa amri unaolingana na chaguo cha sasa. Iwapo hakuna chaguo cha orodha inayoanguka, pitisha orodha tupu. Tabu na orodha inayoanguka hutumia ufunguo tofauti wa uhifadhi. Baada ya vigezo vya nje kubadilika, ita `refresh()` ili kukokotoa amri upya; wakati wa kuondoa, ita `unmount()`.

## Mfano wa matumizi

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Mtandaoni'
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Kikoa'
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

## Vigezo na thamani zinazorudishwa

- `dom`：nodi mwenyeji ya kuunganisha
- `tab_li`: orodha ya tupelo za tab `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, ambapo `opt_li` ni orodha ya tupelo `[[value, label, meta?], ...]`
- `active_val`：thamani ya ufunguo wa tab inayofunguliwa kwa msingi
- `store_key`：jina la ufunguo la hiari la kuhifadhi tab iliyochaguliwa
- Inarudisha `[setLabels, refresh, unmount]`：kusasisha kichwa cha tab kwa utendakazi, kusasisha mara kwa maudhui ya amri na kazi ya kufufua na kusafisha
