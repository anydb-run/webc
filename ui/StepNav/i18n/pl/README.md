# Przesuwanie się do przodu i w tył w ramach tego samego kontenera

Przy każdym otwarciu następnej strony najpierw usuwane są węzły i nasłuchiwacze strony poprzedniej. Podczas powrotu wywoływana jest określona funkcja w celu ponownego utworzenia strony; nie buforuje się zawartości formularzy, takich jak hasła czy kody weryfikacyjne.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Szczegóły' : 'Lista', 'Powrót do listy')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Zobacz szczegóły')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` montuje nową stronę i zwraca `[header, un_li]`. Funkcję czyszczącą bieżącą stronę należy dodać do `un_li`.
- Jeśli potrzebny jest tytuł, wywołaj `header()` raz. Użyj `init(title, backLabel)`, aby zaktualizować tekst, lub umieść pasek z kartami w `head`. Wywołanie `setBack(fn)` zmienia operację powrotu; przekazanie `undefined` ukrywa przycisk powrotu.
- `nav.back()` działa tak samo jak kliknięcie przycisku powrotu. Przed opuszczeniem kontenera wywołaj `nav.unmount()`.
