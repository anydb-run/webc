# Vent til brukaren har bekrefta før operasjonen blir utført

Gjeld for operasjonar som oppdatering av token, sletting av oppteikningar og andre handlingar som krev ytterlegare bekrefting. Klikk på «Bekreft» gir `true`, medan avbryt, Esc, klikk på overlegg eller lukkningsknappen under gir `false`. Etter at dialogen er stengd og fokus er gjenoppretta, avgjer kallaromgjevet om ein skal sende førespurnaden.

```js
if (await Confirm('Oppdater token?')) await refresh()
```

## Gi knappar namn etter operasjonen

```js
const accepted = await Confirm(
  'Slett token?',
  'Kan ikkje gjenopprettast etter sletting. Knytte applikasjonar mistar tilgangsrettar.',
  'Slett token',
  'Behald'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` returnerer `Promise<boolean>`. Tittelen er påkravd. Detaljen er skjult som standard, og knappane viser «Bekreft» og «Avbryt» som standard.
- All tekst visast som rein tekst. Når dialogen opnast, ligg fokus på avbrytningsknappen. Tab byter knapp, Enter eller mellomrom utfører den gjeldande handlinga.
- Kvar kall ventar uavhengig. Når fleire dialogar er opena i lag, avbryt Esc berre den øvste.

## Oppdatere tekst og lukke i forvegar

```js
const [result, init, close] = confirmOpen('Slett token?')
init('Slett token?', 'Kan ikkje gjenopprettast etter sletting.', 'Slett', 'Behald')
```

- Kall `init(title, detail?, accept?, cancel?)` i sideens `$i18n`-tilbakekalling for å oppdatere teksten på staden og behalde fokus. Standard knappetekst oppdaterast med språket.
- Kall `close()` når sida lastast ut for å berre avbryte denne bekreftinga. Dobbeltkalling har ingen effekt. Returverdien frå `await result` er den same som frå `await Confirm(...)`.
- Ved eigne [Box](https://webc.site/zh/ui/Box)-layoutar returnerer `confirmMount(card, done)` `[init, unmount]`. Knappklikk kallar `done(true)` eller `done(false)`, og ytre laget handterer stenging og avlasting.
