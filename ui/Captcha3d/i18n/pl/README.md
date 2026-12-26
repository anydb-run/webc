---
publish: false
---

# Krystaliczny spodek i myśliwiec łukowego toru

Ta gra niezależna prezentuje pięć spodków. Przeciągnij myśliwiec, by celować, przytrzymaj, by strzelać. Każde trafienie odejmuje jedną komórkę energii, a spódki wykonują uniki boczne.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` to 5761 bajtów danych wygenerowanych po stronie autora zadania, zawierających fazę początkową ruchu i zapisywane naprzemiennie wartości jasności wzorca. Komponent nie ma dostępu do poprawnej odpowiedzi, legendy ani sieci.
- `onBreak(commands, input, x, y)` otrzymuje log komend, typ wejścia i pozycję zniszczenia. Układ współrzędnych to 1000 × 1200. Przekroczenie limitu czasu wywołuje `onExpire()`. Wywoływane jest tylko jedno z dwóch rozstrzygnięć.
- `setActive(false)` zwalnia klawisze i zatrzymuje renderowanie; czas upływa dalej. Zwalnienie modułu odbywa się przez `drop()`.
- WebGPU obsługuje mgławice, odbicia krystaliczne i kadłupy spodków. Przy ograniczonych efektach dynamicznych, utracie urządzenia lub braku WebGPU zachowywane są płaskie spódki, wzorce i to samo sterowanie.
- Treści dostarcza słownik komponentu. Suwak i opis mają wspólny środek poziomy; przy zmianie języka tekst, etykiety dostępności oraz liczby odliczania są aktualizowane w miejscu.
