# Du kan indtaste eller vælge dato, måned og år fra kalenderen

Vælg den ønskede præcision. Brug `InputDate` til afrejsedatoen, `InputMonth` til faktureringsmåneden og `InputYear` til eksamensåret. Måneder og år udfyldes ikke med kunstige dage eller måneder.

```js
const departure = InputDate(form)
departure.init('Afrejsedato')
```

## Indtastning og valg

- Indtast `20280229`, `2028/2/29` eller `2028-2-29`. Når du trykker på Enter eller forlader indtastningsfeltet, vises datoen ensartet som `2028-02-29`. Ugyldige datoer bevares med en advarsel, og tryk på Esc for at gendanne den seneste gyldige værdi.
- Klik på kalenderen til højre eller tryk på ↓ i indtastningsfeltet for at åbne den. Klik på året eller måneden øverst for at hoppe direkte til et bestemt tidspunkt, og brug knapperne til venstre og højre til at bladre. Hver uge begynder med mandag.
- Flyt dig mellem datoceller med piletasterne, bladre mellem sider med Page Up og Page Down, og vælg en dato med Enter eller mellemrumstasten. Tryk på Esc for at lukke kalenderen. Den valgte værdi ændres ikke under gennemgangen.
- Nederst kan du rydde værdien eller vælge dagens dato, denne måneds dato eller årets dato baseret på enhedens lokale dato.

## Præcision og returværdier

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Faktureringsmåned')
bill.setVal('2026-06')
graduation.init('Eksamensår')
graduation.setVal('2024')
```

- Samme modul eksporterer som standard `InputDate` samt de navngivne `InputMonth` og `InputYear`. Alle tre indgange tager imod et monteringselement og en valgfri `onChange(value)`.
- Værdierne er henholdsvis `YYYY-MM-DD`, `YYYY-MM` og `YYYY`, og årene spænder fra 0001 til 9999. Når værdien er ryddet, er den `''`. En meddelelse udløses kun, når en gyldig værdi, som brugeren har indsendt, ændres.
- `init(label)` opdaterer det flydende label. Funktionen kan kaldes igen, når sproget skiftes, mens indtastning, valg og gennemgangsstilling bevares.
- `setVal(text, notify = false)` skriver værdien og formaterer den korrekt. Funktionen returnerer `true` ved succes og `false` ved ugyldig indtastning, mens den oprindelige værdi bevares. Angiv `true` for at udløse en meddelelse, når værdien ændres.
- `getVal()` returnerer den seneste indsendte gyldige værdi. `input` er det oprindelige indtastningsfelt og understøtter indstilling af `name`, `required` og `disabled`. Brug `input.value` til at læse den oprindelige, ikke-indsendte tekst.
- `unmount()` lukker kalenderen og fjerner elementer og lyttere.
