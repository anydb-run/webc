# Du kan skrive inn eller velje dato, månad og år frå kalenderen

Velj den presisjonen du treng. Bruk `InputDate` for avreisedato, `InputMonth` for fakturamånad og `InputYear` for utdanningsår. Månad og år vert ikkje utfylte med oppdikta dagar eller månader.

```js
const departure = InputDate(form)
departure.init('Avreisedato')
```

## Innmatting og val

- Skriv inn `20280229`, `2028/2/29` eller `2028-2-29`. Når du trykkjer Enter eller forlèt inntastingsfeltet, blir verdien vist som `2028-02-29`. Ugyldige datoar vert ståande att, og du får ei varsling. Trykk Esc for å gjenopprette den siste gyldige verdien.
- Trykk på kalenderen til høgre eller trykk ↓ i inntastingsfeltet for å opne han. Trykk på året eller månaden øvst for å hoppe til eit anna val. Bruk knappane til venstre og høgre for å bla. Kvar veke byrjar på måndag.
- Naviger i datocellene med piltastane, trykk Page Up og Page Down for å bla, og trykk Enter eller mellomrom for å velje. Trykk Esc for å lukke kalenderen; valget blir ikkje endra medan du blar.
- Nederst kan du tømme verdien eller velje i dag, denne månaden eller dette året basert på den lokale datoen på eininga.

## Presisjon og returverdiar

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Fakturamånad')
bill.setVal('2026-06')
graduation.init('Utdanningsår')
graduation.setVal('2024')
```

- Same modul eksporterer `InputDate` som standard, medan `InputMonth` og `InputYear` er eksporterte med namn. Alle dei tre inngangspunkta tek imot ein monteringskontainer og ein valfri `onChange(value)`.
- Verdiane er høvesvis `YYYY-MM-DD`, `YYYY-MM` og `YYYY`, med år i området 0001 til 9999. Når verdien er tømd, er ho `''`. Varsling sendast berre når ein gyldig verdi som brukaren har sendt inn, endrar seg.
- `init(label)` oppdaterer den flytande merkelappen. Du kan kalle funksjonen på nytt når du byter språk; inntastinga, valet og posisjonen under blaringa vert bevarte.
- `setVal(text, notify = false)` skriv inn og formaterer verdien. Ved lukkast vert `true` returnert; ved ugyldig innhald vert `false` returnert, og den gamle verdien vert bevart. Send `true` for å få varsel når verdien endrar seg.
- `getVal()` returnerer den siste gyldige verdien som vert sendt inn. `input` er det opphavlege inntastingsfeltet og støttar innstilling av `name`, `required` og `disabled`. For å lese den uinnsendte originalteksten, bruk `input.value`.
- `unmount()` lukkar kalenderen og fjernar nodane og lyttarane.
