# Faldiskur aðgerða

Opnaðu aðgerðir með þríhyrningsahnappi. Hamurinn birtist efst í vafra og má setja hann inn í spjaldgúgga eða skrunlista. Hamurinn fellur sjálfkrafa þegar smellt er utan við eða á skrunlista.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Fleiri aðgerðir', ['Endurnaufa', 'Búa til afrit'])
```

- `DropMenu` hentar við textaágerðir. Fyrir einn lið eru myndmerki og texti miðjaðir saman. Fyrir mörg lið ákvarðar lengsta lína breiddina, texti er vinnumiðjaður.
- Hver liður í hamri er `[afköll, flokksheiti myndmerkis?]`. Þegar flokksheiti er sent inn, má nota `.flokksheiti > .Ico` til að stilla myndmerkið.
- Þriðji þátturinn er stíllflokksheiti virkjanhnappans. `DropMenu` notar `BtnIco` sjálfgefið.
- Í `$i18n`-afköllum, skoða `init(nafn hamurs, listi yfir texta liðla)` til að skipta um tungumál. Hnappurinn og hamurinn deila sama aðgengisnafni og engin skilaboðsbólta birtist við áferð.
- Ýttu á upp- og niðurpílana til að opna hamur eða færa fokus, ýttu á Enter til að framkvæma, ýttu á Esc til að loka og skila í virkjan hnappinn.
- Skoða `unmount()` til að fjarlægja eininguna og hlustendurna.

## Aðalatriði við innvirkan

Settu fyrst smella-afköll fyrir hvern lið, notaðu svo `init(trigger, label_li)` til að setja nafn hnapps og hamurlitla í sömu röð. Þegar aðeins er skipt um tungumál, endurstilla merkin. Skoða `unmount()` við fjarlög.

## Þættir og útflutningur

- Sjálfgefinn útflutningur `DropMenu(dom, item_li, cls = 'BtnIco')`, skilar `[init, unmount]`. Hver liður er `[pick, iconClass?]`, `cls` er stíllflokksheiti virkjanhnappans.
- Heitið útflutningur `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` skilar `[init, buttons, unmount]`. `panel_cls` bætir við flokksheiti skilja, `fit(menu, width, height)` stillir útlag fluttfallsins, `nextRow(buttons, index, delta)` fer með hreyfingu pílalykla í mörgum raðum yfirborðs.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` tekur við nú þegar búnum valmyndarliðhnút og skilar `[init, unmount]`. Eftir val er valmyndinni fyrst fellað saman og síðan er `onPick(index)` kallað, en upprunalega stökkva tengilsins er haldið. Tengilavaldmyndir geta beint notað [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Myndmerkiskillur notar [DropGrid](https://webc.site/zh/ui/DropGrid), sjálfvirk löggun hnappa notar [DropBar](https://webc.site/zh/ui/DropBar), og þegar þarf að greina núverandi lið, nota [DropChoice](https://webc.site/zh/ui/DropChoice).
