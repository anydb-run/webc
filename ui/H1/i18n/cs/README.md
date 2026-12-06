# Středově zarovnaná titulní hlavička s kovovým přechodem

Kombinace středově zarovnaného velkého nadpisu a podnadpisu v horní části stránky s jemným kovovým přechodem a lehkým typografickým zpracováním úvodu.

## Příklad použití

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistická multiplatformní knihovna komponent')
```

## Parametry a návratové hodnoty

- `dom`: hostitelský uzel pro připojení
- `title`: text hlavního nadpisu
- `brief`: text podpůrného nadpisu
- Vrací `[setTitle, setBrief, unmount]`: funkce pro aktualizaci nadpisu, aktualizaci úvodu a vyčištění při odpojení
