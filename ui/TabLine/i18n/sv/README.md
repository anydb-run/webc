# Flikfält med kort understreck

Kör `webc add TabLine`. Passar för att växla mellan olika vyer i samma område, till exempel "Senast läst" och "Mina favoriter". Den aktiva fliken markeras med mörk text och ett kort understreck. Använd [Tab](https://webc.site/zh/ui/Tab) om du behöver en egen innehållspanel eller vill spara valet.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Läshistorik', ['Senast läst', 'Mina favoriter'])
```

- `TabLine(dom, value_li, active_val, onChange)` monterar flikarna i ordning; värden kan vara siffror eller strängar. Sidan renderar själv det initiala innehållet.
- `init(title, label_li)` ställer in flikfältets tillgänglighetsnamn och text för varje flik på en gång. Anropa igen vid språkbyte för att bevara valt flik och fokus.
- Växla flikar genom att klicka eller trycka på vänster/höger piltangent; `Home` och `End` flyttar till första respektive sista fliken. När det valda värdet ändras anropas `onChange(value, keyboard)`, inget returvärde krävs. `keyboard` indikerar att växlingen skedde med piltangenter eller tangenterna för första/sista fliken, vilket är användbart för att återställa fokus efter att ett formulär har återskapats.
- `setVal('saved')` växlar aktivt, medan `setVal('saved', false)` endast synkroniserar valstatusen. Anropa `unmount()` när du lämnar sidan.

[Auth](https://webc.site/zh/ui/Auth) kombinerar denna komponent med [DropChoice](https://webc.site/zh/ui/DropChoice). Inloggning med lösenord och SMS för mobil delar samma flik, och rullgardinsmenyn markerar den aktuella metoden.
