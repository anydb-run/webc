# Panel för växling mellan kommandokällor

En panel som kombinerar kommandon från `Tab`, `Select`, `Code` och `store`, med stöd för rullgardinsmenyer i flikrubriker, realtidskoppling av kommandoutdata och persistent lagring av lokala inställningar.

## Viktiga punkter för anslutning

Varje flik ska tillhandahålla `renderCmd(value)`, som returnerar kommandosträngen för det aktuella alternativet. Skicka en tom lista om det saknas rullgardinsalternativ. Flikar och rullgardinsmenyer använder var sin egen lagringsnyckel. Anropa `refresh()` för att beräkna om kommandot när externa parametrar ändras. Anropa `unmount()` vid avmontering.

## Användningsexempel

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

## Parametrar och returvärden

- `dom`: Värdnoden där panelen fästs
- `tab_li`: lista med fliktuplar `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, där `opt_li` är en tupellista `[[value, label, meta?], ...]`
- `active_val`: Nyckelvärdet för den flik som aktiveras som standard
- `store_key`: Valfri nyckel för persistent lagring av vald flik
- Returnerar `[setLabels, refresh, unmount]`: funktioner för att dynamiskt uppdatera flikrubriker, tvinga en uppdatering av kommandoinnehållet samt avmontera och städa upp
