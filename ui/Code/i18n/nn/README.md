# Lys konteiner for kodevising og éinklikkskopiering

Kodeblokkar og éinradige kommandofelt i lys, svakt gradientert glasstil, med innebygd `Copy`-ikon for kopiering.

## Viktige punkt ved integrering

Når du berre skal vise ein tekststreng, bruk `Code(dom, text)`. Språkmerking og inline-modus kan utletast. Når kommandoen endrar seg, kall direkte `setText(next)`, og kopieringsknappen les det oppdaterte innhaldet. Når du fjernar kodeblokken, kall `unmount()` for å rydde opp i kopieringsinteraksjonen.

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
- Når det allereie finst ein kode-node, bruk den namngjevne eksporten `codeCopy(root, code)` for å leggje til ein kopieringsknapp i behaldaren. Kall den returnerte oppryddingsfunksjonen for å fjerne knappen og behalde den opphavlege koden.
