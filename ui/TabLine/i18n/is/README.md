# Stiklur með stuttum undirstrikum

Keyrðu `webc add TabLine`. Hentar til að skipta á milli nokkurra sýna á sama svæði, til dæmis „Nýlega lesið" og „Einkamark". Núverandi flipi er merktur með dökku texta og stuttum undirstriki. Ef þú þarft efnispall eða vilt vista valið geturðu notað [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Lestarsaga', ['Nýlega lesið', 'Einkamark'])
```

- `TabLine(dom, value_li, active_val, onChange)` raðar flipunum eftir röð og gildin geta verið tölur eða strengir. Síðan sjálf umsjá með upphaflegu efninu.
- `init(title, label_li)` stillir aðgengisheiti flipastiklunnar og texta hvers liðs í einu skrefi. Kallaðu hana aftur þegar tungumálið er skipt til að varðveita valið atriði og fókus.
- Skiptu um flipa með því að smella eða ýta á vinstri- og hægriörvar; `Home` og `End` flytja þig á fyrsta eða síðasta flipa. Þegar valið gildi breytist er `onChange(value, keyboard)` kallað, án þess að skila neinu gildi. `keyboard` gefur til kynna að skiptið hafi verið gert með örvar eða byrjunar-/lokaflökum, sem hentar til að endurheimta fókus eftir endurgerð eyðublaðs.
- `setVal('saved')` skiptir virkt um valið; `setVal('saved', false)` samstillir aðeins valstöðuna. Kallaðu `unmount()` þegar farið er af síðunni.

[Auth](https://webc.site/zh/ui/Auth) sameinar þetta íhlut og [DropChoice](https://webc.site/zh/ui/DropChoice). Lískórður fyrir farsíma og innskráning með SMS deila einum flipa; fellivalmyndin merkir núverandi aðferð.
