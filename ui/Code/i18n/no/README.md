# Beholder for lys kodevisning og én-klikkskopiering

En lys, svakt gradientert glassaktig kodeblokk og kommandoboks for enkeltlinjer, med innebygd `Copy`-ikon for kopiering.

## Viktige punkter for integrasjon

Når du bare skal vise en tekstbit, bruker du `Code(dom, text)`. Språkidentifikator og linjemodus kan utelates. Når kommandoen endres, kaller du direkte `setText(next)`, og kopieringsknappen leser det oppdaterte innholdet. Når du fjerner kodeblokken, kaller du `unmount()` for samtidig å rydde opp i kopieringsinteraksjonen.

## Brukseksempel

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametere og returverdier

- `dom`: Vertsnoden som skal festes
- `text`: Initial kodestreng som senere oppdateres på stedet via `setText(text)`
- `lang`: Valgfritt språkidentifikator
- `inline`: Angir om kompakt kommandomodus for enkeltlinjer skal aktiveres, standardverdi `false`
- Returnerer `[setText, unmount]`: Funksjon for oppdatering av innhold og funksjon for avmontering og opprydding
- Når det allerede finnes en kodeknute, bruker du den navngitte uteksporteringen `codeCopy(root, code)` til å legge til en kopieringsknapp i beholderen. Ved å kalle den returnerte oppryddingsfunksjonen kan du fjerne knappen og bevare den opprinnelige koden.
