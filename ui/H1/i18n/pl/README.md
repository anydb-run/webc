# Wyśrodkowany nagłówek z gradientem i tłoczeniem

Kombinacja wyśrodkowanego dużego nagłówka i podtytułu na górze strony, która za pomocą `background-clip: text` i wewnętrznego cienia Crisp uzyskuje wyraźną fakturę w stylu graweru.

## Kluczowe punkty integracji

Po zamontowaniu wywołaj `init(title, brief?)`, aby synchronicznie ustawić tytuł i podtytuł. Pominięcie drugiego parametru wyczyści podtytuł. Podczas zmiany języka zachowaj oryginalny węzeł, a przy niszczeniu strony wywołaj `unmount()`.

## Przykład użycia

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimalistyczna biblioteka komponentów wieloplatformowych')
```

## Parametry i zwracana wartość

- `dom`: węzeł hosta do zamontowania
- `title`: tekst tytułu głównego
- `brief`: tekst podtytułu
- Zwraca `[init, unmount]` do aktualizacji zawartości i odmontowania komponentu
