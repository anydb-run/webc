# Pasek kart z krótkim podkreśleniem

Uruchom `webc add TabLine`. Nadaje się do przełączania między kilkoma widokami w tym samym obszarze, np. „Ostatnio czytane" i „Moje ulubione". Aktywna karta jest oznaczana ciemnym kolorem tekstu i krótkim podkreśleniem. Jeśli wymagany jest własny panel treści lub zapisywanie wyboru, można użyć [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Historia czytania', ['Ostatnio czytane', 'Moje ulubione'])
```

- `TabLine(dom, value_li, active_val, onChange)` montuje karty kolejno; wartości mogą być liczbami lub ciągami znaków. Strona samodzielnie renderuje początkową treść.
- `init(title, label_li)` jednorazowo ustawia nazwę dostępną paska kart oraz etykiety poszczególnych kart. Przy zmianie języka wywołaj ponownie – zachowana zostanie wybrana karta i fokus.
- Kliknięcie lub naciśnięcie strzałek w lewo/w prawo przełącza karty; klawisze `Home` i `End` przenoszą do pierwszej i ostatniej. Po zmianie wybranej wartości wywoływane jest `onChange(value, keyboard)`; zwracana wartość nie jest wymagana. Parametr `keyboard` wskazuje, że przełączenie nastąpiło za pomocą strzałek lub klawiszy `Home`/`End` – przydatne do przywrócenia fokusa po przebudowaniu formularza.
- `setVal('saved')` wymusza przełączenie; `setVal('saved', false)` synchronizuje jedynie stan wyboru. Przed opuszczeniem strony wywołaj `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) łączy ten komponent z [DropChoice](https://webc.site/zh/ui/DropChoice). Logowanie numerem telefonu z hasłem i logowanie kodem SMS dzielą jedną kartę; rozwijane menu wskazuje aktualną metodę.
