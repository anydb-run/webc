# Osredotočena gravirana naslovna glava z gradientom

Kombinacija osredotočenega glavnega naslova in podpisa za vrh strani; s pomočjo `background-clip: text` in notranje sence Crisp se doseže jasna gravirana tekstura.

## Ključne točke povezave

Po priklopu pokličite `init(title, brief?)`, da sinhronizirano nastavite naslov in podnaslov. Če drugi argument izpustite, se podnaslov izbriše. Pri preklopu jezika ohranite prvotno vozlišče, ob uničenju strani pa pokličite `unmount()`.

## Primer uporabe

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimalna knjižnica komponent za več platform')
```

## Parametri in vračane vrednosti

- `dom`：vozišče gostitelj za priklop
- `title`：besedilo glavnega naslova
- `brief`：besedilo podnaslova
- Vrne `[init, unmount]`, ki se uporabljata za posodabljanje vsebine in razstavljanje komponente
