# Przejrzysty, unoszący się przyklejony pasek nawigacyjny

Przejrzysty pasek nawigacyjny bez obramowania z dwoma slotami po bokach; podczas przewijania kontenera w dół automatycznie się zwija, a przy przewijaniu w górę wysuwa się.

## Przykład użycia

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametry i wartości zwracane

- `dom`：węzeł-host, do którego następuje montowanie
- `scroll_view`：opcjonalny kontener nasłuchiwania przewijania; po przekazaniu włącza zwijanie przy przewijaniu w dół i pokazywanie przy przewijaniu w górę
- Zwraca `[left, right, unmount]`：kontenery lewego i prawego slotu oraz funkcję odmontowania i czyszczenia
