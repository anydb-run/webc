# Enkeltvalgs nedtrekksliste med søk etter navn, kortkode og alias

Skriv inn nøkkelord for å filtrere alternativer, bruk piltastene og Enter for å bekrefte, eller velg med mus eller berøringsskjerm. Esc avbryter redigeringen og gjenoppretter det opprinnelige alternativet. Når du forlater inntastingsfeltet, bekreftes fullstendig samsvarende innhold automatisk. Overlegget bruker [dropPanel](https://webc.site/zh/ui/dropPanel) for plassering, og lange lister gjenbruker den virtuelle rullelisten til [Scroll](https://webc.site/zh/ui/Scroll); høyden justeres etter innholdet etter filtrering.

```js
const city = SelectSearch(form)
city.init('by', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('flyplass', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` monteres i `dom`. `onChange(value)` kalles når brukeren bekrefter et nytt alternativ. Nedtreksfeltet er som standard like bredt som inndatafeltet, men en sammensatt formularlinje kan også overføres som justerelement.
- `init(label, item_li, value?)` oppdaterer etiketten og alternativene på plass. Hvert element er `[entydig verdi, navn, forkortet kode?, alias-liste?]`. Alle felt er strenger, og aliaslisten er et array av strenger. Navnet støtter delvis treff, mens forkortet kode og alias støtter prefikstreff. Når en forkortet kode er angitt, vises koden etter at alternativet er valgt, og navnet vises over.
- Når `value` utelates, beholdes det aktuelle valget, og når det er ugyldig, velges det første elementet. En tom liste deaktiverer inndatafeltet. Når listen oppdateres, beholdes søkeordet som er i ferd med å tastes.
- `input` er et nativt inndatafelt. `getVal()` returnerer den bekreftede verdien, og en tom streng når listen er tom. `isEditing()` indikerer at det for øyeblikket finnes ubekreftet inndata.
- `setVal(value, notify = false)` setter alternativet og utløser som standard ikke noen tilbakekalling. Verdier som ikke finnes, ignoreres.
- `unmount()` lukker nedtreksfeltet og rydder opp i noder, lyttere og språkabonnementer.
