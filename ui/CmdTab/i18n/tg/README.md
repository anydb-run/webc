# Панели ивази фармонҳо аз манбаъҳои гуногун

Панели намоиши фармонҳои мураккабе, ки `Tab`, `Select`, `Code` ва `store`-ро муттаҳид мекунад; дар сарлавҳаи варақҳо имкони ҷойгиркунии интихобҳои поёнрав, ҳамгироии фаврии баромади фармонҳо ва нигоҳдории доимии танзимоти маҳаллӣ фароҳам меорад.

## Мисоли истифода

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Онлайн',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Маҳаллӣ',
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

## Параметрҳо ва қиматҳои баргардондашуда

- `dom`：nosb кардани guri mezbon
- `tab_li`: рӯйхати кортежҳои вкладки `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, ки дар он `opt_li` рӯйхати кортежҳои `[[value, label, meta?], ...]` мебошад
- `active_val`：калиди варақи аз пеш фаъолшуда
- `store_key`：номи калиди ихтиёрии нигоҳдории доимии интихоби варақ
- Бармегардонад `[setLabels, refresh, unmount]`：функсияҳои навсозии динамикӣ сарлавҳаҳои варақҳо, навсозии маҷбурии муҳтавои фармонҳо ва поксозии ҳангоми хориҷкунӣ
