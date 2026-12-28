# Panel for bytjing mellom kommandoar frå fleire kjelder

Eit panel som viser kombinerte kommandoar baserte på `Tab`, `Select`, `Code` og `store`. Støttar nedtrekksval i faneoverskriftar, sanntidskopling av kommandoutskrifter og varig lagring av lokale preferansar.

## Viktige integrasjonspunkt

Kvar fane må tilby `renderCmd(value)`, som returnerer kommandostrengen som svarar til det gjeldande alternativet. Dersom det ikkje finst nokre alternativ i nedtrekksfeltet, skal ei tom liste sendast inn. Fana og nedtrekksfeltet skal kvar bruke sin eigen lagringsnøkkel. Når eksterne parametrar endrar seg, skal `refresh()` kallast for å rekne ut kommandoen på nytt. Ved avmontering skal `unmount()` kallast.

## Brukardøme

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'På nett',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lokalt',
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

## Parametrar og returverdiar

- `dom`: Vertsnoden som panelet festast til
- `tab_li`: ei liste med fane-tuplar `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, der `opt_li` er ei liste med tuplar `[[value, label, meta?], ...]`
- `active_val`: Nøkkelen for fanen som er aktiv som standard
- `store_key`: Valfri nøkkel for varig lagring av den valde fanen
- Returnerer `[setLabels, refresh, unmount]`: Funksjonar for dynamisk oppdatering av faneoverskrifter, tvangsoppdatering av kommandoinnhald og opprydding ved avmontering
