# Rediger og lagre på same linje

Til venstre vises feltname og gjeldande verdi; ved tom verdi vises berre feltname. Klikk på blyanten for å opne skjemaet, trykk Enter for å lagre eller Esc for å avbryte. Feltvalideringa handterast av [Input](https://webc.site/zh/ui/Input). Dersom innsendinga blir avvist eller førespurnaden feilar, visst det ei melding over handteringsknappane, og utkastet blir teke vare på slik at du kan prøve på nytt.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('By')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('By du bur i', 'Skriv inn bynamnet')
```

- `EditRow(dom, value, editor, onSaved?, render?)` mottar den gjeldande strengen og redigeraren. Som standard blir innhaldet vist som tekst, men du kan òg bruke `render(dom, value)` til å vise profilbilete og liknande. Funksjonen kan returnere ein valfri oppryddingsfunksjon.
- `editor(form, value)` returnerer `[første inndatafelt, submit, unmount]`. Ved innsending kallast `submit()`. Ved lukke returnerer funksjonen den nye visingsstrengen, ved avvising returnerer den `null`, og ved feil kastast det eitt unntak. Asynkron innsending er støtta, og inndata blir teke vare på dersom innsendinga mislykkast.
- `init(title, invalid?, action?)` oppdaterer feltname, avvisingsmelding og ikonmelding, medan pågåande redigering blir teke vare på. Ein ekstern knapp kan òg kalle `start(button)` for å starte redigeringa.
- Etter lukka innsending kallast `onSaved(value)`. Kall `unmount()` for å rydde opp i skjemaet og visingsinnhaldet; lagring som allereie er send inn, blir likevel meldt til kallaren.

## Bruk visingslinje og skjema kvar for seg

- `editLine(dom, onEdit, pos?)` returnerer ei visingslinje. Kall `init(title, value, action)` for å oppdatere teksten. `leading` til venstre kan brukast til å vise eit profilbilete, medan `current` viser den gjeldande verdien. Blyanten bruker [Pop](https://webc.site/zh/ui/Pop) til å vise handteringstips, som standard plassert til venstre. Når du klikkar på blyanten, kallast `onEdit`, og når du forlèt sida, kallast `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` festar eit skjema i den oppgitte behaldaren og returnerer `[init, unmount]`. Kall `init(invalid)` for å angje avvisingsmelding. Redigeraren kan ta imot ein tredje parameter for lagringsknappen, som kan settast til `disabled` før innhaldet er klart.
- Når du berre skal endre ei kort tekstlinje, kan du bruke [InlineEdit](https://webc.site/zh/ui/InlineEdit) direkte.
