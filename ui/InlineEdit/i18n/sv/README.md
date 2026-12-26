# Redigera en enskild rad på plats

Passar för kort text som användarnamn och smeknamn. Klicka på pennan eller dubbelklicka på det aktuella värdet, så ersätts visningsraden av ett inmatningsfält där originaltexten markeras. Tryck på Enter eller klicka på bocken för att spara, tryck på Esc eller klicka på kryssat för att avbryta. Om fokus flyttas bevaras utkastet.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('användarnamn', 'Detta användarnamn är redan upptaget')
```

- `rename(value)` tar emot text där mellanslag i början och slutet har tagits bort. Vid lyckad sparning returneras `1`, vid avslag `0`, och vid nätverksfel kastas ett undantag direkt. Asynkron retur stöds.
- Tomt innehåll kan inte skickas in. Om innehållet inte har ändrats stängs fältet direkt. Om sparandet misslyckas bevaras inmatningen och du kan försöka igen efter att ha gjort ändringar. Den valfria funktionen `onSaved(value)` anropas endast när en faktisk ändring lyckas.
- Den sista parametern är `autocomplete` för det ursprungliga inmatningsfältet, med standardvärdet `off`.
- `init(title, invalid?)` uppdaterar etiketten och avvisningsmeddelandet. Funktionen kan anropas igen vid språkbyte, medan den aktuella inmatningen bevaras.
- En extern knapp kan anropa `start()` för att påbörja redigering. Anropa `unmount()` när sidan lämnas.

När flera inmatningsfält ska skickas in samtidigt kan `editForm` i [EditRow](https://webc.site/zh/ui/EditRow) användas för att montera formuläret på en separat sida.
