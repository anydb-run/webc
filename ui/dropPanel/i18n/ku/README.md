# Li nêzîkê bişkoka tetîkker panela herikbar vekin û dema girtina wê rê bikin

Ji bo ji nû ve bikaranîna Select, SelectSearch, DropMenu û InputDate hatiye amadekirin. Bi şêwaza LgPanel a Lg re, çarçove, goşeyên dorveger, paşxane û siya yekgirtî dibin. Panela herikbar qata herî jorîn a gerokê bi kar tîne, da ku ji aliyê konteynera skrolkirinê ve neyê birîn. Lijneya ku gazî dike berpirsiyariya naverokê, rolê, bûyera tetîkker û fokusa piştî vekirinê digire ser xwe.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` bişkoka tetîkker `trigger` û panela herikbar `menu` dihewîne. Parametreya çarem dikare hêmana cihgirtinê diyar bike; bi awayê standard bişkoka tê bikaranîn.
- Parametreya pêncem `fit(menu, width, height)` dikare mezinahiya torê li gorî firehiya rêza derve û bilindahiya berdest biguherîne, bi vê yekê pêşî li jor tê nîşandan.
- `isOpen()` rewşê dipirse. `aria-expanded` ya hêmana tetîkker rewşa vekirî nîşan dide; ji bo şêwaza panela herikbar dikare `:popover-open` were hilbijartin. `position()` piştî guherîna naverokê cihê wê ji nû ve diyar dike.
- `close()` panela herikbar digire; `dismiss()` di heman demê de fokusê vedigîne bişkoka. Pêlkirina bişkoka Esc bi `dismiss()` re wekhev e. Dema li derveyî tê pêlkirin, fokus derdikeve, rêza derve tê skrolkirin an mezinahiya pencereyê tê guhertin, panela herikbar tê girtin.
- `unmount()` panela herikbar digire û guhdarîyan paqij dike; têkiliyê ji aliyê lijneya gazîker ve tê rakirin.
