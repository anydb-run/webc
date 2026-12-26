# Dropdowna yekhilî ya ku lêgerîna bi nav, koda kurt û navên din piştgirî dide

Ji bo parzûnkirina hilbijartinan têgeha sereke binivîse; bi tuşên alî û Enter piştrast bike, an bi mişk an ekranê destan hilbijêre. Bi Esc edîtkirinê betal bike û hilbijartina berê vegerîne. Dema ji qada têketinê derdikevî, naveroka bi temamî lihevbûyî bixweber tê piştrastkirin. Qata asoyî bi [dropPanel](https://webc.site/zh/ui/dropPanel) tê cihkirin; ji bo lîsteyên dirêj, şemitoka vîrtuwal a [Scroll](https://webc.site/zh/ui/Scroll) ji nû ve tê bikaranîn û piştî parzûnê bilindahî li gorî naverokê tê guhertin.

```js
const city = SelectSearch(form)
city.init('Bajar', [['tokyo', 'Tokyo'], ['paris', 'Parîs']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Balafirgeh', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` di hundirê `dom` de tê girêdan. Dema bikarhêner hilbijartina nû piştrast dike, `onChange(value)` tê gazîkirin. Qata asoyî bi awayê bingehîn bi qada têketinê re bi firehî wekhev e; herwiha dikare rêzek formê ya kombînasyonekî wekî hêmanek hevrêzîyê were dayîn.
- `init(label, item_li, value?)` nîşan û hilbijartinan li cihê xwe nû dike. Her hilbijartin ji `[nirxa yekta, nav, koda kurt?, lîsteya navên din?]` pêk tê; hemû qad bi rêzikên nivîsê ne û lîsteya navên din rêzikekî nivîsê ye. Nav dikare bi beşekê were hevrêzkirin; koda kurt û navên din dikarin bi pêşgirê werin hevrêzkirin. Dema koda kurt tê diyarkirin, piştî hilbijartinê koda kurt tê nîşandan û nav li jorê wê tê pêşandan.
- Dema `value` nayê dayîn, hilbijartina heyî tê parastin; dema neçalak be, hilbijartina yekem tê hilbijartin. Lîsteya vala qada têketinê naçalak dike. Dema lîste tê nûkirin, têgeha sereke ya ku tê nivîsandin tê parastin.
- `input` qada têketinê ya bingehîn e. `getVal()` nirxa piştrastkirî vedigere; dema lîste vala be, rêzikeke vala vedigere. `isEditing()` nîşan dide ku niha têketineke nehatî piştrastkirin heye.
- `setVal(value, notify = false)` hilbijartinê datîne; bi awayê bingehîn callback naşewitîne. Nirxên ku tune ne tên paşguhkirin.
- `unmount()` qata asoyî digire û node, guhdarîkirin û abonetiya ziman paqij dike.
