# Voer die datum, maand en jaar handmatig in of kies dit uit die kalender

Kies die nodige presisie. Gebruik `InputDate` vir die vertrekdatum, `InputMonth` vir die faktuurmaand en `InputYear` vir die afstudeerjaar. Maande en jare vul nie fiktiewe dae of maande aan nie.

```js
const departure = InputDate(form)
departure.init('Vertrekdatum')
```

## Invoer en keuse

- Voer `20280229`, `2028/2/29` of `2028-2-29` in; nadat Enter gedruk is of die invoerveld verlaat is, word dit almal as `2028-02-29` vertoon. Ongeldige datums bly ongewys en 'n kennisgewing word getoon; druk Esc om die vorige geldige waarde te herstel.
- Klik op die kalender regs of druk ↓ in die invoerveld om dit uit te vou. Klik op die jaar of maand bo-aan om direk te spring, en gebruik die linker- en regterknoppies om bladsye te omskakel. Elke week begin op Maandag.
- Gebruik die pyle om tussen datums te beweeg, Page Up en Page Down om bladsye te omskakel, en Enter of Spasiër om 'n datum te kies. Druk Esc om te vou; die reeds gekose waarde word nie terwyl jy blaai verander nie.
- Onderaan kan jy uitveeg, of die toestel se plaaslike datum gebruik om vandag, hierdie maand of hierdie jaar te kies.

## Presisie en terugkerende waardes

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Faktuurmaand')
bill.setVal('2026-06')
graduation.init('Afstudeerjaar')
graduation.setVal('2024')
```

- Dieselfde module voer standaard `InputDate` uit, met benoemde uitvoere vir `InputMonth` en `InputYear`. Al drie invoerpunte aanvaar 'n monteringhouer en 'n opsionele `onChange(value)`.
- Die waardes is onderskeidelik `YYYY-MM-DD`, `YYYY-MM` en `YYYY`, met 'n jaarreeks van 0001 tot 9999. Wanneer dit uitgeveeg word, is die waarde `''`. 'n Kennisgewing word slegs gestuur wanneer 'n geldige waarde wat deur die gebruiker ingedien is, verander.
- `init(label)` werk die zwevende etiket by. Dit kan weer aangeroep word wanneer taal verander word, terwyl die invoer-, keuse- en blaaierposisies behoue bly.
- `setVal(text, notify = false)` skryf die waarde en vorm dit behoorlik. Dit gee `true` terug indien dit suksesvol is, en `false` indien die waarde ongeldig is, terwyl die oorspronklike waarde behoue bly. Oordra `true` om 'n kennisgewing te stuur wanneer die waarde verander.
- `getVal()` gee die laaste ingediende geldige waarde terug. `input` is die oorspronklike invoerveld en ondersteun die instelling van `name`, `required` en `disabled`. Gebruik `input.value` om die oorspronklike, nie-ingediende waarde te lees.
- `unmount()` vou die kalender toe en verwyder die nodusse en luisteraars.
