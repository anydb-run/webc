# Beherako eragiketen menua

Erabili triangelu-botoia eragiketak zabaltzeko. Menua arakatzailearen goiko geruzan agertzen da, eta pop-up baten edo zerrenda korapilagarri baten barruan kokatu daiteke. Menuaren kanpoan klik egitean edo zerrenda korapilagarria korapilatzean, berez itxi egiten da.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Eragiketa gehiago', ['Berrizendatu', 'Kopia sortu'])
```

- `DropMenu` testu-eragiketetarako egokia da. Elementu bakarrean, ikonoa eta testua erdian daude. Elementu anitzeko menuetan, zabalera ilararik luzeenaren arabera zehazten da, eta testua ezkerrean dago alineatuta.
- Menu-elementu bakoitza `[eragiketa, ikonoaren estilo-klasea?]` da. Klase bat emanez gero, `.klasea > .Ico` erabil daiteke ikonoa ezartzeko.
- Hirugarren parametroa aktibazio-botoiaren estilo-klasea da. `DropMenu`-k, berez, `BtnIco` erabiltzen du.
- `$i18n` eragiketan `init(menu-izena, menu-elementuen testu-zerrenda)` deitzea nahikoa da hizkuntza aldatzeko. Botoiak eta menuak irisgarritasun-izen bera partekatzen dute, eta ez da burbuilarik agertzen gainean pasatzean.
- Goiko-beheko geziak erabili menua irekitzeko edo fokua mugitzeko; Sartu tekla exekutzeko, eta Esc tekla menua ixteko eta aktibazio-botoira itzultzeko.
- Deitu `unmount()` osagaia eta entzuleak kentzeko.

## Integratzeko puntuak

Lehenik, eman elementu bakoitzaren klik-eragiketa; ondoren, erabili `init(trigger, label_li)` botoien eta menu-elementuen izenak ordena berean ezartzeko. Hizkuntza bakarrik aldatzean, etiketak berreraikitzea besterik ez da behar. Desinstalatzeko, deitu `unmount()`.

## Parametroak eta esportazioak

- Esportazio lehenetsia `DropMenu(dom, item_li, cls = 'BtnIco')` da, eta `[init, unmount]` itzultzen du. Elementu bakoitza `[pick, iconClass?]` da, eta `cls` aktibazio-botoiaren estilo-klasea da.
- Esportazio izendatua `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` da, eta `[init, buttons, unmount]` itzultzen du. `panel_cls` panelaren klasea gehitzen du; `fit(menu, width, height)`-k geruzaren diseinua egokitzen du; eta `nextRow(buttons, index, delta)`-k ilara anitzeko sareko gezien bidezko mugimendua kudeatzen du.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` sortututako menu-elementuaren nodoa hartzen du, eta `[init, unmount]` itzultzen du. Hautatu ondoren, lehenik menua itxi, eta gero `onPick(index)` deitu; estekaren jatorrizko bideratzea mantentzen da. Kanpoko estekako menuak zuzenean erabil daitezke [LinkMenu](https://webc.site/zh/ui/LinkMenu) erabiliz.

Ikono-panelak [DropGrid](https://webc.site/zh/ui/DropGrid) erabiltzen du; botoiak automatikoki bildu nahi badira, [DropBar](https://webc.site/zh/ui/DropBar); eta uneko elementua identifikatu behar bada, [DropChoice](https://webc.site/zh/ui/DropChoice) erabili.
