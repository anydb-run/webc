# Navigera framåt och tillbaka i samma behållare

Varje gång nästa sida öppnas rensas först noderna och lyssnarna från föregående sida. Vid återgång anropas en angiven funktion för att återskapa sidan; formulärinnehåll som lösenord och verifieringskoder cachas inte.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detaljer' : 'Lista', 'Tillbaka till listan')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Visa detaljer')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` monterar en ny sida och returnerar `[header, un_li]`. Lägg till sidans rensningsfunktion i `un_li`.
- När en rubrik behövs, anropa `header()` en gång. Använd `init(title, backLabel)` för att uppdatera texten, eller placera flikfältet i `head`. Anropa `setBack(fn)` för att ändra återgångshandlingen; skicka `undefined` för att dölja återgångsknappen.
- `nav.back()` har samma effekt som att klicka på återgångsknappen. Anropa `nav.unmount()` när du lämnar behållaren.
