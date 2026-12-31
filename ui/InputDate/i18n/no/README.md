# Du kan skrive inn eller velge dato, måned og år fra kalenderen

Velg presisjonen etter behov. Bruk `InputDate` for avreisedato, `InputMonth` for faktureringsmåned og `InputYear` for utdanningsår. Måneder og år suppleres ikke med oppdiktede dager eller måneder.

```js
const departure = InputDate(form)
departure.init('Avreisedato')
```

## Inntasting og valg

- Skriv inn `20280229`, `2028/2/29` eller `2028-2-29`. Etter at du trykker Enter eller forlater inntastingsfeltet, vises verdien som `2028-02-29`. Ugyldige datoer beholdes som oppgitt, og en advarsel vises. Trykk Esc for å gjenopprette forrige gyldige verdi.
- Klikk på kalenderen til høyre eller trykk ↓ i inntastingsfeltet for å åpne den. Klikk på året eller måneden øverst for å hoppe til et bestemt valg, og bruk knappene til høyre og venstre for å bla gjennom. Hver uke starter på mandag.
- Bruk piltastene for å bevege deg mellom datocellene, Page Up og Page Down for å bla gjennom måneder, og Enter eller mellomromstasten for å velge. Trykk Esc for å lukke. Valget endres ikke mens du blar.
- Nederst kan du tømme verdien eller velge dagens dato, denne måneden eller dette året basert på enhetens lokale tid.

## Presisjon og returverdier

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Faktureringsmåned')
bill.setVal('2026-06')
graduation.init('Utdanningsår')
graduation.setVal('2024')
```

- Modulen eksporterer som standard `InputDate` og navngitte `InputMonth` og `InputYear`. Alle tre inngangspunktene mottar en monteringskontainer og en valgfri `onChange(value)`-funksjon.
- Verdiene er henholdsvis `YYYY-MM-DD`, `YYYY-MM` og `YYYY`, med år fra 0001 til 9999. Når verdien er tømt, er den `''`. En varsling sendes bare når en sendt gyldig verdi endres.
- `init(label)` oppdaterer den flytende etiketten. Den kan kalles på nytt når språket byttes, og inntastingen, valget og gjennomgangsposisjonen beholdes.
- `setVal(text, notify = false)` skriver inn og formaterer verdien. Returnerer `true` ved suksess og `false` ved ugyldig verdi, uten å endre den gjeldende verdien. Angi `true` for å sende varsling når verdien endres.
- `getVal()` returnerer den sist sendte gyldige verdien. `input` er det native inntastingsfeltet og støtter `name`, `required` og `disabled`. Bruk `input.value` for å lese den usendte opprinnelige teksten.
- `unmount()` lukker kalenderen og fjerner nodene og lytterne.
