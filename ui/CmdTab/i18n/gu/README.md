# બહુ-સ્રોત કમાન્ડ સ્વિચિંગ પેનલ

`Tab`, `Select`, `Code` અને `store` ને મિશ્રિત કરેલ કમાન્ડ પ્રદર્શન પેનલ; ટેબ શીર્ષકમાં ડ્રોપડાઉન વિકલ્પો એમ્બેડ કરવા, કમાન્ડ આઉટપુટ સાથે રિયલ-ટાઇમ સિંક અને સ્થાનિક પસંદગીઓના સ્થાયી સંગ્રહનો સહારો.

## ઉપયોગનું ઉદાહરણ

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'ઑનલાઇન',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'સ્થાનિક',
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

## પેરામીટર અને રિટર્ન મૂલ્યો

- `dom`：માઉન્ટ કરવા માટેનું હોસ્ટ નોડ
- `tab_li`：ટેબ ટુપલ યાદી `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`，જેમાં `opt_li` એ `[[value, label, meta?], ...]` ટુપલ યાદી છે
- `active_val`：ડિફૉલ્ટ સક્રિય ટેબનું કી-વેલ્યૂ
- `store_key`：વૈકલ્પિક ટેબ પસંદગીના સ્થાયી સંગ્રહ કી-નામ
- રિટર્ન `[setLabels, refresh, unmount]`：ટેબ શીર્ષકો ગતિશીલ રીતે અપડેટ કરવા, કમાન્ડ સામગ્રી જબરદસ્તી રિફ્રેશ કરવા અને અનમાઉન્ટ-સફાઈ ફંક્શન
