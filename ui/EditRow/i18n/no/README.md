# Rediger og lagre på samme linje

Til venstre vises feltets navn og gjeldende verdi. For tomme verdier vises bare feltets navn. Klikk på blyanten for å åpne skjemaet, trykk Enter for å lagre eller Esc for å avbryte. Feltvalideringen håndteres av [Input](https://webc.site/zh/ui/Input). Hvis innsendingen avslås eller forespørselen feiler, vises en advarsel over handlingsknappen, og utkastet beholdes slik at du kan prøve igjen.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('By')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Nåværende by', 'Skriv inn bynavnet')
```

- `EditRow(dom, value, editor, onSaved?, render?)` tar imot den aktuelle strengen og editoren. Som standard vises verdien som tekst, men du kan også bruke `render(dom, value)` til å vise for eksempel et profilbilde. Funksjonen kan returnere en valgfri oppryddingsfunksjon.
- `editor(form, value)` returnerer `[første inndatafelt, submit, unmount]`. Ved innsending kalles `submit()`. Ved vellykket innsending returneres en ny visningsstreng, ved avvisning returneres `null`, og ved unntak kastes feilen direkte. Asynkron innsending støttes, og inndataene beholdes dersom den mislykkes.
- `init(title, invalid?, action?)` oppdaterer feltets navn, avvisningsmeldingen og ikonmeldingen, samtidig som den pågående redigeringen beholdes. En ekstern knapp kan også kalle `start(button)` for å starte redigeringen.
- Ved vellykket innsending kalles `onSaved(value)`. Kall `unmount()` for å rydde opp i skjemaet og visningsinnholdet. Allerede sendte og lagrede endringer varsler likevel anropssiden.

## Bruke visningslinje og skjema separat

- `editLine(dom, onEdit, pos?)` returnerer en visningslinje. Kall `init(title, value, action)` for å oppdatere teksten. `leading` til venstre kan brukes til å feste et profilbilde, mens `current` viser den gjeldende verdien. Blyanten bruker [Pop](https://webc.site/zh/ui/Pop) til å vise en handlingshint, som som standard vises til venstre. Når du klikker på blyanten, kalles `onEdit`, og når du forlater siden, kalles `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` fester et skjema i den angitte beholderen og returnerer `[init, unmount]`. Kall `init(invalid)` for å angi en avvisningsmelding. Editoren kan ta imot en tredje parameter for lagringsknappen, som bør settes til `disabled` før innholdet er klart.
- Når du bare skal endre én kort tekstlinje, kan du bruke [InlineEdit](https://webc.site/zh/ui/InlineEdit) direkte.
