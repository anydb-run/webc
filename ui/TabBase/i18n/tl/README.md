# Navigasyon ng mga tab na maaaring i-customize ang hitsura

Ang [Tab](https://webc.site/zh/ui/Tab) at [TabLine](https://webc.site/zh/ui/TabLine) ay parehong gumagamit ng set na ito ng selected state at keyboard operation. Kung kailangan lang ng navigasyon ng tab, maaari itong direktang gamitin.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Araw'], ['week', 'Linggo']],
  'day',
  (value, keyboard) => show(value)
)
```

- Ang bawat item, sunud-sunod, ay value, label, at opsyonal na `render(button, label)`. Ang render callback ay maaaring magbalik ng cleanup function.
- Ang kaliwa't kanang arrow key ay nagpapalit nang paikot, habang pinipili ng `Home` at `End` ang unang at huling item. Ang mga button ng label ay gumagamit ng `.TabBtn`, at kapag selected, dinadagdagan ng `.A`.
- Kapag ginamit ang `setVal(value, false)` sa pagpalit, hindi ito magti-trigger sa ikaapat na parameter na `onChange(value, keyboard)`. Ang ikalimang parameter na `onSelect(value, index, previous)` ay ginagamit para i-sync ang external view; tumatakbo rin ito sa initialization at sa silent switch. Ang index ng nakaraang item sa unang tawag ay -1.
- Gamitin ang `setLabels(labels)` para i-update ang mga label nang in-place; kapag ina-unmount, tawagin ang `unmount()`.

## Mga parameter at mga export

- Ang `TabBase(dom, item_li, active_val, onChange, onSelect)` ay nagbabalik ng `{ nav, setVal, setLabels, unmount }`. Ang bawat item sa `item_li` ay `[value, label = '', render?]`, at ang `render(button, label)` ay maaaring magbalik ng cleanup function. Kung wala ang `active_val`, pipiliin ang unang item.
- Ang `onChange(value, keyboard)` ay na-ti-trigger kapag nagpalit ang user, at ipinapahiwatig ng `keyboard` kung ang pagpalit ay gawa sa keyboard. Ang `onSelect(value, index, previous)` ay na-ti-trigger pagkatapos ng initialization, user switch, at silent switch; ang index ng nakaraang item sa initialization ay -1.
- Ang `setVal(value, notify = true, keyboard = false)` ay nag-a-update sa selected value; kapag `false` ang `notify`, hindi tinatawag ang `onChange`. Ang `setLabels(label_li)` ay nag-a-update sa text ng mga label ayon sa index, at ang mga item na hindi ibinigay ay mananatiling orihinal.
