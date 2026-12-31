# Vänta på användarens bekräftelse innan åtgärden utförs

Används för åtgärder som kräver ytterligare bekräftelse, till exempel uppdatering av tokens eller radering av poster. Klicka på bekräfta för att returnera `true`; avbryt, tryck på Esc, klicka på överlagringen eller stängningsknappen nedanför för att returnera `false`. När popup-fönstret stängs och fokus återställs beslutar anroparen om en begäran ska skickas.

```js
if (await Confirm('Uppdatera token?')) await refresh()
```

## Namnge knappar efter åtgärd

```js
const accepted = await Confirm(
  'Radera token?',
  'Efter radering går det inte att återställa. Anslutna applikationer förlorar åtkomsträttigheterna.',
  'Radera token',
  'Behåll'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` returnerar `Promise<boolean>`. Rubriken är obligatorisk, beskrivningen döljs som standard och knapparna visar som standard "Bekräfta" och "Avbryt".
- All text visas som ren text. Vid öppnande ligger fokus på avbryt-knappen. Byt mellan knappar med Tab och utför den aktuella åtgärden med Enter eller mellanslag.
- Varje anrop väntar separat. Om fönster öppnas ovanpå varandra avbryter Esc endast det översta.

## Uppdatera text och stänga i förväg

```js
const [result, init, close] = confirmOpen('Radera token?')
init('Radera token?', 'Efter radering går det inte att återställa.', 'Radera', 'Behåll')
```

- Anropa `init(title, detail?, accept?, cancel?)` i sidans `$i18n`-callback för att uppdatera texten på plats och behålla fokus. Standardtexten på knapparna uppdateras med språket.
- Anropa `close()` när sidan avlägsnas för att endast avbryta den aktuella bekräftelsen. Flera anrop har ingen effekt. Värdet från `await result` är detsamma som från `await Confirm(...)`.
- När du anpassar layouten med [Box](https://webc.site/zh/ui/Box) returnerar `confirmMount(card, done)` `[init, unmount]`. När en knapp klickas anropas `done(true)` eller `done(false)`, och det är det yttre lagret som hanterar stängning och avlägsnande.
