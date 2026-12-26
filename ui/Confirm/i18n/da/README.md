# Vent på brugerens bekræftelse, før operationen udføres

Anvendes til operationer, der kræver yderligere bekræftelse, såsom opdatering af tokens eller sletning af poster. Klik på bekræft for at returnere `true`; afbrydelse, tryk på Esc, klik på overlayet eller lukknappen nederst returnerer `false`. Når popup-vinduet er lukket, og fokus er genvundet, beslutter den kaldende kode, om anmodningen skal sendes.

```js
if (await Confirm('Opdater token?')) await refresh()
```

## Navngiv knapper efter operationen

```js
const accepted = await Confirm(
  'Slet token?',
  'Efter sletning kan det ikke gendannes, og tilknyttede applikationer mister adgangsrettighederne.',
  'Slet token',
  'Bevar'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` returnerer `Promise<boolean>`. Titel er obligatorisk; beskrivelsen vises som standard skjult, og knapperne viser som standard "Bekræft" og "Afbryd".
- Al tekst vises som ren tekst. Når vinduet åbnes, er fokus på afbrydelsesknappen. Brug Tab til at skifte mellem knapper, og tryk på Enter eller mellemrumstasten for at udføre den aktuelle operation.
- Hvert kald afventes separat. Ved overlappende åbninger afbryder Esc kun det øverste vindue.

## Opdater tekst og luk på forhånd

```js
const [result, init, close] = confirmOpen('Slet token?')
init('Slet token?', 'Efter sletning kan det ikke gendannes.', 'Slet', 'Bevar')
```

- Kald `init(title, detail?, accept?, cancel?)` i sidens `$i18n`-callback for at opdatere teksten på stedet og bevare fokus. Standardteksten på knapperne opdateres automatisk efter sprog.
- Kald `close()` ved afinstallation af siden for kun at afbryde den aktuelle bekræftelse; gentagne kald har ingen virkning. Værdien fra `await result` er den samme som fra `await Confirm(...)`.
- Når du bruger et brugerdefineret [Box](https://webc.site/zh/ui/Box)-layout, returnerer `confirmMount(card, done)` `[init, unmount]`. Klik på en knap kalder `done(true)` eller `done(false)`, og det overordnede lag håndterer lukning og afinstallation.
