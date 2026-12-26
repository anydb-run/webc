# Ukanda wa Lebo za Mstari Mfupi Chini

Tumia `webc add TabLine`. Inafaa kubadilisha kati ya maoni kadha katika eneo moja, kwa mfano "Ulisoma Hivi Karibuni" na "Vilibidi Vyangu". Lebo ya sasa huonyeshwa kwa maandishi ya giza na mstari mfupi chini. Ukihitaji paneli ya maudhui au kuhifadhi uchaguzi, unaweza kutumia [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Rekodi za Usomaji', ['Ulisoma Hivi Karibuni', 'Vilibidi Vyangu'])
```

- `TabLine(dom, value_li, active_val, onChange)` huunganisha lebo kwa mpangilio; thamani zinaweza kuwa nambari au mfululizo. Ukurasa huonyesha maudhui ya awali mwenyewe.
- `init(title, label_li)` huweka jina la upatikanaji la ukanda wa lebo na maandishi ya kila kipengele kwa wakati mmoja. Ukibadilisha lugha, itumie tena ili kuhifadhi kipengele kilichochaguliwa na mkazo.
- Badilisha lebo kwa kubofya au kutumia vitufe vya mwelekeo kulia na kushoto; `Home` na `End` huhamisha kwenye lebo ya kwanza na ya mwisho. Thamani ya uchaguzi inapobadilika, `onChange(value, keyboard)` haitwa; hakuna thamani inayohitajika kurudishwa. `keyboard` huonyesha kuwa mabadiliko yamefanywa kwa vitufe vya mwelekeo au vya mwanzo/mwisho, jambo linalofaa kurudisha mkazo baada ya kujenga upya fomu.
- `setVal('saved')` hubadilisha uchaguzi kikamilifu; `setVal('saved', false)` husawazisha hali ya uchaguzi pekee. Unapotoa ukurasa, itumie `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) huunganisha kijenzi hiki na [DropChoice](https://webc.site/zh/ui/DropChoice). Nombari ya siri ya simu na kuingia kwa SMS hutumia lebo moja; orodha inayoshuka huonyesha njia inayotumiwa kwa sasa.
