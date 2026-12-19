# Undertittel for blå ringseksjon

Ein lettvektskapitteloverskrift merka med eit tomt blått ringmerke i fargen `#0071e3`, som støttar at ein kan feste tilleggskontrollspaltar på høgre side.

## Viktige punkt ved tilkopling

Send berre `O(dom, title)` for å generere ein underavsnittstittel. Dersom du treng handteringsknappar på høgre side, gir du `rightRender(extra)` og overlèt funksjonen for å fjerne hendingar som returverdi til tittelkomponenten, slik at han kan rydde opp. Når du oppdaterer tittelen med `setTitle(text)`, blir innhaldet på høgre side bevart.

## Bruksempel

```js
const [setTitle, unmount] = O(section_el, 'Komponentdokumentasjon')
```

## Parametrar og returverdi

- `dom`: Vertsnoden for festinga
- `title`: Overskriftsteksten
- `rightRender(extra)`: Valfri renderingsfunksjon for høgrespalta, som kan returnere ein oppryddingsfunksjon
- Returnerer `[setTitle, unmount]`: ein funksjon for å oppdatere overskrifta og ein oppryddingsfunksjon ved avmontering
