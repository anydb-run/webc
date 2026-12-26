# Dropdownbedieningsmenu

Klap het bedieningsmenu uit met de driehoeksknop. Het menu wordt bovenaan de browser weergegeven en kan in een pop-upvenster of een scrollbare lijst worden geplaatst. Het menu wordt automatisch ingeklapt wanneer u buiten het menu klikt of door de scrollbare lijst scrolt.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Meer acties', ['Hernoemen', 'Kopie maken'])
```

- `DropMenu` is geschikt voor tekstacties. Bij een enkel item worden het pictogram en de tekst gecentreerd. Bij een menu met meerdere items wordt de breedte bepaald door de langste regel, waarbij de tekst links is uitgelijnd.
- Elk menu-item heeft de vorm `[callback, pictogram-stijlclass?]`. Wanneer een class wordt meegegeven, kan het pictogram worden ingesteld met `.class > .Ico`.
- De derde parameter is de stijlclass van de activeringsknop. `DropMenu` gebruikt standaard `BtnIco`.
- Roep in de `$i18n`-callback `init(menu-naam, lijst-met-menu-itemteksten)` aan om de taal te schakelen. De knop en het menu delen dezelfde toegankelijkheidsnaam; er wordt bij het zweven geen tooltip weergegeven.
- Gebruik de pijltjestoetsen omhoog en omlaag om het menu te openen of de focus te verplaatsen. Druk op Enter om een actie uit te voeren, en op Esc om het menu in te klappen en terug te keren naar de activeringsknop.
- Roep `unmount()` aan om de component en de event listeners te verwijderen.

## Integratiepunten

Zorg eerst voor de click-callbacks van elk item en stel vervolgens met `init(trigger, label_li)` in dezelfde volgorde de namen van de knop en de menu-items in. Als alleen de taal wordt gewijzigd, hoeft u alleen de labels opnieuw in te stellen. Roep bij het ontkoppelen `unmount()` aan.

## Parameters en exports

- Standaard wordt `DropMenu(dom, item_li, cls = 'BtnIco')` geëxporteerd, wat `[init, unmount]` retourneert. Elk item is in de vorm `[pick, iconClass?]`, waarbij `cls` de stijlclass van de activeringsknop is.
- Genoemde export `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` retourneert `[init, buttons, unmount]`. `panel_cls` voegt een class toe aan het paneel, `fit(menu, width, height)` past de lay-out van het zwevende paneel aan, en `nextRow(buttons, index, delta)` verwerkt de navigatie met pijltjestoetsen in een raster met meerdere rijen.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` accepteert een reeds aangemaakt menu-itemnode en retourneert `[init, unmount]`. Na selectie wordt het menu eerst ingeklapt, waarna `onPick(index)` wordt aangeroepen, waarbij de oorspronkelijke native doorgifte van de link behouden blijft. Voor externe menu's kan direct [LinkMenu](https://webc.site/zh/ui/LinkMenu) worden gebruikt.

Voor het pictogrampaneel wordt [DropGrid](https://webc.site/zh/ui/DropGrid) gebruikt, voor het automatisch groeperen van knoppen [DropBar](https://webc.site/zh/ui/DropBar), en wanneer het huidige item moet worden gemarkeerd, wordt [DropChoice](https://webc.site/zh/ui/DropChoice) gebruikt.
