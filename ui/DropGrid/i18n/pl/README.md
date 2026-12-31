# Automatycznie układane menu ikon

Uruchom `webc add DropGrid`. Okrągły przycisk z trójkątem rozwija panel ikon, idealny do paska narzędzi i okienka logowania. Panel dobiera liczbę wierszy i kolumn na podstawie szerokości kontenera, dostępnej przestrzeni w oknie przeglądarki oraz najdłuższej etykiety; ostatni wiersz jest wyśrodkowany. Przy niewystarczającej wysokości panel można przewijać.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Więcej akcji', ['Kopiuj', 'Udostępnij'])
```

- `DropGrid(dom, item_li, cls?)` układa ikony na podstawie szerokości `dom`. `cls` określa styl przycisku wywołującego, domyślnie `BtnC`.
- Każdy element to `[funkcja zwrotna, nazwa klasy ikony]`, a ikona jest ustawiana za pomocą `.CopyIcon > .Ico`. `init(title, label_li)` synchronicznie aktualizuje nazwę przycisku odczytywaną przez czytnik ekranu oraz tekst opcji; już rozwinięty panel zostanie ponownie zmierzony.
- Klawisze strzałek umożliwiają przemieszczanie się między wierszami lub w lewo i w prawo, Enter wykonuje akcję, Esc zwija panel i przywraca fokus do przycisku. Komponent ponownie wykorzystuje logikę pozycjonowania i zamykania z [DropMenu](https://webc.site/zh/ui/DropMenu). Przed usunięciem należy wywołać `unmount()`.
- Jeśli potrzebujesz bezpośrednio wyświetlić część przycisków na zewnątrz, użyj [DropBar](https://webc.site/zh/ui/DropBar).
