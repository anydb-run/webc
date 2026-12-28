# Rozbaľte pop-up v blízkosti spúšťacieho tlačidla a spravujte čas zatvorenia

Zdieľaný pre Select, SelectSearch, DropMenu a InputDate. V kombinácii so štýlom LgPanel od Lg jednotne určuje okraje, zaoblené rohy, pozadie a tiene. Pop-up sa vykresľuje v najvyššej vrstve prehliadača, aby ho posuvný kontajner neoretal. Volajúci zodpovedá za obsah, rolu, spúšťaciu udalosť aj zaostrenie po otvorení.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` obsahuje spúšťacie tlačidlo `trigger` a pop-up `menu`. Štvrtý parameter umožňuje určiť prvok, podľa ktorého sa pop-up umiestni; predvolene sa používa tlačidlo.
- Piaty parameter `fit(menu, width, height)` upraví veľkosť mriežky podľa šírky vonkajšieho riadka a dostupnej výšky, pričom uprednostňuje zobrazenie nad prvkom.
- `isOpen()` skontroluje aktuálny stav. Atribút `aria-expanded` spúšťacieho prvka označuje, či je pop-up rozbalený; vzhľad pop-upu možno upraviť selektorom `:popover-open`. `position()` po zmene obsahu znova vypočíta polohu.
- `close()` pop-up zbalí, zatiaľ čo `dismiss()` zároveň vráti zaostrenie na tlačidlo. Stlačenie klávesu Esc má rovnaký účinok ako `dismiss()`. Pop-up sa zbalí po kliknutí mimo neho, strate zaostrenia, posunutí vonkajšieho kontajnera alebo zmene veľkosti okna.
- `unmount()` pop-up zbalí a odstráni odpočúvačov; uzol následne odstráni volajúci.
