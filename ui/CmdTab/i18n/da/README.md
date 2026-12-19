# Panel til skift mellem kommandoer fra flere kilder

Et kommandovisepanel, der kombinerer `Tab`, `Select`, `Code` og `store`, med understøttelse af indlejrede rullemenuer i faneoverskrifter, realtidssynkronisering af kommandoudskrifter og vedvarende gemning af lokale præferencer.

## Nøglepunkter for integration

Hvert faneblad skal levere `renderCmd(value)`, som returnerer kommandostrengen for det aktuelle valg. Hvis der ikke er nogen rullemenuvalgmuligheder, sendes en tom liste. Faneblade og rullemenuer bruger hver deres separate lagernøgler. Når eksterne parametre ændres, kaldes `refresh()` for at genberegne kommandoen, og ved afinstallation kaldes `unmount()`.

## Brugseksempel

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
      'Lokal',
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

## Parametre og returværdier

- `dom`: Værtnoden, som panelet knyttes til
- `tab_li`: liste af fan-tupler `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, hvor `opt_li` er en tuple-liste `[[value, label, meta?], ...]`
- `active_val`: Nøglen til den fane, der aktiveres som standard
- `store_key`: Valgfrit nøgle navn til vedvarende gemning af den valgte fane
- Returnerer `[setLabels, refresh, unmount]`: Funktioner til dynamisk opdatering af faneoverskrifter, tvangsopdatering af kommandoudskrift samt oprydning ved afmontering
