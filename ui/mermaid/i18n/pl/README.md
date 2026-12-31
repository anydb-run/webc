# Konwersja wykresów Mermaid do SVG

W obszarze demonstracyjnym przełączaj gałęzie pamięci podręcznej, ponowienia po niepowodzeniu i grupy usług — edytowanie kodu źródłowego wystarczy do podglądu. Każdy przykład zachowuje modyfikacje niezależnie; kliknięcie „Przywróć przykład" resetuje tylko bieżący przykład.

W przeglądarce i na serwerze można bezpośrednio generować wykresy blokowe, bez dostępu do elementów strony. Komponent Markdown `Md` ładuje renderer dopiero przy napotkaniu bloku kodu `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Warstwa dostępu"]
    direction LR
    A["Brama<br>9000"] --> B["Usługa"]
  end
  B ==>|Zapis| C[("Magazyn")]`)
```

- Funkcja `mermaid(src)` synchronicznie zwraca ciąg znaków SVG. Gdy typ wykresu jest nieobsługiwany lub brak węzłów, zwracany jest pusty ciąg; komponent `Md` zachowuje oryginalny blok kodu.
- Funkcja `isFlowchart(src)` sprawdza jedynie deklarację `flowchart` lub `graph`; przy importowaniu w izolacji nie ładuje kodu układu ani rysowania.
- Aby odczytać współrzędne węzłów, wywołaj kolejno `parseFlow(src)`, `layoutGraph(parsed)` i `renderSvg(layout)`. W przypadku niepowodzenia parsowania `parseFlow` zwraca `null`.

## Układ

- Obsługiwane kierunki: `TD`, `TB`, `BT`, `LR`, `RL`. Dla zagnieżdżonych grup kierunek można ustawić osobno za pomocą `direction`.
- Nagłówek grupy znajduje się nad obramowaniem, krótka linia po lewej jest wyrównana z obramowaniem. Łączenia międzywarstwowe omijają zewnętrzną stronę warstwy pośredniej. Na węższych ekranach wykres w `Md` można przewijać w poziomie.
- Spacje po obu stronach połączenia można pominąć, np. `A-->B`. Użyj `A & B --> C`, aby połączyć gałęzie, a `A -.->|Ponów próbę| A`, aby narysować pętlę zwrotną.
- W węzłach można używać `<br>`, `\n` lub znaków nowej linii w cudzysłowie do podziału na wiersze. Pierwszy wiersz wyświetla nazwę, kolejne — opis mniejszą czcionką.
- Obsługiwane kształty: prostokąt, prostokąt o zaokrąglonych rogach, kapsuła, cylindr, romb, okrąg oraz węzeł podprocesu; typy linii: ciągła, przerywana, gruba oraz strzałka dwustronna.

Węzły można również zapisywać jako `A@{ shape: cyl, label: "数据库" }`. Nieobsługiwane kształty wyświetlane są jako prostokąty z etykietą. Połączenia mogą mieć numery; animacje i niestandardowe krzywe są na razie ignorowane.

## Rozszerzenia i weryfikacja

- Przy dodawaniu składni węzłów zarejestruj znaki początkowe i końcowe oraz nazwy kształtów w tabeli kształtów w `node.js`. Dłuższe znaki początkowe umieść przed krótszymi, np. najpierw dopasowuj `[[`, a potem `[`.
- `scan.js` odpowiada za lokalizowanie granic instrukcji, atrybutów i etykiet. Przecinki, średniki i znaki nowej linii w cudzysłowie są zachowywane, a nawiasy w wartościach atrybutów mogą być zagnieżdżane. Weryfikację stylu nadal prowadzi oddzielnie `style.js`.
- `rank.js` przechodzi po węzłach za pomocą jawnego stosu, usuwając krawędzie wsteczne i duplikaty wyłącznie podczas obliczania poziomów. `route.js` przypisuje porty zgodnie z oryginalnymi połączeniami, a próbki krzywych generuje tylko wtedy, gdy na diagramie występują etykiety połączeń.
- Po zmianie składni lub układu uruchom `bun test test/mermaid.test.js test/dist.test.js`, aby sprawdzić strukturę diagramu, współrzędne oraz rozmiar modułów ładowanych na żądanie. Zweryfikuj gałęzie, pętle zwrotne i grupy za pomocą demonstracji na stronie.

## Kolory

Najzewnętrzniejsza grupa i etykiety połączeń są przeźroczyste, zagnieżdżone grupy mają jasnoszare tło, węzły — białe. Linie łączące rozcinają się przy obramowaniu etykiety, by nie przechodzić przez tekst. Domyślnie nie stosuje się cieniowania.

- Zmienna `--mmd-border` jednolicie kontroluje obramowanie grup i węzłów.
- Zmienna `--mmd-accent` kontroluje krótką linię przy nagłówku, grube linie i ich etykiety; domyślnie przyjmuje główny kolor strony `--c-main`. Zmienna `--mmd-line` kontroluje zwykłe linie łączące.
- Zmienne `--mmd-fg` i `--mmd-sub` sterują odpowiednio tekstem głównym i opisowym. Etykiety połączeń używają półpogrubienia, obramowanie ma ten sam kolor co tekst, grubość linii dobiera się do grubości kreski czcionki; etykiety grubych linii używają koloru głównego, zwykłe etykiety — koloru tekstu opisowego.
- Zmienna `--mmd-group` kontroluje kolor tła zagnieżdżonych grup, `--mmd-card` — kolor tła węzłów. `--mmd-node` pozwala nadpisać kolor tła węzłów.
- Kolory węzłów przypisane w wykresie za pomocą `style` lub `classDef` mają pierwszeństwo przed stylem domyślnym.
