# Mund ta shkruani dorërisht ose ta zgjidhni nga kalendari datën, muajin dhe vitin

Zgjidhni nivelin e saktësisë sipas nevojës. Për datën e nisjes përdorni `InputDate`, për muajin e faturës `InputMonth`, për vitin e diplomimit `InputYear`. Muaji dhe viti nuk plotësohen me ditë apo muaj fiktivë.

```js
const departure = InputDate(form)
departure.init('Data e nisjes')
```

## Hyrje dhe zgjedhje

- Hyni `20280229`, `2028/2/29` ose `2028-2-29`; pasi të shtypni Enter ose të largoheni nga fusha e hyrjes, do të shfaqet në mënyrë të unifikuar si `2028-02-29`. Datat e pavlefshme ruhen siç janë dhe shfaqet një njoftim; shtypni Esc për të rikthyer vlerën e fundit të vlefshme.
- Bëni klikim mbi kalendarin në të djathtë ose shtypni ↓ brenda fushës së hyrjes për ta hapur. Bëni klikim mbi vitin ose muajin në pjesën e sipërme për të kaluar drejtpërdrejt te zgjedhja; butonat majtas-djathtas përdoren për të ndërruar faqet. Çdo javë fillon të hënën.
- Brenda celave të datës lëvizni me tastet e drejtimit; Page Up dhe Page Down përdoren për të ndërruar faqet, ndërsa Enter ose hapësira përdoren për të zgjedhur. Shtypni Esc për ta mbyllur; gjatë shfletimit vlera e zgjedhur nuk ndryshon.
- Në pjesën e poshtme mund ta zbrazni fushën ose, sipas datës vendore të pajisjes, të zgjidhni ditën e sotme, muajin aktual ose vitin aktual.

## Saktësia dhe vlerat e kthyera

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Muaji i faturës')
bill.setVal('2026-06')
graduation.init('Viti i diplomimit')
graduation.setVal('2024')
```

- I njëjti modul eksporton si parazgjedhje `InputDate` dhe eksporton me emër `InputMonth` dhe `InputYear`. Të tria pikat hyrëse pranojnë një enë lidhëse dhe, në mënyrë opsionale, `onChange(value)`.
- Vlerat janë përkatësisht `YYYY-MM-DD`, `YYYY-MM`, `YYYY`; intervali i viteve është nga 0001 deri në 9999. Kur fusha zbrazet, vlera është `''`. Njoftimi dërgohet vetëm kur ndryshon vlera e vlefshme e dërguar nga përdoruesi.
- `init(label)` përditëson etiketën lundruese. Mund të thirret përsëri kur ndryshon gjuha, duke ruajtur pozicionet e hyrjes, zgjedhjes dhe shfletimit.
- `setVal(text, notify = false)` shkruan dhe rregullon formatin. Në rast sukses kthen `true`; në rast pavlefshmëri kthen `false` dhe e mban vlerën e mëparshme. Duke kaluar `true`, mund të njoftohet përdoruesi kur vlera ndryshon.
- `getVal()` kthen vlerën e fundit të vlefshme të dërguar. `input` është fusha origjinale e hyrjes dhe mbështet vendosjen e `name`, `required`, `disabled`. Për të lexuar tekstin origjinal të padërguar, përdorni `input.value`.
- `unmount()` mbyll kalendarin dhe heq elementet si edhe dëgjuesit.
