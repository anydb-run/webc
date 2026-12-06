# Beholder for lys kodevisning og én-klikkskopiering

En lys, svakt gradientert glassaktig kodeblokk og kommandoboks for enkeltlinjer, med innebygd `Copy`-ikon for kopiering.

## Brukseksempel

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametere og returverdier

- `dom`: Vertsnoden som skal festes
- `textGet`: Kodestreng eller en funksjon som returnerer en streng `() => string`
- `lang`: Valgfritt språkidentifikator
- `inline`: Angir om kompakt kommandomodus for enkeltlinjer skal aktiveres, standardverdi `false`
- Returnerer `[setText, unmount]`: Funksjon for oppdatering av innhold og funksjon for avmontering og opprydding
