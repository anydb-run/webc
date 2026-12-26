# Modrý kruhový podnadpis sekcie

Ľahký nadpis kapitoly s modrým dutým kruhovým prsteňom `#0071e3`, ktorý podporuje pripojenie dodatočného slotu ovládacích prvkov na pravej strane.

## Kľúčové body integrácie

Stačí odovzdať `O(dom, title)` a nadpis podsekcie sa vygeneruje. Ak je potrebné umiestniť tlačidlo operácie napravo, poskytnite `rightRender(extra)` a vráťte funkciu na odpojenie udalosti ako návratovú hodnotu, aby komponent nadpisu mohol vykonať vyčistenie. `setTitle(text)` pri aktualizácii nadpisu zachováva obsah napravo.

## Príklad použitia

```js
const [setTitle, unmount] = O(section_el, 'Dokumentácia komponentu')
```

## Parametre a návratové hodnoty

- `dom`: hostiteľský uzol, do ktorého sa montuje
- `title`: text nadpisu
- `rightRender(extra)`: voliteľná funkcia na vykreslenie pravého slotu, ktorá môže vrátiť funkciu na čistenie
- Vracia `[setTitle, unmount]`: funkciu na aktualizáciu nadpisu a funkciu na odmontovanie a čistenie
