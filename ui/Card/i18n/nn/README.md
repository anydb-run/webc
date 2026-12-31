# Problemfrie kort og lister med matt glas

Kort for lenkjer/operasjonar med gjennomskinleg glasutforming og eit responsivt rutenett av lister. Ved sveving kjem ei tynn pil fram på høgre side, og aktivert tilstand blir framheva.

## Viktige punkt ved integrering

Kall `Card(dom)` for å montere, og bruk deretter `init(item_li, index?)` for å vise vanlege lenkjer – då står nettlesaren for overføringa. Dersom du sender med `onPick(item, index)`, byter klikket først ut vald element, og det opphavlege elementet og indeksen blir overleverte til tilbakekallet, slik at applikasjonen handterer navigeringa. Bruk `setActive(-1)` for å fjerne framhevinga, og kall `unmount()` når du forlèt sida.

## Bruksempel

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Kopier komponenten med éin klikk', '/Copy']], 0)
```

## Parametrar og eksport

- `Card(dom, onPick?)` returnerer `[init, setActive, unmount]`. Kvart element er på forma `[name, brief, href?]`. Dersom indeksen blir utelaten i `init`, bevarast den framleis gyldige valde posisjonen.
- Namn eksport `cardOne(dom, name, brief, href, onTap)`: Monterer eitt enkelt kort og returnerer `unmount()`
- `.Card > .Name` brukar horisontalt flex-oppsett og tillèt linjeombrøk, slik at statusetikettar kan visast side ved side ved tittelen
- `.Card.Draft`: variant i utkasttilstand, med strekt, tynn amberkant og lys, varm glassaktig bunntone, brukt for å skilje ut ikkje publiserte poster i utviklingsmodus
