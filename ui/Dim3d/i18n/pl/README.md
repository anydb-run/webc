# Nakładka adnotacji wymiarowych w rysunku technicznym

Nakładka wektorowa wyświetlająca adnotacje numeryczne w czasie rzeczywistym w parze z płaszczyzną rysowania WebGPU. Zachowuje ostrość na ekranach HiDPI, bez dodatkowego obciążenia pamięci tekstur i shaderów; po zwinięciu linijki automatycznie odłącza węzeł.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` to kontener obsługujący nakładkę; `spec_li` to tablica krotek adnotacji `[x, y, value_units, align, prefix]`, gdzie `align` przyjmuje `0` (lewe wyrównanie), `1` (środek), `2` (prawe wyrównanie); `prefix` opcjonalny (np. symbol średnicy `Ø `).
- Opcje `opt`: `span` (długość boku ramki widoku, domyślnie `128`), `font_size` (rozmiar czcionki w jednostkach użytkownika SVG, domyślnie `3.25`), `ink` (tablica znormalizowanych wartości RGB), `flip_y` (czy odwrócić oś Y, aby dopasować do WebGPU, w której kierunek górny jest dodatni, domyślnie `true`), `count` (czy licznik przewija się wraz z postępem, domyślnie `true`), `slide` (przesunięcie animacji wjazdu, domyślnie `1.6`), `decimals` (liczba miejsc po przecinku, domyślnie `2`).
- `update(prog_li, unit?, alpha?)`: aktualizuje wartości i pozycje na podstawie postępu `0..1` dla każdego elementu oraz współczynnika skali w czasie rzeczywistym; gdy postęp zbliża się do `1`, automatycznie przyciąga do dokładnej wartości końcowej; przy braku zmian pomija zapis do DOM; zwraca, czy w bieżącej klatce nastąpiła aktualizacja.
- Warunki brzegowe: brak sufiksu jednostki, użycie cyfr o stałej szerokości w celu unikania drgania licznika; gdy przezroczystość wszystkich adnotacji nie przekracza `0.002`, węzeł `<svg>` jest automatycznie usuwany; `unmount()` można wywoływać w sposób idempotentny.
