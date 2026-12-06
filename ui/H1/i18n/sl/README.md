# Osredotočena kovinska gradientna naslovna glava

Kombinacija osredotočenega glavnega naslova in podnaslova za zgornji del strani, z nežnim kovinskim gradientom in postavitvijo z manjšo debelino pisave.

## Primer uporabe

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalna večplatformna knjižnica komponent')
```

## Parametri in vračane vrednosti

- `dom`：vozišče gostitelj za priklop
- `title`：besedilo glavnega naslova
- `brief`：besedilo podnaslova
- Vrača `[setTitle, setBrief, unmount]`: funkcije za posodobitev naslova, posodobitev podnaslova ter odstranitev in čiščenje
