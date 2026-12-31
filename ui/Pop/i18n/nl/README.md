# Lichte, glasachtige zwevende bubbel-tooltipcomponent

De tooltip kan boven, onder, links of rechts van het trigger-element worden geplaatst. Hij wordt weergegeven bij muisover of toetsenbordfocus en verborgen zodra de muis het gebied verlaat. Wanneer de tooltip zichtbaar moet blijven of interactie met de inhoud vereist is, roep je `setOpen(true)` aan; roep na afloop `setOpen(false)` aan om de vastzetting op te heffen.

## Belangrijke punten voor implementatie

Er zijn twee renderfuncties nodig, die respectievelijk het trigger-gebied en de tooltip-inhoud aanmaken. Beide kunnen een cleanup-functie retourneren. Bij handmatige besturing gebruik je `setOpen(true, cls)` om de tooltip te openen en een statusstijl toe te voegen, `setOpen(false)` om hem te sluiten en `unmount()` om beide gebieden vrij te geven.

## Gebruiksvoorbeeld

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parameters en retourwaarden

- `dom`: het hostnode waaraan de component wordt gekoppeld
- `triggerRender(trig)`: monteert de inhoud van het triggergebied en kan een opruimfunctie retourneren
- `popRender(tip)`: monteert de inhoud van de bubbel en kan een opruimfunctie retourneren
- `pos`: de pop-richting. Ondersteund worden: `'top'`, `'bottom'`, `'left'` en `'right'`, met `'top'` als standaardwaarde. Bij gebruik van `'start'` of `'end'` schakelt de tooltip automatisch van kant op basis van de schrijfrichting van de pagina.
- `cls`: extra klassenamen die aan het rootnode worden toegevoegd
- Retourneert `[setOpen, unmount]`: `setOpen(open, extra_cls)` wordt gebruikt voor gestuurd openen/sluiten en voor het toevoegen van statusklassen (zoals `'Done'`), `unmount()` voor ontkoppeling en opruimen
