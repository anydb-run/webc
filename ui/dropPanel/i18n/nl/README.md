# Toon een zwevend paneel nabij de activeringsknop en beheer het sluitmoment

Te hergebruiken door Select, SelectSearch, DropMenu en InputDate. Combineer met de LgPanel-stijl van Lg voor uniforme randen, afgeronde hoeken, achtergrond en schaduwen. Het zwevende paneel gebruikt de bovenste laag van de browser, zodat het niet wordt afgesneden door een scrollbare container. De aanroeper is verantwoordelijk voor de inhoud, de rol, de activeringsgebeurtenis en de focus nadat het paneel is geopend.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` bevat de activeringsknop `trigger` en het zwevende paneel `menu`. Met de vierde parameter kan een positioneringselement worden opgegeven; standaard wordt de knop gebruikt.
- De vijfde parameter `fit(menu, width, height)` past de rastergrootte aan op basis van de breedte van de buitenste rij en de beschikbare hoogte, met voorrang aan weergave aan de bovenkant.
- `isOpen()` controleert de status. `aria-expanded` van het activeringselement geeft de uitgevouwen status aan; de stijl van het zwevende paneel kan worden geselecteerd met `:popover-open`. `position()` herpositioneert het paneel nadat de inhoud is gewijzigd.
- `close()` klapt het paneel in; `dismiss()` geeft tegelijkertijd de focus terug aan de knop. Drukken op Esc heeft hetzelfde effect als `dismiss()`. Het paneel wordt ingeklapt bij een klik buiten het paneel, wanneer de focus het paneel verlaat, bij het scrollen van de buitenste container of bij het aanpassen van de venstergrootte.
- `unmount()` klapt het paneel in en verwijdert de listeners; de node wordt door de aanroeper verwijderd.
