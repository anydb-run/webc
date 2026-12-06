# Modrý kruhový oddíl – podnadpis

Lehký nadpis kapitoly označený modrým prázdným kruhem `#0071e3`, umožňuje napravo připojit slot pro doplňkové ovládací prvky.

## Příklad použití

```js
const [setTitle, unmount] = O(section_el, 'Dokumentace komponenty')
```

## Parametry a návratové hodnoty

- `dom`: uzel, do něhož se komponenta namontuje
- `title`: text nadpisu
- `rightRender(extra)`: volitelná funkce pro vykreslení pravého slotu, může vrátit funkci pro vyčištění
- Navrátí `[setTitle, unmount]`: funkci pro aktualizaci nadpisu a funkci pro odmontování a vyčištění
