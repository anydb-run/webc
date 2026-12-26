# Lekki komponent podpowiedzi w postaci unoszącej się bańki w stylu „szklanym”

Podpowiedź można umieścić nad, pod, po lewej lub po prawej stronie elementu wyzwalającego. Domyślnie pojawia się po najechaniu kursorem lub uzyskaniu fokusa klawiaturą, a po oddaleniu kursora znika. Aby utrzymać podpowiedź widoczną lub umożliwić interakcję z jej treścią, wywołaj `setOpen(true)`; po zakończeniu użyj `setOpen(false)`, aby znieść przypięcie.

## Kluczowe punkty integracji

Potrzebne są dwie funkcje renderujące – jedna tworzy obszar wyzwalający, druga treść podpowiedzi. Każda z nich może zwracać funkcję sprzątającą. W trybie ręcznego sterowania użyj `setOpen(true, cls)`, aby otworzyć podpowiedź i zastosować style stanu, `setOpen(false)`, aby ją zamknąć, oraz `unmount()`, aby zwolnić oba obszary.

## Przykład użycia

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametry i wartość zwracana

- `dom`: węzeł nadrzędny do montowania
- `triggerRender(trig)`: montuje zawartość strefy wyzwalającej i może zwrócić funkcję czyszczącą
- `popRender(tip)`: montuje zawartość bańki i może zwrócić funkcję czyszczącą
- `pos`: kierunek wyświetlania; obsługiwane wartości to `'top'`, `'bottom'`, `'left'` i `'right'`, domyślnie `'top'`. Przy użyciu `'start'` lub `'end'` podpowiedź automatycznie zmienia stronę w zależności od kierunku pisania na stronie.
- `cls`: dodatkowa klasa CSS dołączana do węzła głównego
- Zwraca `[setOpen, unmount]`: `setOpen(open, extra_cls)` służy do programowego włączania/wyłączania oraz dodawania klas stanu (np. `'Done'`), a `unmount()` do odinstalowania i czyszczenia zasobów
