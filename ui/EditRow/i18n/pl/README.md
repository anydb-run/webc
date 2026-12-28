# Edytuj i zapisz w oryginalnej linii

Po lewej stronie wyświetlane są nazwy pól i ich bieżące wartości; w przypadku wartości pustych pokazywana jest tylko nazwa pola. Kliknij ikonę ołówka, aby rozwinąć formularz, naciśnij Enter, aby zapisać, lub Esc, aby anulować. Walidacja pól jest obsługiwana przez [Input](https://webc.site/zh/ui/Input). W przypadku odrzucenia zgłoszenia lub wystąpienia błędu żądania, nad przyciskami akcji wyświetlany jest komunikat, a wersja robocza jest zachowywana w celu umożliwienia ponowienia próby.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Miasto')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Obecne miasto', 'Wprowadź nazwę miasta')
```

- `EditRow(dom, value, editor, onSaved?, render?)` przyjmuje bieżący ciąg znaków oraz edytor. Domyślnie wyświetla dane jako tekst, ale można również użyć `render(dom, value)` do wyświetlenia awatara lub innych treści; funkcja zwraca opcjonalną funkcję czyszczącą.
- `editor(form, value)` zwraca `[pierwsze pole wprowadzania, submit, unmount]`. Podczas przesyłania wywoływany jest `submit()`; w przypadku sukcesu zwracany jest nowy ciąg znaków do wyświetlenia, w przypadku odrzucenia — `null`, a w przypadku błędu wyjątek jest rzucany bezpośrednio. Obsługiwane jest asynchroniczne przesyłanie; w razie niepowodzenia wprowadzone dane są zachowywane.
- `init(title, invalid?, action?)` aktualizuje nazwę pola, komunikat o błędzie oraz podpowiedź ikonki, zachowując jednocześnie edytowaną zawartość. Przycisk zewnętrzny może również wywołać `start(button)`, aby rozpocząć edycję.
- Po pomyślnym zakończeniu wywoływany jest `onSaved(value)`. Wywołanie `unmount()` czyści formularz oraz wyświetlaną zawartość; powiadomienie o zapisie zostanie mimo to przekazane do wywołującego, nawet jeśli dane zostały już wysłane.

## Samodzielne użycie wiersza wyświetlania i formularza

- `editLine(dom, onEdit, pos?)` zwraca wiersz wyświetlania. Wywołanie `init(title, value, action)` aktualizuje tekst. Po lewej stronie `leading` może służyć do zamocowania awatara, a `current` wyświetla bieżącą wartość. Ikona ołówka używa [Pop](https://webc.site/zh/ui/Pop) do wyświetlania podpowiedzi z akcjami, domyślnie po lewej stronie. Kliknięcie ołówka wywołuje `onEdit`, a opuszczenie strony wywołuje `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` montuje formularz w określonym kontenerze i zwraca `[init, unmount]`. Wywołanie `init(invalid)` ustawia komunikat o błędzie. Edytor może przyjąć trzeci parametr — przycisk zapisu — i ustawić dla niego `disabled`, dopóki zawartość nie będzie gotowa.
- Jeśli należy zmodyfikować tylko jeden krótki wiersz tekstu, można bezpośrednio użyć [InlineEdit](https://webc.site/zh/ui/InlineEdit).
