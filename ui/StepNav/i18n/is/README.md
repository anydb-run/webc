# Fara áfram og aftur innan sama íláts

Í hvert sinn sem næsta síða er opnuð eru hnútar og hlustendur síðustu síðu fyrst hreinsaðir. Þegar farið er aftur er tilgreind fallið kallað til að endurgera síðuna, en formgögn á borð við lykilorð og staðfestingarkóða eru ekki geymd í skyndiminni.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Upplýsingar' : 'Listi', 'Aftur til lista')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Skoða upplýsingar')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` festir nýja síðu og skilar `[header, un_li]`. Hreinsifallið á þessari síðu er bætt við `un_li`.
- Þegar titill er nauðsynlegur er `header()` kallað einu sinni. Notaðu `init(title, backLabel)` til að uppfæra textann eða setja flipalínuna í `head`. Kallaðu `setBack(fn)` til að breyta afturferðaraðgerðinni; sendu `undefined` til að fela afturferðarhnappinn.
- `nav.back()` hefur sömu áhrif og smellur á afturferðarhnappinn. Þegar farið er úr ílátinu skal kalla `nav.unmount()`.
