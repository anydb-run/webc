# Lekki komponent podpowiedzi w postaci unoszącej się bańki w stylu „szklanym”

Montuje unoszące się bańki z podpowiedziami w czterech kierunkach (góra, dół, lewo, prawo) wokół elementu wyzwalającego; pojawiają się płynnie po najechaniu, skupieniu lub aktywacji programowej.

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
- `pos`: kierunek wyświetlania; obsługiwane wartości: `'top'`, `'bottom'`, `'left'`, `'right'`, domyślnie `'top'`
- `cls`: dodatkowa klasa CSS dołączana do węzła głównego
- Zwraca `[setOpen, unmount]`: `setOpen(open, extra_cls)` służy do programowego włączania/wyłączania oraz dodawania klas stanu (np. `'Done'`), a `unmount()` do odinstalowania i czyszczenia zasobów
