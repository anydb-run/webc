# Rediger og gem på den oprindelige linje

Til venstre vises feltets navn og den aktuelle værdi. Ved en tom værdi vises kun feltets navn. Klik på blyanten for at åbne formularen, og tryk på Enter for at gemme eller på Esc for at annullere. Feltvalideringen håndteres af [Input](https://webc.site/zh/ui/Input). Hvis indsendelsen afvises, eller der opstår en fejl i anmodningen, vises en meddelelse over handlingsknapperne, og udkastet gemmes, så du kan prøve igen.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('By')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Nuværende by', 'Indtast bynavn')
```

- `EditRow(dom, value, editor, onSaved?, render?)` modtager den aktuelle streng og editoren. Som standard vises værdien som tekst, men du kan også bruge `render(dom, value)` til at vise eksempelvis et profilbillede. Funktionen returnerer en valgfri oprydningsfunktion.
- `editor(form, value)` returnerer `[første inputfelt, submit, unmount]`. Ved indsendelse kaldes `submit()`. Ved succes returneres en ny visningsstreng; ved afvisning returneres `null`, og ved fejl kastes en undtagelse. Asynkron indsendelse understøttes, og indtastningen gemmes, hvis den mislykkes.
- `init(title, invalid?, action?)` opdaterer feltets navn, afvisningsmeddelelsen og ikonet, mens det redigerede indhold bevares. En ekstern knap kan også kalde `start(button)` for at starte redigeringen.
- Efter en vellykket indsendelse kaldes `onSaved(value)`. Kald `unmount()` for at rydde formularen og visningsindholdet. Gemte ændringer, der allerede er blevet indsendt, meddeles stadig den kaldende side.

## Brug visningslinje og formular separat

- `editLine(dom, onEdit, pos?)` returnerer en visningslinje. Kald `init(title, value, action)` for at opdatere teksten. `leading` til venstre kan bruges til at knytte et profilbillede til, mens `current` viser den aktuelle værdi. Blyanten bruger [Pop](https://webc.site/zh/ui/Pop) til at vise handlingsoplysninger, som standard placeret til venstre. Klik på blyanten for at kalde `onEdit`, og kald `unmount()`, når brugeren forlader siden.
- `editForm(dom, editor, value, onSaved, onCancel)` knytter en formular til den angivne beholder og returnerer `[init, unmount]`. Kald `init(invalid)` for at indstille en afvisningsmeddelelse. Editoren kan modtage en tredje parameter for gemmeknappen, som kan sættes til `disabled`, indtil indholdet er klar.
- Når der kun skal ændres en kort tekstlinje, kan du direkte bruge [InlineEdit](https://webc.site/zh/ui/InlineEdit).
