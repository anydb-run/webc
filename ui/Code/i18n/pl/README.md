# Kontener do wyświetlania kodu w jasnym stylu i kopiowanie jednym kliknięciem

Kodowe bloki i ramki z pojedynczym poleceniem o jasnym, subtelnie gradientowym, szklanym wyglądzie, z wbudowaną ikoną i przyciskiem `Copy` do kopiowania.

## Przykład użycia

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametry i wartości zwracane

- `dom`: węzeł nadrzędny, do którego zostanie zamontowany komponent
- `text`：Początkowy ciąg znaków kodu, który później jest aktualizowany w miejscu za pomocą `setText(text)`
- `lang`: opcjonalny identyfikator języka
- `inline`: czy włączyć zwarty tryb pojedynczego polecenia, domyślnie `false`
- Zwraca `[setText, unmount]`: funkcję aktualizującą zawartość oraz funkcję czyszczącą przy odmontowywaniu
