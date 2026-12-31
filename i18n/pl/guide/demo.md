# Wytyczne dotyczące tworzenia i debugowania demonstracji

Każdy komponent posiada w `ui/<Comp>/demo/` samodzielne, niezależne podglądy, które nie wymagają backendu ani wstępnych połączeń i są dostosowane do wielu języków, co ułatwia niezależne debugowanie oraz automatyzację testów przeglądarkowych.

## 1. Zasady tworzenia demonstracji (`ui/<Comp>/demo/`)

- Plik wejściowy `demo/_.js` eksportuje czystą funkcję `(dom) => unmount`; podczas odinstalowywania za pomocą `$unRoot(wrap, [...])` czyści się komponent, subskrypcję `i18n` oraz węzły DOM.
- Teksty demonstracji zapisuje się w `demo/i18n/zh/_.nt` i odświeża w miejscu za pomocą `$i18n` (zakazane jest twardo kodowanie ciągów znaków w języku naturalnym, a także ponowne wykorzystywanie pliku `_.nt` z samego komponentu, gdy nie istnieje folder `demo/i18n/`).
- W układach ogólnych kontenerów należy w pierwszej kolejności ponownie wykorzystywać moduły z [ui/_demo](../../../ui/_demo/_.js) (np. `DemoRow`, `DemoCol`, `DemoMsg`), a style dedykowane demonstracjom komponentów zapisuje się w `demo/_.styl`; nie należy przenosić do pliku `_.styl` samego komponentu odstępów, kolorów tła ani ramek przeznaczonych wyłącznie do celów prezentacyjnych.
- W `demo/_.styl` zabrania się stosowania `@import '../_.styl'` oraz importów międzykomponentowych; komponent demonstracyjny i jego zależności należy zaimportować za pomocą instrukcji JS `import`.
- Do pokazania kluczowych stanów i typowych interakcji należy używać danych symulowanych, unikając powielania zbędnych elementów:
  - W demo nie należy powtarzać nazwy komponentu, umieszczać długich opisów ani przycisków przełączania języka „chiński / angielski"
  - Górny pasek strony demonstracyjnej zawiera zintegrowany moduł [I18n](../../../ui/I18n/); podczas debugowania pojedynczego komponentu poleceniem `bun dev <Comp>`, plik [dev.js](../../../pkg/cli/src/cmd/dev.js) automatycznie zamontuje w prawym górnym rogu globalny przełącznik języka
  - Komponenty typu okno modalne (np. [Box](../../../ui/Box/)) powinny być wywoływane kliknięciem przycisku; nie mogą pojawiać się automatycznie po zamontowaniu, zasłaniając całą stronę

## 2. Polecenia debugowania lokalnego

- Uruchomienie podglądu całej biblioteki (dodanie lub zmiana komponentów i wpisów w `ui/` powoduje automatyczną przebudowę indeksu i gorące odświeżenie):

```sh
bun dev
```

- Uruchomienie izolowanego podglądu pojedynczego komponentu (z obsługą HMR i gorącego aktualizowania wpisów):

```sh
bun dev Copy
```

- Przeglądarka powinna być kierowana na `http://127.0.0.1:3000` (należy używać `127.0.0.1`, a nie `localhost`).

## 3. Lista kontrolna testów przeglądarkowych

- Sprawdź, czy w konsoli i żądaniach sieciowych nie ma błędów 4xx/5xx ani wyjątków skryptowych.
- Zarówno na pulpicie (`1280x800`), jak i na urządzeniach mobilnych (`390x844`) nie powinno występować poziome przewijanie ani przekraczanie granic.
- Po przełączeniu języka (np. na chiński, angielski, japoński lub arabski w układzie RTL) tytuł demonstracji, przyciski i teksty opisujące stany odświeżają się w miejscu.
- Karty, rozwijane listy, otwieranie i zamykanie okien (w tym za pomocą klawisza Esc i maski), informacja o skopiowaniu, wyszukiwanie, filtrowanie oraz nawigacja klawiszowa powinny działać poprawnie.
- Krawędzie list kart, pól wprowadzania, fragmentów kodu i przycisków z ikonami powinny być wyrównane, a tekst nie może być ściskany ani niepoprawnie łamany do nowego wiersza.
