# Lys kodedisplay-beholder med kopiering i ét klik

Kodeblok og enkeltlinjet kommandoboks i let gradient med glasstruktur, med indbygret `Copy`-ikon til kopiering

## Brugseksempel

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametre og returværdier

- `dom`: Værtnoden til montering
- `text`: Initial kodestreng, som efterfølgende opdateres in-place via `setText(text)`
- `lang`: Valgfrit sprogidentifikation
- `inline`: Om den kompakte enkeltlinjede kommandotilstand skal aktiveres; standardværdi er `false`
- Returnerer `[setText, unmount]`: Funktion til opdatering af indhold og funktion til afinstallering og oprydning
