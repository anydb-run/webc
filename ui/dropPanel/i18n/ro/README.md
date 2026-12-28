# Afișează un strat plutitor lângă butonul de declanșare și gestionează momentul închiderii

Reutilizabil de Select, SelectSearch, DropMenu și InputDate. Combinația cu stilul LgPanel de la Lg uniformizează chenarul, colțurile rotunjite, fundalul și umbra. Stratul plutitor folosește nivelul superior al browserului, pentru a evita tăierea de către containerul de derulare. Apelantul este responsabil pentru conținut, rol, evenimentul de declanșare și focalizarea după deschidere.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` conține butonul de declanșare `trigger` și stratul plutitor `menu`. Al patrulea parametru poate specifica elementul de poziționare; implicit se folosește butonul.
- Al cincilea parametru `fit(menu, width, height)` ajustează dimensiunea grilei în funcție de lățimea rândului exterior și de înălțimea disponibilă, afișând cu prioritate deasupra.
- `isOpen()` verifică starea. Atributul `aria-expanded` al elementului de declanșare indică starea de extindere, iar stilul stratului plutitor poate fi selectat prin `:popover-open`. `position()` repoziționează stratul după modificarea conținutului.
- `close()` ascunde stratul, iar `dismiss()` redă simultan focalizarea către buton. Apăsarea tastei Esc echivalează cu `dismiss()`. Stratul se ascunde la clic în afara lui, la mutarea focalizării în afara lui, la derularea elementului exterior sau la redimensionarea ferestrei.
- `unmount()` ascunde stratul și curăță ascultătorii; nodul este eliminat de către apelant.
