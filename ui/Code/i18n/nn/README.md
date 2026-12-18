# Lys konteiner for kodevising og éinklikkskopiering

Kodeblokkar og éinradige kommandofelt i lys, svakt gradientert glasstil, med innebygd `Copy`-ikon for kopiering.

## Bruksdøme

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametrar og returverdiar

- `dom`: Vertsnoden for montering
- `text`: Initial kodestreng, som seinare blir oppdatert på staden med `setText(text)`
- `lang`: Valfri språkidentifikator
- `inline`: Om éinradig kompakt kommandomodus skal aktiverast, standard `false`
- Returnerer `[setText, unmount]`: Funksjon for å oppdatere innhaldet og funksjon for avmontering og opprydding
