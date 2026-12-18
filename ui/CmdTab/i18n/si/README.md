# බහු-මූලාශ්‍ර අණ පරිවර්තන පැනලය

`Tab`, `Select`, `Code` සහ `store` සංයෝජනය කළ සංයුක්ත අණ ප්‍රදර්ශන පැනලයකි; ටැබ් හිරික්කු තුළ ද්‍රෝණි විකල්ප ඇතුළත් කිරීම, අණ ප්‍රතිදානය සමඟ සජීවී සම්බන්ධතාවය සහ ප්‍රාදේශීය කැමැත්ති ස්ථිරකරණය සපයයි.

## භාවිත උදාහරණය

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'ඔන්ලයින්',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'ලොකල්',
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

## පරාමිති සහ ආපසු ලබා දෙන අගයන්

- `dom`：සවි කළ යුතු පෝෂක නෝඩය
- `tab_li`：ටැබ් ටියුපල් ලැයිස්තුව `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`，මෙහි `opt_li` යනු `[[value, label, meta?], ...]` ටියුපල් ලැයිස්තුවයි
- `active_val`：පෙරනිමි සක්‍රිය ටැබ් යතුරු අගය
- `store_key`：විකල්ප ටැබ් තෝරාගැනීම ස්ථිරකරණය කිරීමේ යතුරු නාමය
- ආපසු ලබා දෙන්න `[setLabels, refresh, unmount]`：ටැබ් හිරික්කු ගතිකව යාවත්කාලීන කිරීම, අණ අන්තර්ගතය බලහත්කාරයෙන් යාවත්කාලීන කිරීම සහ අප්මවුන්ට් පිරිසිදුකරණ ශ්‍රිතය
