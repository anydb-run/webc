# Uittrekbare aksiemenu

Klik op die driehoekknoppie om die aksies uit te vou. Die menu verskyn op die boonste vlak van die blaaier en kan binne 'n pop-up of 'n rolbare lys geplaas word. Dit klap outomaties toe wanneer daar buite die menu of binne die rolbare lys geklik word.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Meer aksies', ['Hernoem', 'Kopie skep'])
```

- `DropMenu` is geskik vir teksgebaseerde aksies. Die ikoon en teks van 'n enkele item word saam gesentreer. 'n Menu met verskeie items neem die breedte van die langste ry aan, met die teks links uitgelyn.
- Elke menitem is `[opskalerfunksie, ikoonstylklassenaam?]`. Wanneer 'n klassenaam oorgedra word, kan `.klassenaam > .Ico` gebruik word om die ikoon in te stel.
- Die derde parameter is die stylklassenaam van die ontketeningsknoppie. `DropMenu` gebruik standaard `BtnIco`.
- Roep `init(menunaam, lys_menitemtekste)` binne die `$i18n`-opskalerfunksie aan om die taal te verander. Die knoppie en menu deel dieselfde toeganklikheidsnaam, en 'n opvoorbubbel word nie tydens oorbly vertoon nie.
- Druk die pylknoppies op of af om die menu oop te maak of die fokus te verskuif; druk Enter om 'n item uit te voer, en druk Esc om die menu toe te maak en na die ontketeningsknoppie terug te keer.
- Roep `unmount()` aan om die komponent en al die luisteraars te verwyder.

## Belangrike integrasiepunte

Verskaf eers die klik-opskalerfunksies vir elke item, en gebruik daarna `init(trigger, label_li)` om die knoppie- en menitemname in dieselfde volgorde in te stel. Wanneer slegs die taal verander word, stel die etikette net weer in. Roep `unmount()` tydens ontmontering aan.

## Parameters en uitvoere

- Die verstekuitvoer is `DropMenu(dom, item_li, cls = 'BtnIco')`, wat `[init, unmount]` teruggee. Elke item is `[pick, iconClass?]`, en `cls` is die stylklassenaam van die ontketeningsknoppie.
- Die benoemde uitvoer is `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, wat `[init, buttons, unmount]` teruggee. `panel_cls` voeg klassename by die paneel, `fit(menu, width, height)` pas die uitleg van die zweeflaag aan, en `nextRow(buttons, index, delta)` hanteer die rigtingpylbeweging deur 'n rooster met verskeie rye.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` aanvaar ’n reeds geskepte spyskaartitemknooppunt en gee `[init, unmount]` terug. Ná keuse word die spyskaart eers toegemaak, waarna `onPick(index)` aangeroep word, terwyl die oorspronklike oorskakeling van die skakel behoue bly. Eksterne skakelspyskaarte kan direk [LinkMenu](https://webc.site/zh/ui/LinkMenu) gebruik.

Die ikoonpaneel gebruik [DropGrid](https://webc.site/zh/ui/DropGrid), die outomatiese opberging van knoppies gebruik [DropBar](https://webc.site/zh/ui/DropBar), en [DropChoice](https://webc.site/zh/ui/DropChoice) moet gebruik word wanneer die huidige item aangedui moet word.
