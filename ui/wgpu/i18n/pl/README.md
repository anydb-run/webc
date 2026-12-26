# Lekkie prymitywy środowiska uruchomieniowego WebGPU

Lekkie prymitywy runtime WebGPU dla zasobów WebC 3D. Czyste moduły JS, bez stylów ani demo, z bezpośrednim importem per plik i optymalizacją tree-shaking. Struktura katalogu podzielona na trzy warstwy według przeznaczenia: rdzeń runtime w warstwie root, `geo/` geometria i ścieżki, `draft/` rysowanie, palety kolorów i fragmenty shaderów.

## Rdzeń runtime (warstwa root)

- `_.js`: eksportuje `mount(host, init)` (zarządza adapterem, urządzeniem, utratą urządzenia, asynchronicznym keep-alive, bezpieczną siatką `onLeave` i idempotentnym odmontowaniem) oraz `observe(host, onState)` (zjednoczone nasłuchiwanie widoczności viewportu, ukrycia strony, skalowania i ograniczenia ruchu)
- `scope.js`: eksportuje fabrykę zakresu zasobów LIFO, zwraca `[own, slot, dispose, guard]`, jednoczenie obsługuje rollback nieudanej asynchronicznej inicjalizacji, zwolnienie przez zastąpienie w zmiennym jednopozycyjnym slocie zasobów oraz natychmiastową destrukcję nowych zasobów po odmontowaniu
- `loop.js`: eksportuje pętlę sterującą oraz stałe `READY`, `SKIP`, `STOP`, `NEXT`, jednoczenie zarządza `requestAnimationFrame`, wybudzaniem timera w trybie uśpienia, pauzą ograniczenia ruchu (można ją jawnie wyłączyć przez `pause_reduced`) oraz przełączaniem stanu gotowości
- `point.js`: eksportuje `pointHost`, `pointDoc`, `ndcOf` oraz `pointNdc`, na podstawie `dom/point.js` współużytkuje globalne zdarzenia wskaźnika, w każdej klatce scala w pojedynczy odczyt układu i jednoczenie obsługuje utratę fokusu, wyjście kursora oraz reset przy zmianie viewportu
- `gpu.js`: eksportuje `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (automatyczna destrukcja tekstury przy nieudanej transmisji), `canvasRelease` (zerowanie tymczasowego płótna 2D w celu wymuszenia terminowego odzysku pamięci w WebKit), `pixelScale`, `dirtySync`, `canvasSize` oraz `contextInit`
- `pipeline.js`: eksportuje `ADDITIVE`, `solidPipeline` (pipeline głębokości z wielokrotnym próbkowaniem), `flatPipeline` (płaski pipeline z pojedynczym próbkowaniem, bez bufora) oraz `quadPipeline` (pipeline wstęgi trójkątnej z pojedynczym próbkowaniem – partikularny/pełnoekranowy)
- `solid.js`: enkapsuluje wielokanałowy path renderingu multisampling dla pojedynczej siatki indeksowanej (scalonej do jednego `GPUBuffer`) z pojedynczym blokiem uniform, wewnętrznym mechanizmem przez `scope.js` gwarantuje rollback inicjalizacji i idempotentne zwolnienie, zwraca `[draw, stop, drop]`
- `target.js`: zarządza wielokrotnie używanymi załącznikami koloru/głębi multisampling, automatycznie zwalnia i odbudowuje przy przejściu do etapu płaskiego lub zmianie rozmiaru, przy nieudanej alokacji automatycznie wycofuje już utworzone załączniki
- Złożony nasłuch `onDetach` i `onLeave` dla odłączenia węzła z ekranu i wyładowania strony – patrz `detach.js` w [dom](../../../dom/i18n/zh/README.md)

## Geometria i ścieżki (`geo/`)

- `geo/strip.js`: scala paski trójkątne za pomocą zdegenerowanych trójkątów, omijając problem w Safari, w którym odnawialny indeks `0xffff` powoduje odrzucenie całego wywołania rysowania
- `geo/svgPath.js`: eksportuje `strokePath`, `tracePath`, `contourSpans` oraz `extrudeRibs`, do ponownego użycia obrysowania konturów i linii ekstruzji w 3D warstwie nakładki wireframe
- `geo/pen.js`: eksportuje projekcję ścieżek kolejności pociągnięć pędzla na siatce 16×16 heksagonalnej oraz obliczenie przedziałów nakładania sąsiednich pociągnięć `writingSpan(from, to)`

## Rysowanie i fragmenty shaderów (`draft/`)

- `draft/_.js`: ujednolicenie eksportu współdzielonych czasu rysowania `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, współdzielonych krzywych ekstruzji (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), fali powierzchni ciekłej (`MENISCUS`), subpikselowych linii ukośnych (`HATCH`), kolorowania cienkiej warstwy (`SPACER`), obrysowania (`PEN`), segmentów analitycznych (`SEGMENT`), krzyżowych osi współrzędnych (`AXES`), siatki technicznej (`GRID`), wypełnienia powierzchni ciekłej (`LIQUID_FILL`), cienia kontaktowego (`CONTACT_SHADOW`) i wąskiego wygładzania krawędzi (`SEAM_FADE`)
- `draft/stack.js`: eksportuje czystą funkcję obliczeniową `stackPress`, w kolejności od góry w dół liczy `[lower, upper, cap, impact]` czysty odstęp i tłumioną siłę zderzenia kontaktowego, do ponownego użycia w 3D logotypach i prasowaniu tekstu
- `draft/letter.js`: ujednolica przesunięcia parametrów logotypów i tekstów przestrzennych (od `YAW` do `PALETTE`), `paramsMake()`, `wordTheme()` oraz `themeApply()`, a także stałe falowania, ostrości i fazowania
- `draft/enamel.js`: eksportuje współdzielone fragmenty WGSL: kolorowanie powierzchni, linie przekrojowe i uniesienie, do ponownego użycia w [logotypie przestrzennej](../../../Word3d/i18n/zh/README.md) i [tekście przestrzennym](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: eksportuje współdzielone fragmenty shaderów `ROTATE` i `BAND`
- Postęp animacji, stałe kątowe i funkcje podążania — patrz [ease](../../../ease/i18n/zh/README.md), importowane na żądanie z `../ease/_.js`
