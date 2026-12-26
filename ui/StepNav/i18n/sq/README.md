# Lëvizje përpara dhe prapa brenda të njëjtit kontejner

Sa herë hapet faqja tjetër, hiqen fillimisht nyjet dhe dëgjuesit e faqes së mëparshme. Kur kthehemi, thirret funksioni i përcaktuar për të rindërtuar faqen; nuk ruhen në keshë përmbajtje formularësh si fjalëkalimet ose kodet e verifikimit.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detaje' : 'Lista', 'Kthehu te lista')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Shiko detajet')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` ngarkon një faqe të re dhe kthen `[header, un_li]`. Funksioni i pastrimit të kësaj faqeje shtohet në `un_li`.
- Kur nevojitet një titull, thirret një herë `header()`. Përdorni `init(title, backLabel)` për të përditësuar tekstin ose vendosni shiritin e etiketave në `head`. Thirrni `setBack(fn)` për të ndryshuar veprimin e kthimit; kaloni `undefined` për të fshehur butonin e kthimit.
- `nav.back()` ka të njëjtin efekt me klikimin e butonit të kthimit. Kur largohemi nga kontejneri, thirret `nav.unmount()`.
