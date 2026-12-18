# Wyśrodkowany nagłówek z gradientem i tłoczeniem

Kombinacja wyśrodkowanego dużego nagłówka i podtytułu na górze strony, która za pomocą `background-clip: text` i wewnętrznego cienia Crisp uzyskuje wyraźną fakturę w stylu graweru.

## Przykład użycia

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistyczna biblioteka komponentów wieloplatformowych')
```

## Parametry i zwracana wartość

- `dom`: węzeł hosta do zamontowania
- `title`: tekst tytułu głównego
- `brief`: tekst podtytułu
- Zwraca `[setTitle, setBrief, unmount]`: funkcja aktualizacji tytułu, aktualizacji podtytułu oraz czyszczenia przy odmontowaniu
