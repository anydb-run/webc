# Strzałkowe menu rozwijane z pojedynczym wyborem

Uruchom `webc add DropChoice`. Nadaje się do przełączania jednego trybu obok stałego tytułu. Obecnie zaznaczony element jest oznaczony niebieskim tekstem i strzałką SVG po lewej stronie; po ponownym otwarciu menu fokus wraca do bieżącego elementu.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Logowanie przez telefon', ['Logowanie hasłem', 'Logowanie SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` kolejno przyjmuje funkcje zwrotne dla opcji; domyślny styl przycisku wyzwalającego to `BtnIco`.
- `init(title, label_li, index?)` ustawia nazwę dla czytnika ekranu, tekst opcji oraz indeks zaznaczenia, licząc od zera. Przy pierwszym uruchomieniu domyślnie zaznaczana jest pierwsza opcja. Pominięcie indeksu przy zmianie języka pozwala zachować dotychczasowy wybór.
- Po dokonaniu wyboru menu jest zwijane, a wywoływana jest odpowiednia funkcja zwrotna. Klawisze strzałek w górę i w dół przesuwają fokus, a Esc anuluje wybór. `unmount()` usuwa przycisk, panel i nasłuchiwacze.
- Do jednorazowych operacji użyj [DropMenu](https://webc.site/zh/ui/DropMenu), a do siatki ikon — [DropGrid](https://webc.site/zh/ui/DropGrid).
