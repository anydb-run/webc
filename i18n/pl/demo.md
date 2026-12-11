# Wytyczne dotyczące tworzenia i debugowania demonstracji

Każdy komponent posiada w `ui/<Comp>/demo/` samodzielne, niezależne podglądy, które nie wymagają backendu ani wstępnych połączeń i są dostosowane do wielu języków, co ułatwia niezależne debugowanie oraz automatyzację testów przeglądarkowych.

## 1. Zasady tworzenia demonstracji (`ui/<Comp>/demo/`)

- Plik wejściowy `demo/_.js` eksportuje czystą funkcję `(dom) => unmount`, która podczas odinstalowywania używa `$un([...], () => $rm(dom, wrap))` do czyszczenia komponentu, subskrypcji `i18n` oraz węzłów DOM.
- Treść demonstracji umieszcza się w `demo/i18n/zh/_.nt` i odświeża w miejscu za pomocą `$i18n` (zakaz twardo kodowania ciągów w języku naturalnym; nie można też, przy braku `demo/i18n/`, ponownie wykorzystywać pliku `_.nt` z samego komponentu).
- W układach ogólnych kontenerów należy w pierwszej kolejności ponownie wykorzystywać elementy z [ui/_demo](../../ui/_demo/_.js) (takie jak `DemoRow`, `DemoCol` i `DemoMsg`); stylizacje dedykowane konkretnej demonstracji komponentu zapisuje się w `demo/_.styl`. Nie wolno przenosić do pliku `_.styl` samego komponentu odstępów, kolorów tła ani ramek przeznaczonych wyłącznie do celów prezentacyjnych.
- W `demo/_.styl` zabrania się stosowania `@import '../_.styl'` oraz importów międzykomponentowych; demonstrowany komponent i jego zależności należy importować za pomocą JS `import`.
- Do pokazania kluczowych stanów i typowych interakcji należy używać symulowanych danych, unikając powtarzających się i zbędnych elementów:
  - W demonstracji nie należy powtarzać nazwy komponentu, umieszczać długich opisów ani przycisków przełączania języka „chiński / English".
  - Górny pasek witryny już integruje [I18n](../../ui/I18n/); podczas debugowania pojedynczego komponentu poleceniem `bun dev <Comp>`, [dev.js](../../pkg/cli/src/cmd/dev.js) automatycznie zamontuje w prawym górnym rogu globalny przełącznik języka.
  - Komponenty typu wyskakujące okna modalne (np. [Box](../../ui/Box/)) powinny być wywoływane kliknięciem przycisku; nie mogą pojawiać się automatycznie po zamontowaniu, zasłaniając całą stronę.

## 2. Polecenia debugowania lokalnego

- Uruchomienie podglądu całej biblioteki (dodanie lub modyfikacja komponentów i wpisów w `ui/` automatycznie odbudowuje indeks i uruchamia odświeżanie na żywo):

```sh
bun dev
```

- Uruchomienie izolowanego podglądu pojedynczego komponentu (z obsługą HMR i aktualizacji wpisów na żywo):

```sh
bun dev Copy
```

- Wszystkie przeglądarki należy kierować na `http://127.0.0.1:3000` (należy używać `127.0.0.1`, a nie `localhost`).

## 3. Lista kontrolna testów przeglądarkowych

- Sprawdź, czy w konsoli i żądaniach sieciowych nie ma błędów 4xx/5xx ani wyjątków skryptowych.
- Nie powinno występować poziome przewijanie ani przekraczanie marginesów ani na pulpicie (`1280x800`), ani na urządzeniach mobilnych (`390x844`).
- Przy przełączaniu języków (np. chińskiego, angielskiego, japońskiego i arabskiego w układzie RTL) tytuł demonstracji, przyciski oraz teksty opisujące stany powinny odświeżać się w miejscu.
- Karty, rozwijane listy wyboru, otwieranie i zamykanie okien (klawiszem Esc lub przez maskę), informacja o skopiowaniu, filtrowanie wyszukiwania oraz nawigacja klawiszowa muszą działać prawidłowo.
- Krawędzie list kart, pól wprowadzania, bloków kodu i przycisków z ikonami powinny być wyrównane, a tekst nie może być ściskany ani przejmowany do nowego wiersza.
