# Dwukierunkowe powiązanie lokalnego magazynu ze stanem strony

W przeglądarce powiąż nazwę klucza z ciągiem znaków. Wykorzystaj [store](https://webc.site/zh/ui/store) do odczytu i zapisu localStorage, [rx](https://webc.site/zh/ui/rx) do synchronizacji instancji na tej samej stronie oraz [dom](https://webc.site/zh/ui/dom) do współdzielenia nasłuchu na storage między kartami.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` przyjmuje niepusty klucz oraz funkcję aktualizującą. Podczas pierwszego powiązania natychmiast wywołuje `apply(value)`. Jeśli nie ma zapisu lub magazyn jest niedostępny, przekazuje pusty ciąg znaków.
- `save(value)` zapisuje ciąg znaków i powiadamia inne powiązania o tej samej nazwie, ale nie zwraca dane do źródła. Powtórzenie wartości nie generuje powiadomienia. Po modyfikacji lub usunięciu zapisu w innej karcie klucz jest ponownie odczytywany.
- Do różnych pól należy używać różnych nazw kluczy. Nawet gdy magazyn jest niedostępny, nadal można synchronizować zamontowane instancje na bieżącej stronie.
- `unbind()` rozłącza powiązanie i dezaktywuje zwróconą funkcję zapisu. Można ją wywoływać wielokrotnie.
