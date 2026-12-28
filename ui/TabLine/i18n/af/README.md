# Kortonderstreep-bladsybalk

Voer `webc add TabLine` uit. Geskik om tussen verskeie afsigte in dieselfde area te skakel, byvoorbeeld 「Onlangs gelees」 en 「My gunstelinge」. Die huidige bladsy word met donker teks en 'n kortonderstreep aangedui. Gebruik [Tab](https://webc.site/zh/ui/Tab) indien 'n ingeboude inhoudspaneel of die stoor van die keuse benodig word.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Leesgeskiedenis', ['Onlangs gelees', 'My gunstelinge'])
```

- `TabLine(dom, value_li, active_val, onChange)` koppel die bladsye in volgorde; die waardes kan getalle of stringe wees. Die bladsy gee die aanvanklike inhoud self weer.
- `init(title, label_li)` stel die toeganklikheidsnaam van die bladsybalk en die teks van elke item in een keer in. Roep dit weer aan wanneer die taal verander word; die geselekteerde item en fokus word behou.
- Skakel tussen bladsye deur daarop te klik of die linker- en regterpijltjies te druk; `Home` en `End` beweeg na die eerste en laaste. Wanneer die geselekteerde waarde verander, word `onChange(value, keyboard)` aangeroep; 'n terugwaarde is nie nodig nie. `keyboard` dui aan dat die skakeling deur middel van die pijltjies of Home/End-toetse uitgevoer is, wat geskik is om die fokus te herstel nadat die vorm herbou is.
- `setVal('saved')` skakel aktief; `setVal('saved', false)` sinchroniseer slegs die geselekteerde status. Roep `unmount()` aan wanneer die bladsy verlaat word.

[Auth](https://webc.site/zh/ui/Auth) kombineer hierdie komponent met [DropChoice](https://webc.site/zh/ui/DropChoice). Selfoonwagwoord- en SMS-aanmelding deel dieselfde bladsy, en die uittreklys dui die huidige metode aan.
