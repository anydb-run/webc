# @webc.site/3d

Narzędzie wiersza poleceń do zasobów 3D WebC: kompresor WGSL, loader Rspack i benchmark weryfikacji WebGPU. Zero zależności runtime — przeglądarka nie wymaga dekodowania.

Podgląd komponentu i kompilacja witryny współdzielą logikę kompresji shaderów. Punkt wejścia do podglądu jest generowany w pamięci, bez zapisywania tymczasowych skryptów. Skrypt wykorzystuje kompresor poprzez domyślne eksportowanie `import pack from '@webc.site/3d'`.

## Instalacja i automatyczna kompresja

Instalacja jako opcjonalna zależność deweloperska:

```sh
bun i -D @webc.site/3d
```

Po zainstalowaniu `@webc.site/3d` pakiet `@webc.site/rsbuild` podczas budowania wersji produkcyjnej automatycznie używa `@webc.site/3d/loader.js` do kompresji wszystkich plików `*.wgsl.js`; projekty bez tego pakietu pozostają całkowicie bez zmian.

## Wiersz poleceń

- `webc-3d mesh <katalog aktywów...>`: sprawdza wygenerowany indeks, granice segmentów i kompatybilność z Safari, bez konieczności otwierania przeglądarki
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: kompresuje shader i wypisuje rozmiar raw / gzip / Brotli oraz współczynnik kompresji
- `webc-3d check <shader.wgsl.js...>`: użyj `--browser chrome|webkit|safari|both|all`, aby wybrać przeglądarkę (domyślnie `chrome`, `both` to bezgłowa `chrome` i offscreen `webkit`); kompiluje zarówno formę rozwiniętą, jak i skompresowaną; w przypadku błędów lub ostrzeżeń zakończony niezerowym statusem wyjścia
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: odczytuje `bench.js` z katalogu zasobów i mierzy rozmiar shaderów, czas inicjalizacji oraz czas CPU i WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: eksportuje zrzuty ekranu dla każdego etapu zgodnie z `bench.js`; przy podaniu `--diff` wypisuje statystyki błędu pikseli
- `webc-3d preview <assetDir> [-p 3200]`: uruchamia podgląd na żywo z przełączaniem tła jasnego i ciemnego oraz wyświetlaniem liczby klatek na sekundę
- `webc-3d audit <target>`: sprawdza katalog budowy lub adres URL; domyślnie używa bezgłowowego `chrome`, można użyć `--browser webkit`, aby uruchomić offscreen WebKit na macOS, `--browser both` uruchamia bezgłowy podwójny silnik; `--paths` określa strony, `--viewports` określa rozmiary viewportu, `--wait` określa czas oczekiwania w ms po gotowości; strona główna z tytułem 3D weryfikuje kontrast glifów po zakończeniu obrysowania (tryb URL nie przechwytuje błędów wstępnych załadowania)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` bezpośrednio weryfikuje komponent, pomijając tworzenie witryny i audyt stron. Aby samodzielnie obejrzeć animację, można uruchomić `webc-3d preview ui/Captcha3d` i kliknąć obraz, aby go odtworzyć. W `bench.js` komponentu można określić wysokość za pomocą `cssHeight`, a w Bun wygenerować przykładowe bajty za pomocą `fixture()`. Funkcja `poseMake(data)` w przeglądarce przyjmuje ten przykład.
- `webc-3d verify <katalog budowy> <katalogi zasobów...> -o <katalog wyjściowy>`: przed dostawą sprawdza siatki, shadery, benchmarki, klatki kluczowe i rzeczywiste strony; w jednej rundzie ponownie wykorzystuje pojedyncze bezgłowe okno przeglądarki lub okno automatyzacji Safari i zwalnia je przy zakończeniu, błędzie lub otrzymaniu sygnału przerwania; domyślnie używa bezgłowego podwójnego silnika `both` (`chrome` + offscreen `webkit`), okno rzeczywistego Safari uruchamiane jest wyłącznie przy jawnym podaniu `--browser safari` lub `all`; obsługuje `WEBC_SAFARI_DRIVER=mcp` do wywołania systemowego sterownika MCP oraz `WEBC_SAFARI_DRIVER=tp` do samodzielnego weryfikowania technicznego podglądu; w przypadku niepowodzenia zwraca status różny od zera
- Kod źródłowy sterownika offscreen `webkit` znajduje się w `native/webkit/`; przy pierwszym uruchomieniu automatycznie kompiluje go za pomocą `zig cc` (z fallbackiem na `/usr/bin/clang`) i buforuje w `.cache/webkit-runner`
- Gdy automatyzacja Safari nie jest autoryzowana, narzędzie jedynie próbuje autoryzacji bezinterakcyjnej; w przypadku braku uprawnień lub wymagania hasła natychmiast zgłasza błąd

## Ograniczenia shadera

- Wykorzystuj wyłącznie identyfikatory w języku angielskim, stałe zmiennoprzecinkowe w zapisie dziesiętnym oraz komentarze liniowe; komentarze blokowe powodują niepowodzenie kompresji
- Zachowaj nazwy punktów wejścia (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), nazwy atrybutów oraz składowe wektorów
- Po zmianie reguł kompresji użyj `webc-3d check` i `webc-3d shot --diff`, aby zweryfikować poprawność kompilacji i identyczność obrazu
