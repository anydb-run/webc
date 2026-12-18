# Zintegrowany system przycisków z ciekłego szkła

W oparciu o tokeny projektowe `Lg` zapewnia jednolite standardy dla przycisków standardowych, przycisków głównych, przycisków ostrzegawczych, okrągłych przycisków narzędziowych oraz przycisków z ikonami wewnątrz tekstu.

## Przykłady użycia

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Opis klas stylizujących

- `.Btn`: standardowy przycisk w kształcie szklanej kapsułki, obsługujący modyfikatory `.Main` (główny niebieski), `.Err` (ostrzegawczy czerwony) oraz `.Pill` (zaokrąglona pigułka z ciekłego szkła)
- `.BtnC`: okrągły, unoszący się przycisk narzędziowy o wymiarach `44x44px`, obsługujący `.Sm` (kompaktowy mały okrągły przycisk `28x28px`), z wbudowanym miejscem na ikonę `.Ico`
- `.BtnP`: Współdzieli ten sam zestaw szklanych kapsułkowych przycisków tekstowych co `.BtnC` (wysokość `44px`, szerokość adaptacyjna), `.A` oznacza bieżący element (cień wklęsły)
- `.BtnIco`: przycisk z ikoną wewnątrz tekstu o wymiarach `32x32px` (automatycznie zapobiega ściskaniu)
