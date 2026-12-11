# Ľahký kontajner pre virtuálne prekrývajúce posuvníky

Skryje natívne posuvníky a vykreslí plávajúce ťahacie posuvné jazdce v oboch osiach.

## Príklad použitia

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametre a návratové hodnoty

- `dom`: vonkajší hostiteľský uzol s pevnou výškou alebo šírkou
- `axis`: smer posúvania, `'v'`（vertikálne）alebo `'h'`（horizontálne）
- `cls`: dodatočná trieda štýlu
- Vracia `[inner, sync, unmount]`: kontejner obsahu, funkcia na prepočet rozmerov a funkcia na zničenie
