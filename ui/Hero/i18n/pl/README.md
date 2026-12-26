# Adaptacyjny układ pierwszego ekranu strony głównej

W szerokim ekranie: tytuł, krótki opis i przyciski akcji po lewej stronie, logo po prawej. W wąkim ekranie: logo i tytuł obok siebie, wyśrodkowane; opis i przyciski zajmują po jednym wierszu. Przy przełączaniu układu zachowuje się dotychczasowe węzły oraz postęp animacji.

## Przykład integracji

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Nowy paradygmat programowania stworzony z myślą o sztucznej inteligencji</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Wszystkie komponenty</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Dokumentacja</a>
      </div>
    </div>
  </div>
</section>
```

## Kluczowe uwagi

- Komponent dostarcza wyłącznie style — nie wymaga wywoływania funkcji montowania. Logo może być obrazem lub kontenerem zawierającym canvas. O interakcję i czyszczenie odpowiada strona korzystająca z komponentu.
- Sekcję opisu i obszar akcji można pominąć. W wąkim ekranie dwa przyciski mają równą szerokość, a pojedynczy przycisk wypełnia cały obszar akcji. Długie teksty mogą się łamać na nowe linie.
- Na węźle głównym ustaw `--hero-title` i `--hero-title-sm`, aby dostosować rozmiar czcionki tytułu w układach szerokim i wąskim. Główny przycisk korzysta z `--bg-main`.

## Używanie logotypu marki

Dodaj `Branded` do węzła korzeniowego, użyj `<h1><span>nazwa marki</span></h1>`, aby zachować tekst tytułu, i ustaw `--hero-aspect` na stosunek wysokości do szerokości logotypu. Kod źródłowy SVG logotypu jest importowany przez JS `?raw` i przekazywany do [Word3d](../../../Word3d/i18n/zh/README.md); zmienna `--hero-word` nie jest już używana. W wąskich ekranach od pełnej szerokości odjąć odstępy, podzielić przez stosunek wysokości do szerokości logotypu powiększony o 1, aby uzyskać wspólną wysokość ikony i logotypu. Jeśli ikona ma równe przeźroczyste marginesy po wszystkich stronach, użyj `--hero-inset`, aby określić proporcję marginesu jednej strony. Na szerokich ekranach ikony układane są według wysokości treści po lewej stronie, a przy braku miejsca ich rozmiar jest ograniczany. W trybie druku i wymuszonym trybie kolorów wyświetlany jest pierwotny tytuł.

`--hero-wide` i `--hero-narrow` odpowiednio kontrolują maksymalną szerokość obszaru tekstu na szerokim ekranie oraz maksymalną szerokość całej grupy treści na wąskim ekranie. Opis wykorzystuje `--hero-ink` i `--hero-edge` do określania koloru glikfy i dolnej krawędzi. Szablon w węźle korzeniowym udostępnia `--hero-chars` jako wartość początkową pierwszego ekranu, zdefiniowaną według długości bieżącego tekstu przetłumaczonego; po włączeniu `heroView` równolegle montowany jest czysto skryptowy komponent [textFit](../../../textFit/i18n/zh/README.md), który — dzięki pomiarom na niewidocznym płótnie (offscreen canvas) i programowaniu dynamicznemu — automatycznie wyznacza wartość `--hero-size` najlepiej dopasowaną do szerokości w każdym języku. Chińskie znaki o pełnej szerokości mają minimalny rozmiar 16 pikseli; na wąskim ekranie maksymalny rozmiar to 22 piksele, a na szerokim — 26 pikseli. Krótkie zwroty wyrównywane są za pomocą spacji między znakami.

Gdy wymagane jest poruszanie w synchronizacji z ikoną, użyj struktury tytułu z [Trójwymiarowy logotyp](../../../Word3d/i18n/zh/README.md). Statyczny obraz zastępczy jest przekazywany przez JS z [Stage3d](../../../Stage3d/i18n/zh/README.md) i montowany na żądanie. [Trójwymiarowy opis](../../../Text3d/i18n/zh/README.md) rysuje obrys w kolejności czytania, zsynchronizując kolor z logotypem. Po wyłączeniu efektów dynamicznych wyświetlany jest pierwotny tekst tłumaczenia.
