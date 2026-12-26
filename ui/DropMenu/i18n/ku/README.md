# Menûya daketîn a çalakiyan

Bi bişkoka sêgoşe çalakiyan vekin. Menû li qata jorîn a gerokê tê nîşandan û dikare di dîndasê an lîsteya skrolbar de bê danîn. Dema li derveyî menûyê tê klikandin an lîsteya skrolbar tê skrolkirin, menû bixweber tê girtin.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Çalakiyên zêdetir', ['Ji nû ve binavkirin', 'Kopiyekê çêbike'])
```

- `DropMenu` ji bo çalakiyên nivîsê guncaw e. Di hilbijartineke yekane de, îkon û nivîs bi hev re li navendê tên danîn. Di menûya pir-hilbijartinî de, firehî li gorî rêza herî dirêj tê diyarkirin û nivîs li çepê tê hevrêzkirin.
- Her hilbijartina menûyê bi şêwaza `[callback, navê klasa îkonê?]` tê diyarkirin. Dema navê klasê tê derbas kirin, hûn dikarin bi `.navêKlasê > .Ico` îkonê saz bikin.
- Parametreya sêyem navê klasa şêwazê ya bişkoka çalankerinê ye. `DropMenu` bi xweber `BtnIco` bi kar tîne.
- Di callback-a `$i18n` de `init(navêMenûyê, lîsteya naverokên hildaran)` bang bikin da ku ziman biguherînin. Bişkoka û menû heman navê erişîbariyê parve dikin û dema mişk li ser e, pîlboba agahiyê nayê nîşandan.
- Bi bişkoyên aliyê jor û jêr menûyê vekin an fokûsê veguhezînin; bi Enter çalakiyê pêk bînin; bi Esc menûyê bigirin û vegerin bişkoka çalankerinê.
- Ji bo rakirina pêkhateyê û guhdarvanan `unmount()` bang bikin.

## Xalên girêdanê

Pêşî callback-a klikandinê ji bo her hilbijartinê peyda bikin, paşê bi `init(trigger, label_li)` navên bişkoka û hilbijartinên menûyê bi heman rêzê saz bikin. Dema tenê ziman tê guhertin, tenê label ji nû ve saz bikin. Di dema rakirinê de `unmount()` bang bikin.

## Parametre û derxistin

- Derxistina standard `DropMenu(dom, item_li, cls = 'BtnIco')` e û `[init, unmount]` vedigerîne. Her hilbijartin bi şêwaza `[pick, iconClass?]` tê diyarkirin; `cls` navê klasa şêwazê ya bişkoka çalankerinê ye.
- Derxistina bi nav `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` e û `[init, buttons, unmount]` vedigerîne. `panel_cls` klaseke panelê lê zêde dike; `fit(menu, width, height)` rêzkirina qata pêlîstokê sererast dike; `nextRow(buttons, index, delta)` veguhastina bi bişkoyên aliyî di tora pir-rêzî de rêve dibe.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` girêka menûyê ya berê afirandî werdigire û `[init, unmount]` vedigerîne. Piştî hilbijartinê, pêşî menû tê veşartin, paşê `onPick(index)` tê gazîkirin û derbasbûna xwezayî ya girêdanê tê parastin. Ji bo menûyên girêdanên derve, dikare rasterast [LinkMenu](https://webc.site/zh/ui/LinkMenu) were bikaranîn.

Panela îkonan [DropGrid](https://webc.site/zh/ui/DropGrid) bi kar tîne; ji bo berhevkirina xweber a bişkokuyan [DropBar](https://webc.site/zh/ui/DropBar) bi kar bînin; dema pêdivî bi nîşankirina hilbijartina heyî hebe, [DropChoice](https://webc.site/zh/ui/DropChoice) bi kar bînin.
