# Podtytuł sekcji z niebieskim pierścieniem

Lekki nagłówek sekcji z oznaczeniem w postaci pustego niebieskiego pierścienia `#0071e3`, obsługujący mocowanie dodatkowych gniazd na elementy sterujące po prawej stronie.

## Przykład użycia

```js
const [setTitle, unmount] = O(section_el, 'Dokumentacja komponentu')
```

## Parametry i wartość zwracana

- `dom`: węzeł hosta do zamocowania
- `title`: tekst tytułu
- `rightRender(extra)`: opcjonalna funkcja renderująca prawostronne gniazdo, mogąca zwracać funkcję czyszczącą
- Zwraca `[setTitle, unmount]`: funkcję aktualizującą tytuł oraz funkcję czyszczącą przy odmontowaniu
