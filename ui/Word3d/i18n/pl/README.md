# Trójwymiarowe logo tekstowe zsynchronizowane z ikoną

Współdzieli z główną ikoną urządzenie WebGPU, wejście wskaźnika i pętlę klatek. Logotyp i opis są synchronizowane — rysowane kreska po kresce: najpierw na dwuwymiarowym podkładzie nanosi się ukośne linie; podkład pozostaje w miejscu, środkowa podkładka dystansowa i wyższa górna rama przestrzenna unoszą się jako puste szkielety, po czym w sposób przesunięty w czasie powoli napełnia je płyn. Gdy bryty wracają na pierwotne pozycje, podkład stopniowo zanika. Najechanie lub dotknięcie dowolnego wiersza sprawia, że oba wiersze falują razem w tym samym miejscu, a ikona przechyla się stosownie.

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

W kontenerze rodzicielskim ustawia się wyłącznie `--hero-aspect` (proporcje wymiarów ramki). Kod źródłowy SVG logotypu jest importowany do JS za pomocą `?raw`; paleta kolorów i grubość linii są przekazywane przez parametr `theme`. Zmienna `--hero-word` nie jest już stosowana. Układ tytułu i opisu: patrz [Hero](../../../Hero/i18n/zh/README.md).

- Wymagania dla glifów SVG: wszystkie litery od lewej do prawej scalone w jedną ścieżkę, otwory liter bezpośrednio po obrysie zewnętrznym, stosować wyłącznie współrzędne bezwzględne `M/L/H/V/Q/Z` i zamykać ścieżkę, a zakresy poziome nie mogą się nakładać. Zastosować trójkolorowy gradient pionowy 0%, 55%, 100%; pierwszy `<use>` określa za pomocą `y` grubość wytłoczenia i kolor ścianki bocznej, drugi rysuje czoło litery, a wszystkie kolory zapisane sześciocyfrowo w systemie szesnastkowym.
- Funkcja synchronizacji `track(out, pose)`: zapisuje przesunięcia zdefiniowane w [parametrach liter](../../../wgpu/draft/letter.js), zwraca postęp [trójwymiarowego zarysu](../../../Text3d/i18n/zh/README.md) (od 0 do 1).
- [Postęp formowania](../../js/form.js) domyślnie wywołuje `form(out, t)`, gdzie `t` to całkowity postęp od 0 do 1. W przypadku konieczności śledzenia montażu lub demontażu ikon wywołaj [funkcje montażu](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` oraz `assembly(out, time, paper, face, written = 1)`. `assembly` zwraca `FORM`; wystarczy przekazać go bezpośrednio do zarysu, by zsynchronizować pisanie. `written` określa moment zakończenia zapisu.
- `HATCH` steruje postępem linii skośnych na szkicu, `GAP` i `SPACER` sterują odstępem podkładek w warstwie środkowej oraz dozowaniem, `FRAME` steruje grubością pustego rusztowania w warstwie górnej bez linii skośnych, `FILL` steruje poziomem głównego płynu, `LAYER` steruje odstępem litery od szkicu. `CLEARANCE` w [parametrach projekcji](../../js/projection.js) zwiększa jedynie wysokość unoszenia nagłówka głównego, w jednostkach wysokości litery.
- `SWEEP` kontroluje propagację zagiętych powierzchni. `PULL`, `DUST` i `CLOCK` kontrolują siły i cząstki po stronie bliższej ikonie; w spoczynku przyjmują wartość zero.
- Logotyp i przestrzenny opis obsługują równoległą inicjalizację; po ustabilizowaniu parametrów przerywa się wysyłanie. Wyłączenie efektów dynamicznych, opuszczenie okna widocznego lub utrata urządzenia powoduje przywrócenie ukrytych glifów i pełnego opisu.
