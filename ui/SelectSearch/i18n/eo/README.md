# Unuelekta falanta listo subtenanta serĉon laŭ nomo, mallongkodo kaj aliaso

Enigu ŝlosilvorton por filtri la opciojn; konfirmu per direktiloj kaj Enigo, aŭ elektu per muso aŭ tuŝekrano. Esc nuligas la redaktadon kaj restarigas la originan opcion. Kiam oni forlasas la enigaĵon, kompleta kongruo estas aŭtomate konfirmata. La ŝvelaĵo uzas [dropPanel](https://webc.site/zh/ui/dropPanel) por poziciigo; longaj listoj reuzas la virtualan skrollistron de [Scroll](https://webc.site/zh/ui/Scroll), kaj la alteco ĝustigas laŭ la enhavo post filtrado.

```js
const city = SelectSearch(form)
city.init('Urbo', [['tokyo', 'Tokio'], ['paris', 'Parizo']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Aeroportoj', [
  ['pudong', 'Ŝanhaja Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokia Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` estas alkroĉita ene de `dom`. Kiam la uzanto konfirmas novan opcion, `onChange(value)` estas alvokata. La ŝvelaĵo defaŭlte havas la saman larĝon kiel la enigaĵo; oni ankaŭ povas transdoni kombinitan formularan linion kiel alĝustigan elementon.
- `init(label, item_li, value?)` ĝisdatigas surloke la etikedon kaj la opciojn. Ĉiu elemento estas `[unika valoro, nomo, mallongkodo?, listo de aliasoj?]`; ĉiuj kampoj estas ĉenoj, kaj la listo de aliasoj estas ĉenaro. La nomo subtenas partan kongruon, dum la mallongkodo kaj aliasoj subtenas prefiksan kongruon. Kiam mallongkodo estas difinita, ĝi estas montrata post elekto, kaj la nomo aperas super ĝi.
- Se `value` estas preterlasita, la nuna elekto estas konservata; kiam la enigaĵo estas malaktiva, la unua elemento estas elektata. Malplena listo malaktivas la enigaĵon. Ĝisdatigante la liston, la enigitaj ŝlosilvortoj estas konservataj.
- `input` estas natura enigaĵo. `getVal()` revenas la konfirmitan valoron; kiam la listo estas malplena, ĝi revenas malplenan ĉenon. `isEditing()` indikas, ĉu nun ekzistas nekonfirmita enigaĵo.
- `setVal(value, notify = false)` difinas la opcion; defaŭlte ĝi ne aktivigas la revenokalon. Neekzistantaj valoroj estas ignorataj.
- `unmount()` fermas la ŝvelaĵon kaj forigas la nodojn, aŭskultantojn kaj lingvajn abonadojn.
