# Sømløse kort og lister i mattglass

Halvgjennomsiktige kort med glassfølelse for lenker/operasjoner og en responsiv rutenettliste; ved hover vises en tynn pil på høyre side, og aktiv tilstand utheves.

## Viktige punkter for tilkobling

Kall `Card(dom)` for å montere, og bruk `init(item_li, index?)` for å vise vanlige lenker; da håndterer nettleseren navigeringen. Når `onPick(item, index)` sendes med, byttes først det valgte elementet ved klikk, og deretter sendes det opprinnelige elementet og indeksen til tilbakekallet, slik at applikasjonen håndterer navigeringen. Bruk `setActive(-1)` for å fjerne markeringen, og kall `unmount()` når du forlater siden.

## Brukseksempel

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Kopier', 'Komponent for kopiering med ett klikk', '/Copy']], 0)
```

## Parametere og eksport

- `Card(dom, onPick?)` returnerer `[init, setActive, unmount]`. Hvert element er `[name, brief, href?]`. Hvis indeksen utelates i `init`, beholdes en fortsatt gyldig valgt posisjon.
- Navngitt eksport `cardOne(dom, name, brief, href, onTap)`: Monterer ett enkelt kort og returnerer `unmount()`.
- `.Card > .Name` bruker horisontell flexbox med linjeskift, slik at statusetiketter kan vises side ved side ved siden av tittelen
- `.Card.Draft`: utkastvariant med stiplede, amberfargede tynne rander og lys, varm glasgrunnfarge, for å skille ikke publiserte elementer i utviklingsmodus
