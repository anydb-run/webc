# Schakelpaneel voor multi-broncommando's

Toont een samengesteld commandopaneel dat `Tab`, `Select`, `Code` en `store` combineert, met ondersteuning voor ingebouwde vervolgkeuzemenu's in tabbladtitels, realtime koppeling van commando-output en persistent opslaan van lokale voorkeuren.

## Belangrijkste integratiepunten

Elk tabblad moet `renderCmd(value)` bieden, die de commandostring voor de huidige optie retourneert. Bij afwezigheid van vervolgkeuzemenu-opties een lege lijst doorgeven. Tabbladen en vervolgkeuzemenu's gebruiken elk een onafhankelijke opslagsleutel. Na verandering van externe parameters `refresh()` aanroepen om het commando opnieuw te berekenen; bij ontkoppeling `unmount()` aanroepen.

## Gebruiksvoorbeeld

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
      'Lokaal',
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

## Parameters en retourwaarden

- `dom`: de hostnode waarop de component wordt gemonteerd
- `tab_li`: lijst van tab-tupels `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, waarbij `opt_li` een lijst van tupels is `[[value, label, meta?], ...]`
- `active_val`: de sleutelwaarde van het standaard geactiveerde tabblad
- `store_key`: optionele sleutelnaam voor persistent opslaan van de geselecteerde tabbladkeuze
- Retourneert `[setLabels, refresh, unmount]`: functies voor het dynamisch bijwerken van tabbladtitels, het forceren van een update van de commando-inhoud en de opruimfunctie bij unmount
