# Naadloze matglazen kaarten en lijsten

Transparante, glasachtige link-/actiekaarten en een adaptieve rasterlijst; bij het zweven verschijnt rechts een dunne pijl en wordt actieve highlight ondersteund.

## Belangrijke punten voor integratie

Roep `Card(dom)` aan om te mounten, en gebruik vervolgens `init(item_li, index?)` om een gewone link weer te geven; de browser is dan verantwoordelijk voor de doorverwijzing. Wanneer `onPick(item, index)` wordt meegegeven, wordt bij een klik eerst het geselecteerde item gewijzigd, waarna het oorspronkelijke item en de index aan de callback worden doorgegeven zodat de applicatie de navigatie kan afhandelen. Gebruik `setActive(-1)` om de highlight te wissen, en roep `unmount()` aan bij het verlaten van de pagina.

## Gebruiksvoorbeeld

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Component voor kopiëren met één klik', '/Copy']], 0)
```

## Parameters en exports

- `Card(dom, onPick?)` geeft `[init, setActive, unmount]` terug. Elk item heeft de vorm `[name, brief, href?]`. Wanneer bij `init` de index wordt weggelaten, blijft de nog geldende selectie behouden.
- Genaamde export `cardOne(dom, name, brief, href, onTap)`: monteert een enkele kaart en retourneert `unmount()`
- `.Card > .Name` gebruikt een horizontale flex-indeling met omwikken toegestaan, zodat statuslabels naast de titel zij aan zij getoond kunnen worden
- `.Card.Draft`: variant voor de conceptstatus, met een gestreepte ambrakleurige dunne rand en een licht-warme glazen achtergrond, gebruikt in de ontwikkelmodus om niet-gepubliceerde items te onderscheiden
