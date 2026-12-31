# Envalsrullgardinsmeny som stöder sökning efter namn, kortkod och alias

Ange nyckelord för att filtrera alternativen. Använd piltangenterna och Enter för att bekräfta, eller klicka med musen eller pekskärmen. Esc avbryter redigeringen och återställer det ursprungliga alternativet. När du lämnar inmatningsfältet bekräftas automatiskt innehåll som matchar exakt. Det flytande lagret positioneras med [dropPanel](https://webc.site/zh/ui/dropPanel), och långa listor återanvänder den virtuella rullningslisten från [Scroll](https://webc.site/zh/ui/Scroll). Höjden anpassas efter innehållet efter filtrering.

```js
const city = SelectSearch(form)
city.init('Stad', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Flygplats', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` monteras i `dom`. När användaren bekräftar ett nytt alternativ anropas `onChange(value)`. Det flytande lagret har som standard samma bredd som inmatningsfältet, men en kombinerad formularrad kan också skickas in som justeringselement.
- `init(label, item_li, value?)` uppdaterar etiketten och alternativen på plats. Varje post är `[unikt värde, namn, kortkod?, aliaslista?]`; alla fält använder strängar och aliaslistan är en strängarray. Namn stöder delmatchning, medan kortkod och alias stöder prefixmatchning. När kortkod är angiven visas kortkoden efter val, och namnet visas ovanför.
- När `value` utelämnas behålls det aktuella valet; om det är ogiltigt väljs det första alternativet. En tom lista inaktiverar inmatningsfältet. När listan uppdateras behålls det nyckelord som håller på att skrivas in.
- `input` är det ursprungliga inmatningsfältet. `getVal()` returnerar det bekräftade värdet; vid en tom lista returneras en tom sträng. `isEditing()` anger om det för närvarande finns obekräftad inmatning.
- `setVal(value, notify = false)` ställer in alternativet och utlöser som standard ingen callback. Värden som inte finns ignoreras.
- `unmount()` stänger det flytande lagret och rensar noder, lyssnare och språkprenumerationer.
