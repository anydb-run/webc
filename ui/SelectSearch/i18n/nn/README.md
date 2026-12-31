# Eit einvalgsnedtrekk som støttar søk etter namn, kortkode og alias

Skriv inn eit søkeord for å filtrere alternativa. Bruk piltastane og Enter for å stadfeste, eller vel med mus eller berøringsskjerm. Esc avbryt redigeringa og gjenoppretter det opphavlege alternativet. Når du forlèt inntastingsfeltet, blir eit fullt samsvar automatisk stadfesta. Det flytande panelet blir plassert med [dropPanel](https://webc.site/zh/ui/dropPanel), og lange lister nyttar den virtuelle rullelista til [Scroll](https://webc.site/zh/ui/Scroll). Høgda blir justert etter innhaldet etter filtrering.

```js
const city = SelectSearch(form)
city.init('By', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Flyplass', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` blir festa inni `dom`. Når brukaren stadfestar eit nytt alternativ, blir `onChange(value)` kalla. Det flytande panelet har som standard same breidd som inntastingsfeltet, men du kan òg sende inn ei kombinasjonsformularrad som justeringselement.
- `init(label, item_li, value?)` oppdaterer merkelappen og alternativa på staden. Kvart element er `[unikt-verdi, namn, kortkode?, aliasliste?]`. Alle felta skal vere strengar, og aliaslista skal vere ei strengarray. Namn støttar delvis samsvar, medan kortkodar og alias støttar prefikssamsvar. Dersom du oppgjev ein kortkode, blir han vist ved val, medan namnet viser over.
- Dersom `value` blir utelaten, blir det noverande valet bevarte. Når verdien er ugyldig, blir det første alternativet valt. Ei tom liste deaktiverer inntastingsfeltet. Når lista blir oppdatert, blir det pågåande søkeordet bevarte.
- `input` er eit opphavleg inntastingsfelt. `getVal()` returnerer den stadfesta verdien, og ei tom liste gjev ei tom streng. `isEditing()` viser om det førelegg ein inntasting som enno ikkje er stadfesta.
- `setVal(value, notify = false)` set alternativet utan å utløyse tilbakekallet som standard. Verdiar som ikkje finst, blir ignorerte.
- `unmount()` lukkar det flytande panelet og ryddar opp i nodar, lyttarar og språkabonnement.
