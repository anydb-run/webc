# Edycja w miejscu pojedynczego wiersza tekstu

Odpowiednie dla krótkich tekstów, takich jak nazwy użytkowników czy pseudonimy. Kliknij ikonę ołówka lub wykonaj podwójne kliknięcie na bieżącą wartość, a pole edycji zastąpi wiersz i zaznaczy oryginalny tekst. Naciśnij Enter lub kliknij znacznik wyboru, aby zapisać; naciśnij Esc lub kliknij krzyżyk, aby anulować. Po utracie fokusowania szkic pozostaje zachowany.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Nazwa użytkownika', 'Ta nazwa użytkownika jest już zajęta')
```

- `rename(value)` otrzymuje tekst po usunięciu białych znaków z początku i końca. Pomyślny zapis zwraca `1`, odrzucenie zwraca `0`, a błąd sieciowy jest bezpośrednio rzucany. Obsługuje asynchroniczny zwrót.
- Pusta zawartość nie może zostać przesłana. Gdy treść się nie zmieni, pole jest zwijane. W przypadku niepowodzenia zapisu wprowadzona treść zostaje zachowana — po jej zmodyfikowaniu można spróbować ponownie. Opcjonalna funkcja `onSaved(value)` jest wywoływana wyłącznie po faktycznie udanej zmianie.
- Ostatni parametr to natywny atrybut `autocomplete` pola wprowadzania; domyślnie ma wartość `off`.
- `init(title, invalid?)` aktualizuje etykietę i komunikat odrzucenia. Można ją ponownie wywołać przy zmianie języka — bieżące wprowadzenia pozostają bez zmian.
- Zewnętrzny przycisk może wywołać `start()`, aby rozpocząć edycję. Przed opuszczeniem strony należy wywołać `unmount()`.

Przy jednoczesnym przesyłaniu wielu pól wprowadzania można użyć `editForm` z [EditRow](https://webc.site/zh/ui/EditRow), aby zamontować formularz na osobnej stronie.
