# Vent på at brukeren bekrefter før operasjonen utføres

Gjelder for operasjoner som krever ytterligere bekreftelse, for eksempel oppdatering av tilgangstoken og sletting av poster. Klikk på bekreft for å returnere `true`; avbryt, trykk Esc, klikk på overleiringen eller lukkeknappen nederst for å returnere `false`. Etter at popup-vinduet er lukket og fokus er gjenopprettet, avgjør den anropende koden om forespørselen skal sendes.

```js
if (await Confirm('Oppdatere tilgangstoken?')) await refresh()
```

## Gi knappene navn etter operasjonen

```js
const accepted = await Confirm(
  'Slette tilgangstoken?',
  'Kan ikke gjenopprettes etter sletting. Tilknyttede apper mister tilgangsrettigheter.',
  'Slett tilgangstoken',
  'Behold'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` returnerer `Promise<boolean>`. Tittelen er obligatorisk, beskrivelsen er skjult som standard, og knappene viser «Bekreft» og «Avbryt» som standard.
- All tekst vises som ren tekst. Når vinduet åpnes, ligger fokus på avbrytknappen. Trykk Tab for å bytte mellom knappene, og trykk Enter eller mellomrom for å utføre den aktuelle operasjonen.
- Hvert anrop avventes uavhengig. Når flere vinduer åpnes over hverandre, avbryter Esc bare det øverste.

## Oppdater tekst og lukk på forhånd

```js
const [result, init, close] = confirmOpen('Slette tilgangstoken?')
init('Slette tilgangstoken?', 'Kan ikke gjenopprettes etter sletting.', 'Slett', 'Behold')
```

- Kall `init(title, detail?, accept?, cancel?)` i sidens `$i18n`-tilbakekalling for å oppdatere teksten på stedet og beholde fokus. Standardteksten på knappene oppdateres i samsvar med språket.
- Kall `close()` når siden avlastes. Dette avbryter bare denne bekreftelsen, og gjentatte anrop har ingen virkning. Verdien som returneres av `await result`, er den samme som for `await Confirm(...)`。
- Ved å bruke et tilpasset [Box](https://webc.site/zh/ui/Box)-oppsett returnerer `confirmMount(card, done)` `[init, unmount]`. Når en knapp klikkes, kalles `done(true)` eller `done(false)`, og det overordnede nivået håndterer lukking og avlasting.
