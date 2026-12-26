# Redigera och spara på samma rad

Till vänster visas fältnamn och aktuellt värde; vid tomma värden visas endast fältnamnet. Klicka på pennan för att expandera formuläret, tryck på Enter för att spara eller Esc för att avbryta. Fältvalidering hanteras av [Input](https://webc.site/zh/ui/Input). Om inskickningen avslås eller om ett undantag uppstår visas en varning ovanför åtgärdsknappen, och utkastet sparas så att du kan försöka igen.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Stad')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Nuvarande stad', 'Ange stadens namn')
```

- `EditRow(dom, value, editor, onSaved?, render?)` tar emot den aktuella strängen och redigeraren. Som standard visas innehållet som text, men du kan även använda `render(dom, value)` för att visa till exempel en profilbild; funktionen kan returnera en valfri rensningsfunktion.
- `editor(form, value)` returnerar `[första inmatningsfältet, submit, unmount]`. Vid inskickning anropas `submit()`. Vid framgång returneras en ny sträng för visning; vid avslagen inskickning returneras `null`, och vid undantag kastas felet direkt. Asynkron inskickning stöds, och inmatningen sparas om den misslyckas.
- `init(title, invalid?, action?)` uppdaterar fältnamnet, avvisningsmeddelandet och ikonmeddelandet, samtidigt som pågående redigering bevaras. En extern knapp kan också anropa `start(button)` för att starta redigeringen.
- Efter framgång anropas `onSaved(value)`. Anropa `unmount()` för att rensa formuläret och visningsinnehållet; även redan inskickade sparade värden meddelas anroparen.

## Använd visningsrad och formulär separat

- `editLine(dom, onEdit, pos?)` returnerar en visningsrad. Anropa `init(title, value, action)` för att uppdatera texten. `leading` till vänster kan användas för att fästa en profilbild, och `current` visar det aktuella värdet. Pennan använder [Pop](https://webc.site/zh/ui/Pop) för att visa åtgärdstips, som standard till vänster. Klicka på pennan för att anropa `onEdit`; när användaren lämnar sidan anropas `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` fäster ett formulär i den angivna behållaren och returnerar `[init, unmount]`. Anropa `init(invalid)` för att ställa in ett avvisningsmeddelande. Redigeraren kan ta emot en tredje parameter för spara-knappen; sätt `disabled` tills innehållet är redo.
- När endast en kort textrad ska ändras kan du använda [InlineEdit](https://webc.site/zh/ui/InlineEdit) direkt.
