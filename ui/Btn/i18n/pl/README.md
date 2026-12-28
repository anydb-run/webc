# Zintegrowany system przycisków z ciekłego szkła

W oparciu o tokeny projektowe `Lg` zapewnia jednolite standardy dla przycisków standardowych, przycisków głównych, przycisków ostrzegawczych, okrągłych przycisków narzędziowych oraz przycisków z ikonami wewnątrz tekstu.

## Kluczowe punkty integracji

W punkcie wejściowym komponentu zaimportuj `./ui/Btn/_.js`. Zdarzenia przycisków są wiązane przez wywołującego. Po wysłaniu żądania ustaw `button.disabled = true`, a po jego zakończeniu przywróć stan zgodnie z logiką biznesową. Przycisk powinien pozostać wyłączony, dopóki odliczanie kodu weryfikacyjnego trwa. Przyciski z ikonami muszą posiadać czytelne etykiety.

## Przykłady użycia

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Opis klas stylizujących

- `.Btn`: standardowy przycisk w kształcie szklanej kapsułki, obsługujący modyfikatory `.Main` (główny niebieski), `.Err` (ostrzegawczy czerwony) oraz `.Pill` (zaokrąglona pigułka z ciekłego szkła)
- `.Btn.Add` wyświetla znak plus przed tekstem, którego kolor zmienia się wraz z tekstem; pozostaje on widoczny podczas najechania i naciśnięcia. Można go łączyć z `.Main` oraz `.LgBtn`.
- `.Btn.Multiline`: długi tekst jest automatycznie przejmowany w nową linię, a przycisk zwiększa swoją wysokość w zależności od zawartości, co jest przydatne przy umieszczaniu elementów obok siebie na wąskich ekranach.
- `.BtnC`: okrągły, unoszący się przycisk narzędziowy o wymiarach `44x44px`, obsługujący `.Sm` (kompaktowy mały okrągły przycisk `28x28px`), z wbudowanym miejscem na ikonę `.Ico`
- `.BtnP`: Współdzieli ten sam zestaw szklanych kapsułkowych przycisków tekstowych co `.BtnC` (wysokość `44px`, szerokość adaptacyjna), `.A` oznacza bieżący element (cień wklęsły)
- `.BtnIco`: przycisk z ikoną wewnątrz tekstu o wymiarach `32x32px` (automatycznie zapobiega ściskaniu)
