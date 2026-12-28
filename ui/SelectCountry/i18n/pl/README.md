# Wyszukiwalne pole wyboru kraju lub regionu

Rozwiń listę, aby wybrać bezpośrednio, lub wpisz nazwę w bieżącym języku, nazwę angielską, dwuznakowy kod regionu albo numer kierunkowy, aby zawęzić wyniki. Potwierdzaj klawiszami strzałek i Enter, a anuluj Esc. Pole wprowadzania wyświetla lokalizowaną nazwę, a funkcja zwrotna zwraca stabilny dwuznakowy kod regionu.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` domyślnie wyznacza początkowy region na podstawie języka interfejsu. Po zmianie języka zachowywane są wybrane opcje oraz hasło wyszukiwania w trakcie edycji.
- `input` to natywne pole wprowadzania. `getVal()` zwraca potwierdzony kod regionu. `isEditing()` wskazuje, że trwa wyszukiwanie.
- `setVal(code, notify = false)` aktualizuje wybór, domyślnie bez wywoływania funkcji zwrotnej. `unmount()` oczyszcza węzeł, nasłuchiwacze i subskrypcję języka.
- Selektor ponownie wykorzystuje obsługę klawiatury i wirtualny pasek przewijania z [SelectSearch](https://webc.site/zh/ui/SelectSearch). Współdzieli dane [country](https://webc.site/zh/ui/country) z [InputPhone](https://webc.site/zh/ui/InputPhone). Każdy region jest wyświetlany tylko raz; regiony o wspólnym numerze kierunkowym można wybierać niezależnie.
