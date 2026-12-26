# Du kan ange datum, månad och år manuellt eller välja dem från en kalender

Välj önskad precision. Använd `InputDate` för avresedatum, `InputMonth` för faktureringsmånad och `InputYear` för examensår. Månad och år kompletterar inte med fiktiva dagar eller månader.

```js
const departure = InputDate(form)
departure.init('Avresedatum')
```

## Inmatning och val

- Ange `20280229`, `2028/2/29` eller `2028-2-29`. Efter att du tryckt på Enter eller lämnat inmatningsfältet visas värdet enhetligt som `2028-02-29`. Ogiltiga datum behålls som inmatat med en varning; tryck på Esc för att återställa till föregående giltiga värde.
- Klicka på kalendern till höger eller tryck på ↓ i inmatningsfältet för att expandera den. Klicka på året eller månaden högst upp för att hoppa till ett specifikt värde, och använd knapparna till vänster och höger för att bläddra mellan sidor. Varje vecka börjar på måndag.
- Använd piltangenterna för att flytta mellan datumceller, Page Up och Page Down för att bläddra mellan sidor, och Enter eller mellanslag för att välja ett datum. Tryck på Esc för att dölja kalendern; valda värden ändras inte under bläddring.
- Nederst kan du rensa värdet eller välja dagens datum, denna månad eller detta år baserat på enhetens lokala tid.

## Precision och returvärden

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Faktureringsmånad')
bill.setVal('2026-06')
graduation.init('Examensår')
graduation.setVal('2024')
```

- Samma modul exporterar som standard `InputDate` samt de namngivna exporterna `InputMonth` och `InputYear`. Alla tre instanserna tar emot en monteringsbehållare och en valfri `onChange(value)`-funktion.
- Värdena är i ordningen `YYYY-MM-DD`, `YYYY-MM` och `YYYY`, med år i intervallet 0001 till 9999. Vid rensning blir värdet `''`. En avisering skickas endast när ett giltigt värde som användaren har skickat in har ändrats.
- `init(label)` uppdaterar den flytande etiketten. Funktionen kan anropas igen vid språkbyte, och då bevaras inmatning, val och bläddringsposition.
- `setVal(text, notify = false)` skriver in och formaterar värdet. Funktionen returnerar `true` vid framgång och `false` om värdet är ogiltigt, utan att ändra det befintliga värdet. Ange `true` för att skicka en avisering när värdet ändras.
- `getVal()` returnerar det senaste giltiga värde som skickats in. `input` är det ursprungliga inmatningsfältet och stöder inställning av `name`, `required` och `disabled`. För att läsa den oinskickade originaltexten, använd `input.value`.
- `unmount()` döljer kalendern och tar bort noden samt alla lyssnare.
