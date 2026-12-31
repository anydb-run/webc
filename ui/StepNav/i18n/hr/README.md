# Naprijed i nazad unutar istog kontejnera

Pri svakom otvaranju sljedeće stranice najprije se brišu čvorovi i slušači događaja s prethodne stranice. Pri povratku se poziva zadana funkcija za ponovno izgradnju stranice, a sadržaji obrazaca poput lozinke i provjernih kodova ne pohranjuju se u predmemoriju.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detalji' : 'Popis', 'Vrati se na popis')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Pogledaj detalje')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` montira novu stranicu i vraća `[header, un_li]`. Funkciju za čišćenje trenutne stranice dodaje u `un_li`.
- Ako je potreban naslov, jednom se pozove `header()`. Tekst se ažurira pozivom `init(title, backLabel)` ili se traka s karticama stavlja u `head`. Pozivom `setBack(fn)` mijenja se radnja pri povratku; ako se prenese `undefined`, gumb za povratak skriva se.
- `nav.back()` djeluje jednako kao klik na gumb za povratak. Pri napuštanju kontejnera pozove se `nav.unmount()`.
