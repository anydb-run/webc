# Nawigacja po kartach z dostosowywalnym wyglądem

[Tab](https://webc.site/zh/ui/Tab) i [TabLine](https://webc.site/zh/ui/TabLine) współdzielą ten sam stan zaznaczenia i obsługę klawiatury. Jeśli potrzebujesz tylko nawigacji po kartach, możesz używać ich bezpośrednio.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Dzień'], ['week', 'Tydzień']],
  'day',
  (value, keyboard) => show(value)
)
```

- Kolejność każdego elementu to: wartość, etykieta oraz opcjonalna funkcja `render(button, label)`. Funkcja zwrotna renderowania może zwracać funkcję czyszczącą.
- Strzałki w lewo i w prawo przełączają elementy w pętli, a klawisze `Home` i `End` zaznaczają odpowiednio pierwszy i ostatni element. Przyciski kart używają klasy `.TabBtn`, a po zaznaczeniu dodawana jest klasa `.A`.
- Przy `setVal(value, false)` przełączenie nie wywołuje czwartego parametru `onChange(value, keyboard)`. Piąty parametr `onSelect(value, index, previous)` służy do synchronizacji zewnętrznego widoku i jest również wykonywany podczas inicjalizacji oraz cichego przełączania. Indeks poprzedniego elementu przy pierwszym wywołaniu wynosi -1.
- Etykiety można aktualizować w miejscu za pomocą `setLabels(labels)`, a podczas odinstalowywania należy wywołać `unmount()`.

## Parametry i eksporty

- `TabBase(dom, item_li, active_val, onChange, onSelect)` zwraca `{ nav, setVal, setLabels, unmount }`. Każdy element `item_li` ma postać `[value, label = '', render?]`, a funkcja `render(button, label)` może zwracać funkcję czyszczącą. Jeśli `active_val` nie istnieje, zaznaczany jest pierwszy element.
- `onChange(value, keyboard)` jest wywoływane podczas przełączania przez użytkownika, a `keyboard` wskazuje, że przełączenie nastąpiło za pomocą klawiatury. `onSelect(value, index, previous)` jest wywoływane po inicjalizacji, przełączaniu przez użytkownika oraz cichym przełączeniu; indeks poprzedniego elementu podczas inicjalizacji wynosi -1.
- `setVal(value, notify = true, keyboard = false)` aktualizuje zaznaczoną wartość; jeśli `notify` ma wartość `false`, funkcja `onChange` nie jest wywoływana. `setLabels(label_li)` aktualizuje tekst etykiet na podstawie indeksu, a elementy, które nie zostały podane, pozostają bez zmian.
