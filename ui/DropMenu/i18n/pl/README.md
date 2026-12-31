# Menu operacyjne rozwijane

Rozwiń operacje za pomocą przycisku z trójkątem. Menu wyświetla się na najwyższym poziomie przeglądarki i może znajdować się w wyskakującym oknie lub przewijanej liście. Zostaje automatycznie zwinięte po kliknięciu poza menu lub przewinięciu listy.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Więcej operacji', ['Zmień nazwę', 'Utwórz kopię'])
```

- `DropMenu` nadaje się do operacji tekstowych. Ikona i tekst pojedynczego elementu są wyśrodkowane. W menu wieloelementowym szerokość jest określana na podstawie najdłuższego wiersza, a tekst jest wyrównany do lewej.
- Każdy element menu ma postać `[funkcja zwrotna, nazwa klasy stylu ikony?]`. Po przekazaniu nazwy klasy można ustawić ikonę za pomocą `.nazwaKlasy > .Ico`.
- Trzeci parametr to nazwa klasy stylu przycisku wyzwalającego. `DropMenu` domyślnie używa `BtnIco`.
- Aby przełączyć język, wywołaj `init(nazwaMenu, listaTekstówElementówMenu)` w funkcji zwrotnej `$i18n`. Przycisk i menu współdzielą tę samą nazwę dostępności, a podpowiedź nie jest wyświetlana podczas najechania.
- Naciśnij klawisz strzałki w górę lub w dół, aby otworzyć menu lub zmienić fokus; naciśnij Enter, aby wykonać akcję; naciśnij Esc, aby zwinąć menu i wrócić do przycisku wyzwalającego.
- Wywołaj `unmount()`, aby usunąć komponent i nasłuchiwacze.

## Kluczowe punkty integracji

Najpierw podaj funkcje zwrotne kliknięcia dla każdego elementu, a następnie za pomocą `init(wyzwalacz, etykiety_li)` ustaw nazwy przycisków i elementów menu w tej samej kolejności. Przy zmianie tylko języka wystarczy ponownie ustawić etykiety. Podczas odinstalowywania wywołaj `unmount()`.

## Parametry i eksporty

- Domyślny eksport: `DropMenu(dom, item_li, cls = 'BtnIco')`, zwracający `[init, unmount]`. Każdy element ma postać `[pick, iconClass?]`, a `cls` to nazwa klasy stylu przycisku wyzwalającego.
- Eksport nazwany: `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, zwracający `[init, buttons, unmount]`. `panel_cls` dodaje klasę do panelu, `fit(menu, width, height)` dostosowuje układ warstwy podręcznej, a `nextRow(buttons, index, delta)` obsługuje przemieszczanie się klawiszami strzałek w siatce wielowierszowej.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` przyjmuje już utworzony węzeł elementu menu i zwraca `[init, unmount]`. Po dokonaniu wyboru menu jest najpierw zwijane, a następnie wywoływana jest funkcja `onPick(index)`, przy czym zachowywane jest domyślne przekierowanie linku. Menu z linkami zewnętrznymi można bezpośrednio wykorzystać za pomocą [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Panel ikon wykorzystuje [DropGrid](https://webc.site/zh/ui/DropGrid), automatycznie składany przycisk — [DropBar](https://webc.site/zh/ui/DropBar), a do oznaczania bieżącego elementu — [DropChoice](https://webc.site/zh/ui/DropChoice).
