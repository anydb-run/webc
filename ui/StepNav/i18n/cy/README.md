# Symud ymlaen a nôd o fewn yr un cynhwysydd

Bob tro agorir y dudalen nesaf, glanhewch nodau a gwrthyddion y dudalen flaenorol yn gyntaf. Wrth ddychwelyd, galwch y ffwythiant penodedig i ail-lunio'r dudalen, heb gogi cynnwys ffurflenni fel cyfrineiriau a chodau dilysu.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Manylion' : 'Rhestr', 'Dychwelyd i'r Rhestr')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Gweld manylion')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` yn gosod tudalen newydd, gan ddychwelyd `[header, un_li]`. Ychwanegwch y ffwythiant glanhau ar gyfer y dudalen hon at `un_li`.
- Pan fo angen teitl, galwch `header()` unwaith. Defnyddiwch `init(title, backLabel)` i ddiweddaru'r labeli, neu rhowch y bar labeli yn `head`. Galwch `setBack(fn)` i newid y gweithred dychwelyd, a phasio `undefined` i guddio'r botwm dychwelyd.
- `nav.back()` yn gweithredu fel clic ar y botwm dychwelyd. Wrth adael y cynhwysydd, galwch `nav.unmount()`.
