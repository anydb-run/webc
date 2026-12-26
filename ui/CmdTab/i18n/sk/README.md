# Panel na prepínanie príkazov z viacerých zdrojov

Panel zobrazujúci kombinované príkazy `Tab`, `Select`, `Code` a `store`, ktorý podporuje vložené rozbaľovacie možnosti v názvoch záložiek, prepojenie výstupu príkazov v reálnom čase a trvalé uchovávanie lokálnych predvolieb.

## Kľúčové body napojenia

Každá karta musí poskytovať `renderCmd(value)`, ktorá vráti reťazec príkazu zodpovedajúci aktuálnej možnosti. Ak nie sú k dispozícii možnosti rozbaľovacej ponuky, odovzdajte prázdny zoznam. Karty a rozbaľovacie ponuky používajú nezávislé kľúče úložiska. Po zmene externých parametrov zavolajte `refresh()` na prepočítanie príkazu a pri odpojení zavolajte `unmount()`.

## Príklad použitia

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
      'Lokálne',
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

## Parametre a návratové hodnoty

- `dom`: uzol hostiteľa, ku ktorému sa komponent pripojí
- `tab_li`: zoznam tuplov záložiek `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, kde `opt_li` je zoznam tuplov `[[value, label, meta?], ...]`
- `active_val`: kľúčová hodnota predvolene aktivovanej záložky
- `store_key`: voliteľný názov kľúča na trvalé uchovávanie vybranej záložky
- Navrátí `[setLabels, refresh, unmount]`: funkcie na dynamickú aktualizáciu názvov záložiek, vynútené obnovenie obsahu príkazov a odstránenie komponentu
