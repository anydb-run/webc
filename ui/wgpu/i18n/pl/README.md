# Lekkie prymitywy środowiska uruchomieniowego WebGPU

Lekkie prymitywy runtime WebGPU dla zasobów WebC 3D. Czyste moduły JS, bez stylów ani demo, z bezpośrednim importem per plik i optymalizacją tree-shaking. Struktura katalogu podzielona na trzy warstwy według przeznaczenia: rdzeń runtime w warstwie root, `geo/` geometria i ścieżki, `draft/` rysowanie, palety kolorów i fragmenty shaderów.

## Rdzeń runtime (warstwa root)

- `_.js`: eksportuje `mount(host, init)` (zarządza adapterem, urządzeniem, utratą urządzenia, asynchronicznym keep-alive, bezpieczną siatką `onLeave` i idempotentnym odmontowaniem) oraz `observe(host, onState)` (zjednoczone nasłuchiwanie widoczności viewportu, ukrycia strony, skalowania i ograniczenia ruchu)
- `scope.js`: eksportuje fabrykę zakresu zasobów LIFO, zwraca `[own, slot, dispose, guard]`, jednoczenie obsługuje rollback nieudanej asynchronicznej inicjalizacji, zwolnienie przez zastąpienie w zmiennym jednopozycyjnym slocie zasobów oraz natychmiastową destrukcję nowych zasobów po odmontowaniu
- `loop.js`: eksportuje pętlę sterującą oraz stałe `READY`, `SKIP`, `STOP`, `NEXT`, jednoczenie zarządza `requestAnimationFrame`, wybudzaniem timera w trybie uśpienia, pauzą ograniczenia ruchu (można ją jawnie wyłączyć przez `pause_reduced`) oraz przełączaniem stanu gotowości
- `point.js`: eksportuje `pointHost`, `pointDoc`, `ndcOf` oraz `pointNdc`, na podstawie `dom/point.js` współużytkuje globalne zdarzenia wskaźnika, w każdej klatce scala w pojedynczy odczyt układu i jednoczenie obsługuje utratę fokusu, wyjście kursora oraz reset przy zmianie viewportu
- `gpu.js`: eksportuje `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (przekazana liczba bajtów — tylko alokacja; przekazane dane — alokacja i wgrywanie), `frameMake` (współdzielone uniformy wiązania 0 i pojedynczy przesył), `attachMake`, `textureMake` (przy niepowodzeniu wgrywania automatycznie uwalnia teksturę), `canvasRelease` (zerowanie tymczasowego płótna 2D w celu sprawnego odzyskania pamięci przez WebKit), `pixelScale`, `dirtySync`, `canvasSize` oraz `contextInit`
- `pipeline.js`: eksportuje `ADDITIVE`, `solidPipeline` (potok z wielokrotnym próbkowaniem i buforem głębokości), `flatPipeline` (niebuforowany, płaski potok z jednokrotnym próbkowaniem) oraz `quadPipeline` (potok wstęgi trójkątów dla cząstek / pełnego ekranu z jednokrotnym próbkowaniem; dla nieprzezroczystego wyjścia przekazuje się `false`, aby wyłączyć mieszanie)
- `solid.js`: enkapsuluje wielokanałowy path renderingu multisampling dla pojedynczej siatki indeksowanej (scalonej do jednego `GPUBuffer`) z pojedynczym blokiem uniform, wewnętrznym mechanizmem przez `scope.js` gwarantuje rollback inicjalizacji i idempotentne zwolnienie, zwraca `[draw, stop, drop]`
- `target.js`: czyste płótno 2D używa `flatTarget` i nie alokuje załącznika głębokości. Płótno 3D zarządza ponownie używanymi załącznikami koloru i głębokości: przy jednokrotnym próbkowaniu zapisuje bezpośrednio na płótno i alokuje wyłącznie załącznik głębokości; przy wejściu w fazę płaską lub zmianie rozmiaru automatycznie uwalnia i przebudowuje; przy niepowodzeniu alokacji automatycznie wycofuje już utworzone załączniki.
- Złożony nasłuch `onDetach` i `onLeave` dla odłączenia węzła z ekranu i wyładowania strony – patrz `detach.js` w [dom](../../../dom/i18n/zh/README.md)

## Geometria i ścieżki (`geo/`)

- `geo/strip.js`: scala paski trójkątne za pomocą zdegenerowanych trójkątów, omijając problem w Safari, w którym odnawialny indeks `0xffff` powoduje odrzucenie całego wywołania rysowania
- `geo/svgPath.js`: eksportuje `strokePath`, `tracePath`, `contourSpans` oraz `extrudeRibs`, do ponownego użycia obrysowania konturów i linii ekstruzji w 3D warstwie nakładki wireframe
- `geo/pen.js`: eksportuje projekcję ścieżek kolejności pociągnięć pędzla na siatce 16×16 heksagonalnej oraz obliczenie przedziałów nakładania sąsiednich pociągnięć `writingSpan(from, to)`

## Rysowanie i fragmenty shaderów (`draft/`)

- `draft/_.js`: Ujednolica eksport współdzielonych parametrów czasu rysowania: `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, a także współdzielonych krzywych wyciągania (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), falowania powierzchni cieczy (`MENISCUS`), linii subpikselowych (`HATCH`), cieniowania cienkich warstw dystansowych (`SPACER`), konturów (`PEN`), segmentów analitycznych (`SEGMENT`), osi krzyżowych (`AXES`), siatki inżynieryjnej (`GRID`), wypełnienia cieczą (`LIQUID_FILL`), cieni styku (`CONTACT_SHADOW`) oraz zwężonych krawędzi dopasowania (`SEAM_FADE`).
- `draft/stack.js`: eksportuje czystą funkcję obliczeniową `stackPress`, w kolejności od góry w dół liczy `[lower, upper, cap, impact]` czysty odstęp i tłumioną siłę zderzenia kontaktowego, do ponownego użycia w 3D logotypach i prasowaniu tekstu
- `draft/letter.js`: ujednolica przesunięcia parametrów logotypów i tekstów przestrzennych (od `YAW` do `PALETTE`), `paramsMake()`, `wordTheme()` oraz `themeApply()`, a także stałe falowania, ostrości i fazowania
- `draft/enamel.js`: eksportuje współdzielone fragmenty WGSL: kolorowanie powierzchni, linie przekrojowe i uniesienie, do ponownego użycia w [logotypie przestrzennej](../../../Word3d/i18n/zh/README.md) i [tekście przestrzennym](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: eksportuje współdzielone fragmenty shaderów `ROTATE` i `BAND`
- Postęp animacji, stałe kątowe i funkcje podążania — patrz [ease](../../../ease/i18n/zh/README.md), importowane na żądanie z `../ease/_.js`
