# Vis en flydende panel i nærheden af udløserknappen og styr tidspunktet for lukning

Kan genbruges af Select, SelectSearch, DropMenu og InputDate. Sammen med Lg's LgPanel-stil sikres ensartet kantlinje, afrundede hjørner, baggrund og skygge. Panellet vises i browserens øverste lag, så det ikke beskæres af rullebare containere. Anvenderen har ansvaret for indhold, rolle, udløsende hændelse og fokus efter åbning.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` indeholder udløserknappen `trigger` og panellet `menu`. Det fjerde parameter kan angive det element, positioneringen skal baseres på; standardværdien er knappen.
- Det femte parameter `fit(menu, width, height)` kan justere gitterets størrelse efter den ydre rækes bredde og den tilgængelige højde, med prioritet for visning ovenover.
- `isOpen()` returnerer status. Udløserelementets `aria-expanded` angiver, om panellet er åbent, og panellets stil kan vælges med `:popover-open`. `position()` genpositionerer panellet, når indholdet ændres.
- `close()` lukker panellet, mens `dismiss()` samtidig genplacerer fokus på knappen. Tryk på Esc svarer til `dismiss()`. Panellet lukkes, når der klikkes udenfor, fokus forlader elementet, man ruller i den ydre beholder eller vinduets størrelse ændres.
- `unmount()` lukker panellet og fjerner hændelseslytterne; knuden fjernes af anvenderen.
