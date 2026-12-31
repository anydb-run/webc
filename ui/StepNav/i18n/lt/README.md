# Eiti pirmyn ir grįžti tame pačiame konteineryje

Kaskart atidarant kitą puslapį pirmiausia pašalinami ankstesnio puslapio mazgai ir klausytuvai. Grįžtant iškviečiama nurodyta funkcija, kad puslapis būtų atkurtas; slaptažodžiai, patvirtinimo kodai ir kiti formos turinio elementai nekešuojami.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detalės' : 'Sąrašas', 'Grįžti į sąrašą')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Peržiūrėti detales')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` prijungia naują puslapį ir grąžina `[header, un_li]`. Šio puslapio valymo funkcija įtraukiama į `un_li`.
- Jei reikia pavadinimo, vieną kartą iškvieskite `header()`. Tekstą atnaujinkite naudodami `init(title, backLabel)` arba įterpkite skirtukų juostą į `head`. Norėdami pakeisti grįžimo veiksmą, iškvieskite `setBack(fn)`; perduodant `undefined`, grįžimo mygtukas paslepiamas.
- `nav.back()` veikia taip pat, kaip paspaudus grįžimo mygtuką. Išeinant iš konteinerio iškvieskite `nav.unmount()`.
