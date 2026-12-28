# Selektor rozwijany z efektem płynnego szkła

W pełni konfigurowalny komponent pływającego selektora rozwijanego z efektem matowego szkła, oparty na czystych funkcjach, obsługujący dynamiczną aktualizację etykiet opcji w czasie wykonania, przełączanie za pomocą klawiszy strzałek oraz zamykanie po kliknięciu na zewnątrz.

## Kluczowe punkty integracji

Każdy element reprezentowany jest jako `[value, label, meta?]`. Po dokonaniu wyboru przez użytkownika wywoływane jest `onChange(value)`. Wywołanie przez program `setVal(value)` domyślnie aktualizuje w trybie cichym; gdy wymagane jest powiadomienie synchroniczne, przekazuje się `setVal(value, true)`. `init(opt_li, val?)` synchronicznie aktualizuje opcje oraz wybraną wartość. Jeśli wartość nie zostanie podana, zachowany zostaje nadal ważny wybór, w przeciwnym razie wybrany zostaje pierwszy element. Podczas odinstalowywania wywoływane jest `unmount()`.

## Przykład użycia

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametry i wartości zwracane

- `dom`: węzeł hosta, do którego montowany jest komponent
- `opt_li`: lista krotek z opcjami `[[value, label, meta?], ...]`, gdzie `meta` to osłabiony tekst pomocniczy po prawej stronie, np. liczba rozdziałów, wyświetlany cyframi o stałej szerokości
- `val`: domyślnie wybrana wartość
- węzły opcji zawierają `data-val` (wartość), `.OptTxt` (tekst) oraz opcjonalny `.OptMeta` (tekst pomocniczy), co ułatwia ponowną hydację na bazie DOM po klonowaniu
- `onChange(val)`: funkcja zwrotna wywoływana po zmianie wybranej opcji
- `Select(dom, onChange?)` zwraca `{ init, setVal, getVal, unmount }`. `getVal()` odczytuje bieżącą wartość, a `init` nie wywołuje `onChange`.
