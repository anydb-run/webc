# Osredotočena gravirana naslovna glava z gradientom

Kombinacija osredotočenega glavnega naslova in podpisa za vrh strani; s pomočjo `background-clip: text` in notranje sence Crisp se doseže jasna gravirana tekstura.

## Primer uporabe

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalna večplatformna knjižnica komponent')
```

## Parametri in vračane vrednosti

- `dom`：vozišče gostitelj za priklop
- `title`：besedilo glavnega naslova
- `brief`：besedilo podnaslova
- Vrača `[setTitle, setBrief, unmount]`: funkcije za posodobitev naslova, posodobitev podnaslova ter odstranitev in čiščenje
