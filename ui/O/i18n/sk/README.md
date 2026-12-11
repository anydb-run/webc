# Modrý kruhový podnadpis sekcie

Ľahký nadpis kapitoly s modrým dutým kruhovým prsteňom `#0071e3`, ktorý podporuje pripojenie dodatočného slotu ovládacích prvkov na pravej strane.

## Príklad použitia

```js
const [setTitle, unmount] = O(section_el, 'Dokumentácia komponentu')
```

## Parametre a návratové hodnoty

- `dom`: hostiteľský uzol, do ktorého sa montuje
- `title`: text nadpisu
- `rightRender(extra)`: voliteľná funkcia na vykreslenie pravého slotu, ktorá môže vrátiť funkciu na čistenie
- Vracia `[setTitle, unmount]`: funkciu na aktualizáciu nadpisu a funkciu na odmontovanie a čistenie
