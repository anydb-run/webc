# Selektor rozwijany z efektem płynnego szkła

W pełni konfigurowalny komponent pływającego selektora rozwijanego z efektem matowego szkła, oparty na czystych funkcjach, obsługujący dynamiczną aktualizację etykiet opcji w czasie wykonania, przełączanie za pomocą klawiszy strzałek oraz zamykanie po kliknięciu na zewnątrz.

## Przykład użycia

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parametry i wartości zwracane

- `dom`: węzeł hosta, do którego montowany jest komponent
- `opt_li`: lista krotek z opcjami `[[value, label, meta?], ...]`, gdzie `meta` to osłabiony tekst pomocniczy po prawej stronie, np. liczba rozdziałów, wyświetlany cyframi o stałej szerokości
- `val`: domyślnie wybrana wartość
- węzły opcji zawierają `data-val` (wartość), `.OptTxt` (tekst) oraz opcjonalny `.OptMeta` (tekst pomocniczy), co ułatwia ponowną hydację na bazie DOM po klonowaniu
- `onChange(val)`: funkcja zwrotna wywoływana po zmianie wybranej opcji
- Zwraca `{ setVal, getVal, setOpts, unmount }`: ustawianie wartości, pobieranie wartości, dynamiczne odświeżanie opcji oraz funkcja czyszczenia przy odmontowaniu
