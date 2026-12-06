# Wyśrodkowany nagłówek z metalicznym gradientem

Kombinacja wyśrodkowanego tytułu głównego i podtytułu na górze strony, z subtelnym metalicznym gradientem i lekką typografią podtytułu.

## Przykład użycia

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistyczna biblioteka komponentów wieloplatformowych')
```

## Parametry i zwracana wartość

- `dom`: węzeł hosta do zamontowania
- `title`: tekst tytułu głównego
- `brief`: tekst podtytułu
- Zwraca `[setTitle, setBrief, unmount]`: funkcja aktualizacji tytułu, aktualizacji podtytułu oraz czyszczenia przy odmontowaniu
