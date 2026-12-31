# Lista rozwijana z pojedynczym wyborem obsługująca wyszukiwanie po nazwie, skrócie i aliasie

Wprowadź słowo kluczowe, aby przefiltrować opcje; użyj klawiszy strzałek i Enter do potwierdzenia lub kliknij myszą albo palcem na ekranie dotykowym. Naciśnięcie Esc anuluje edycję i przywróci poprzednią opcję. Po opuszczeniu pola wprowadzania w pełni pasująca treść zostanie automatycznie potwierdzona. Warstwa wyskakująca jest pozycjonowana za pomocą [dropPanel](https://webc.site/zh/ui/dropPanel), a w przypadku długich list wykorzystuje wirtualny pasek przewijania z [Scroll](https://webc.site/zh/ui/Scroll); po przefiltrowaniu jej wysokość dostosowuje się do zawartości.

```js
const city = SelectSearch(form)
city.init('Miasto', [['tokyo', 'Tokio'], ['paris', 'Paryż']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Lotnisko', [
  ['pudong', 'Szanghaj Pudong', 'PVG', ['Szanghaj', 'Pudong']],
  ['haneda', 'Tokio Haneda', 'HND', ['Tokio', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` jest montowany wewnątrz `dom`. Gdy użytkownik potwierdzi nową opcję, wywoływana jest funkcja `onChange(value)`. Warstwa wyskakująca domyślnie ma taką samą szerokość jak pole wprowadzania; można również przekazać wiersz formularza złożonego jako element wyrównujący.
- `init(label, item_li, value?)` aktualizuje etykietę i opcje w miejscu. Każdy element ma postać `[unikalna_wartość, nazwa, skrót?, lista_aliasów?]`; wszystkie pola są ciągami znaków, a lista aliasów – tablicą ciągów znaków. Nazwy obsługują dopasowanie częściowe, a skróty i aliasy – dopasowanie po prefiksie. Po ustawieniu skrótu po zaznaczeniu wyświetlany jest skrót, a nazwa pojawia się nad nim.
- Pominięcie `value` zachowuje bieżący wybór; gdy wartość jest nieaktualna, wybierana jest pierwsza opcja. Pusta lista dezaktywuje pole wprowadzania. Podczas aktualizacji listy zachowywane jest aktualnie wpisywane słowo kluczowe.
- `input` to natywne pole wprowadzania. `getVal()` zwraca potwierdzoną wartość, a w przypadku pustej listy – pusty ciąg znaków. `isEditing()` informuje, czy istnieje niepotwierdzony wpis.
- `setVal(value, notify = false)` ustawia opcję; domyślnie nie wywołuje funkcji zwrotnej. Nieistniejące wartości są ignorowane.
- `unmount()` zamyka warstwę wyskakującą i usuwa węzły, nasłuchy oraz subskrypcje językowe.
