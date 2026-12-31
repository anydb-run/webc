# Panel for å bytte mellom kommandoer fra flere kilder

Et komposittpanel for kommandovisning som kombinerer `Tab`, `Select`, `Code` og `store`. Støtter innebygd nedtrekksmeny i fanetittelen, sanntidskobling av kommandoresultater og varig lagring av lokale preferanser.

## Viktige punkter for tilkobling

Hvert faneblad må tilby `renderCmd(value)`, som returnerer kommandostrengen som svarer til det aktuelle alternativet. Hvis det ikke finnes nedtrekksalternativer, sendes en tom liste. Faneblad og nedtrekksfelt bruker hver sin uavhengige lagringsnøkkel. Når eksterne parametere endres, kalles `refresh()` for å beregne kommandoen på nytt. Ved avmontering kalles `unmount()`.

## Brukseksempel

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'På nett'
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lokalt'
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

## Parametere og returverdier

- `dom`: Vertsnoden som panelet festes til
- `tab_li`: liste over tupler for faner `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, der `opt_li` er en tupleliste `[[value, label, meta?], ...]`
- `active_val`: Nøkkelverdien for den aktiverte fanen som standard
- `store_key`: Valgfritt nøkkelnavn for varig lagring av valgt fane
- Returnerer `[setLabels, refresh, unmount]`: Funksjoner for dynamisk oppdatering av fanetitler, tvangsoppdatering av kommandoinnhold og opprydding ved avmontering
