# Komponent przycisku kopiowania ikony jednym kliknięciem (z podpowiedzią dymkową i automatycznym resetowaniem)

Kompaktowy element sterujący kopiowaniem ikony; po najechaniu lub kliknięciu wyświetla stan w postaci unoszącego się dymka i automatycznie resetuje się po dwóch sekundach.

## Użyj poniższego przykładu, aby zapoznać się z podstawową składnią.

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Opis parametrów

- `dom`: węzeł docelowy do zamontowania
- `textGet()`：Funkcja odczytująca tekst do skopiowania przy każdym kliknięciu, która musi zwracać ciąg znaków
- Wartość zwracana: funkcja czyszcząca `unmount()`, która niszczy zdarzenia, timer oraz subskrypcję językową
