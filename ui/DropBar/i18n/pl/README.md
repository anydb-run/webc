# Pasek przycisków z adaptacyjnymi ikonami

Uruchom `webc add DropBar`. Pasek przycisków wyświetla wiersz okrągłych ikon w podanej kolejności. Gdy brakuje miejsca, w ostatniej pozycji pojawia się przycisk z trójkątem; po kliknięciu rozwijane jest [DropGrid](https://webc.site/zh/ui/DropGrid). Po poszerzeniu kontenera dodatkowe przyciski wracają do wiersza.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Więcej metod logowania', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` przyjmuje kontener, listę `[funkcja zwrotna, nazwa klasy ikony]` oraz opcjonalną klasę stylu paska przycisków. Style ikon, np. `.Google > .Ico`, mają zastosowanie zarówno w wierszu, jak i w panelu.
- `init(title, label_li, aria_li?)` ustawia etykietę czytnika ekranu dla przycisku rozwijającego, tekst panelu oraz opcjonalną etykietę czytnika ekranu dla przycisków w wierszu. Jeśli trzeci argument zostanie pominięty, ponownie używany jest tekst panelu.
- `unmount()` odłącza nasłuchiwanie zmian rozmiaru, zamyka wyskakujące okno i usuwa przyciski.
