# Modalni iskačući prozor (podržava masku, gumb za zatvaranje i zatvaranje tipkom Esc)

Centrirani modalni prozor s efektom zamagljenog stakla; podržava prilagođeni sadržaj kartice, zatvaranje klikom na prekrivku i prečacem tipkom `Esc`.

## Primjer uporabe

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Sadržaj obavijesti')
  $add(card, title)
  return () => {}
})
```

## Objašnjenje parametara

- `render(card, boxClose)`：montira sadržaj iskačuće prozora i može vratiti zatvarač za čišćenje
- `dom`：ciljni kontejner za montiranje, zadano se koristi `$root()`
- `cls`：Dodatno ime klase koje se pridodaje korijenskom čvoru `.Box` (npr. `Wide` za široki iskačući prozor)
- `onClose`：Povratna funkcija obavijesti nakon zatvaranja skočnog prozora
- `closable`: Određuje dopušta li se zatvaranje klikom na prekrivku, gumbom za zatvaranje ili tipkom `Esc`, zadano `true`
