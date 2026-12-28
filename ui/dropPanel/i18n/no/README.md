# Åpne flytende panel nær utløserknappen og styr lukketidspunkt

Kan gjenbrukes av Select, SelectSearch, DropMenu og InputDate. Sammen med Lg sin LgPanel-stil gir det ensartet ramme, runde hjørner, bakgrunn og skygge. Det flytende panelet vises i nettleserens øverste lag for å unngå beskjæring av rullebare beholdere. Anropende kode har ansvaret for innhold, rolle, utløsende hendelser og fokus etter at panelet er åpnet.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` inneholder utløserknappen `trigger` og panelet `menu`. Det fjerde argumentet kan angi hvilket element panelet skal posisjoneres i forhold til; standard er knappen.
- Det femte argumentet `fit(menu, width, height)` kan justere rutenettets størrelse ut fra bredden på den ytre raden og den tilgjengelige høyden, og prioriterer visning ovenfor.
- `isOpen()` henter statusen. `aria-expanded` på utløserelementet angir om panelet er utvidet, og panelets stil kan velges med `:popover-open`. `position()` posisjonerer panelet på nytt etter at innholdet har endret seg.
- `close()` skjuler panelet, mens `dismiss()` også flytter fokus tilbake til knappen. Å trykke på Esc har samme virkning som `dismiss()`. Panelet skjules når man klikker utenfor, fokuset forlater panelet, den ytre raden rulles eller vindusstørrelsen endres.
- `unmount()` skjuler panelet og fjerner lytterne; noden fjernes av den anropende koden.
