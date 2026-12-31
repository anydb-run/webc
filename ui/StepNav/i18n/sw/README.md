# Kusonga mbele na kurudi ndani ya chombo kilekile

Kila unapofungua ukurasa unaofuata, kwanza ondoa vifungu na masikilizaji ya ukurasa uliopita. Unaporudi, ita utendaji ulioainishwa ili kuunda upya ukurasa; usihifadhi kwenye kumbukumbu maudhui ya fomu kama vile maneno ya siri na misimbo ya uthibitisho.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Maelezo' : 'Orodha', 'Rudi kwenye orodha')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Tazama maelezo')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` huunganisha ukurasa mpya na kurudisha `[header, un_li]`. Ongeza utendaji wa kufuta ukurasa huu kwenye `un_li`.
- Unapohitaji kichwa, ita `header()` mara moja. Tumia `init(title, backLabel)` kubadilisha maandishi, au uweke kipande cha lebo kwenye `head`. Ita `setBack(fn)` kubadilisha shughuli ya kurudi; ukipitisha `undefined`, kitufe cha kurudi kitafichwa.
- `nav.back()` hufanya kazi sawa na kubonyeza kitufe cha kurudi. Unapotoka kwenye chombo, ita `nav.unmount()`.
