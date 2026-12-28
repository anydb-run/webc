# VirtualList Listă virtuală

Se combină cu `Scroll` pentru a reda o listă lungă doar în aria vizibilă, cu suport pentru rânduri cu revenire la rând nou și rânduri de grilă de înălțime egală. Demonstrația conține zece mii de înregistrări.

`VirtualList(view, list, estimate, render, grid = false)` returnează `{ init, reveal, unmount }`.

- Se transmite `view` cu `scrollView(inner)`; `list` este elementul care conține opțiunile, de obicei chiar `inner`.
- `estimate` este înălțimea estimată a fiecărui rând, în pixeli, fără a include spațierea dintre grile. Pentru grile cu mai multe coloane, se transmite `grid = true`.
- `render(start, end)` actualizează sincron elementele copil directe; intervalul include punctul de început, dar nu și pe cel de sfârșit. La clic, numărul de ordine local se adaugă la `start`.
- `init(count)` resetează poziția după modificarea datelor. Pentru cel mult 32 de elemente, toate sunt redate direct.
- `reveal(index, block)` navighează la elementul specificat; implicit se derulează doar distanța necesară, dar se poate transmite și `'center'` pentru centrare.
- `unmount()` anulează ascultarea evenimentelor și restaurează stilul de rezervare a spațiului; elementele copil ale listei sunt gestionate de apelant.
