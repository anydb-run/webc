# Painéal malartaithe ordaithe ilfhoinse

Painéal taispeána ordaithe comhcheangailte a chomhcheanglaíonn `Tab`, `Select`, `Code` agus `store`, ag tacú le roghanna anuasacha a chur isteach i dteidil na ngluaisíní, nascadh fíor-ama le heisean ordaithe agus coinneáil bhuan socrúcháin áitiúla.

## Príomhphointí nascadh

Caithfidh gach cluaisín `renderCmd(value)` a sholáthar, agus sreang ordaithe an rogha reatha a thabhairt ar ais. Mura bhfuil roghanna anuasacha ann, cuir liosta folamh isteach. Úsáideann an cluaisín agus an bosca anuasacha eochair stórála ar leith acu. Tar éis athrú ar pharaiméadair sheachtracha, glaoigh ar `refresh()` chun an t-ordú a ríomh arís; agus é á dhíshuiteáil, glaoigh ar `unmount()`.

## Samplaí úsáide

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Ar líne',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Áitiúil',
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

## Paraiméadair agus luachanna ar ais

- `dom`: an nód óstach le nascadh leis
- `tab_li`：liosta uathair tab `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, áit a bhfuil `opt_li` ina liosta uathair de `[[value, label, meta?], ...]`
- `active_val`: eochair luacha don chluaisín gníomhach réamhshocraithe
- `store_key`: ainm eochair roghnach chun rogha na cluaisín a choinneáil go buan
- Ar ais `[setLabels, refresh, unmount]`: feidhmeanna chun teidil na ngluaisíní a nuashonrú go dinimiciúil, eisiúint na n-orduithe a athnuachan go héigeantach agus glanadh agus dí-nascadh a dhéanamh
