# Rozbalení panelu v blízkosti spouštěcího tlačítka a správa časování zavření

K opětovnému použití pro Select, SelectSearch, DropMenu a InputDate. Ve spojení se stylem LgPanel od Lg zajišťuje jednotné rámečky, zaoblené rohy, pozadí a stíny. Panel se zobrazuje na nejvyšší úrovni prohlížeče, aby jej posouvatelný kontejner neodstřihával. Volající je zodpovědný za obsah, roli, spouštěcí událost a zaostření po otevření.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` obsahuje spouštěcí tlačítko `trigger` a panel `menu`. Čtvrtým parametrem lze určit prvek pro umístění; výchozí je tlačítko.
- Pátý parametr `fit(menu, width, height)` upravuje velikost mřížky podle šířky vnějšího řádku a dostupné výšky, přičemž upřednostňuje zobrazení nahoře.
- `isOpen()` dotazuje stav. Atribut `aria-expanded` spouštěcího prvku označuje rozbalený stav, vzhled panelu lze upravit selektorem `:popover-open`. `position()` znovu umístí panel po změně obsahu.
- `close()` panel zabalí, `dismiss()` zároveň vrátí zaostření na tlačítko. Stisknutí Esc má stejný účinek jako `dismiss()`. Panel se zabalí také po kliknutí mimo, přesunutí zaostření ven, posunutí vnějšího kontejneru nebo změně velikosti okna.
- `unmount()` panel zabalí a odhlásí posluchače; uzel odstraní volající.
