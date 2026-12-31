# Panel pro přepínání příkazů z více zdrojů

Kompozitní panel pro zobrazení příkazů kombinujících `Tab`, `Select`, `Code` a `store`, podporující vestavěná rozevírací pole v názvech karet, propojení s výstupem příkazů v reálném čase a trvalé uchovávání místních preferencí.

## Klíčové body integrace

Každá záložka musí poskytovat `renderCmd(value)`, který vrací příkazový řetězec odpovídající aktuální volbě. Pokud nejsou k dispozici žádné položky rozevíracího seznamu, předá se prázdný seznam. Záložky i rozevírací seznamy používají nezávislé klíče úložiště. Po změně externích parametrů se zavolá `refresh()` pro přepočítání příkazu, při odinstalaci se zavolá `unmount()`.

## Příklad použití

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
      'Lokálně',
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

## Parametry a návratové hodnoty

- `dom`：Uzel, do kterého se komponenta namontuje
- `tab_li`: seznam tupleů záložek `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, přičemž `opt_li` je seznam tupleů `[[value, label, meta?], ...]`
- `active_val`：Výchozí klíčová hodnota aktivní karty
- `store_key`：Volitelný klíč pro trvalé uchování vybrané karty
- Vrací `[setLabels, refresh, unmount]`：Funkce pro dynamickou aktualizaci názvů karet, vynucené obnovení obsahu příkazů a odmontování s vyčištěním
