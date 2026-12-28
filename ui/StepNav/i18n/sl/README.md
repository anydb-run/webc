# Naprej in nazaj znotraj istega vsebnika

Ob vsakem odprtju naslednje strani najprej počistimo vozlišča in poslušalce prejšnje strani. Ob vrnitvi pokličemo določeno funkcijo, da stran znova ustvarimo, pri čemer ne shranjujemo vsebin obrazcev, kot so gesla in potrditvene kode.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Podrobnosti' : 'Seznam', 'Nazaj na seznam')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Poglej podrobnosti')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` prikaže novo stran in vrne `[header, un_li]`. Funkcijo za čiščenje trenutne strani dodamo v `un_li`.
- Če potrebujemo naslov, enkrat pokličemo `header()`. Besedilo posodobimo s `init(title, backLabel)` ali pa vrstico z zavihki vstavimo v `head`. Z `setBack(fn)` spremenimo dejanje vrnitve; če kot argument podamo `undefined`, gumb za vrnitev skrijemo.
- `nav.back()` deluje enako kot klik na gumb za vrnitev. Ob zapustitvi vsebnika pokličemo `nav.unmount()`.
