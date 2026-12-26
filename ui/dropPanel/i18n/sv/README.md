# Fäll ut ett flytande lager nära utlösarknappen och hantera när det ska stängas

Kan återanvändas av Select, SelectSearch, DropMenu och InputDate. Tillsammans med Lgs LgPanel-stil får ramar, hörnradier, bakgrund och skuggor ett enhetligt utseende. Det flytande lagret använder webbläsarens översta lager så att det inte klipps bort av rullningsbara behållare. Anroparen ansvarar för innehåll, roll, utlösande händelse och fokus efter att lagret öppnats.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` innehåller utlösarknappen `trigger` och det flytande lagret `menu`. Den fjärde parametern kan ange vilket element som ska användas för positionering; som standard används knappen.
- Den femte parametern `fit(menu, width, height)` kan justera rutnätsstorleken utifrån den yttre radens bredd och tillgängliga höjd, med prioritet för att visas ovanför.
- `isOpen()` frågar efter status. Utlösarelementets `aria-expanded` anger om det är utfällt, och det flytande lagrets stil kan väljas med `:popover-open`. `position()` ompositionerar lagret efter att innehållet har ändrats.
- `close()` fäller in lagret, medan `dismiss()` även återställer fokus till knappen. Att trycka på Esc motsvarar `dismiss()`. Lagret fälls in när man klickar utanför, när fokus lämnar elementet, när den yttre behållaren rullas eller när fönstrets storlek ändras.
- `unmount()` fäller in lagret och rensar av lyssnarna; noden tas bort av anroparen.
