# Wytyczne dotyczące stylowania i projektowania bezszwowego

W oparciu o tokeny projektowe [Lg](../../../ui/Lg/), bezszwowe płótno [Bg](../../../ui/Bg/) oraz system przycisków [Btn](../../../ui/Btn/), należy zachowywać prostotę i wielokrotne wykorzystanie stylów, nie powtarzając ręcznie gradientów i wymiarów.

## 1. Wielokrotne wykorzystanie podstawowych komponentów stylowych i tokenów zmiennych

- Wielokrotnie wykorzystywane parametry kolorów, gradientów i układu należy w pierwszej kolejności definiować w zwięzłych, podstawowych zmiennych `Lg` w `:root` (z wartościami domyślnymi zapewniającymi niezależny podgląd poszczególnych komponentów); lokalne wartości wizualne używane tylko w jednym komponencie należy zapisywać bezpośrednio w pliku `_.styl` danego komponentu:
  - Hierarchia kolorów: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Kolory akcentujące i informacyjne: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Powierzchnie i nagłówki: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Rytm układu: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Stylizacje przycisków należy ujednolicać poprzez `import '../Btn/_.js'` w JS i ponownie wykorzystywać nazwy klas; zabrania się nadpisywania rozmiarów i tła przycisków w komponentach biznesowych lub pliku `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: przyciski standardowe, główne i ostrzegawcze
  - `.BtnC`: okrągły przycisk narzędziowy typu floating o wymiarach `44x44px` (współdzielony przez `Back`, `I18nBtn` i `SearchBtn`)
  - `.BtnIco`: przycisk z ikoną o wymiarach `32x32px` (automatycznie `flex-shrink: 0`, aby zapobiec ściskaniu i przechodzeniu do nowej linii)
- Tło do debugowania stron lub pojedynczych komponentów należy ujednolicać poprzez `import '../Bg/_.js'` w JS i ponownie wykorzystywać bezszwowe jedwabiste płótno o miękkim blasku; zabrania się kopiowania i wklejania gradientowych tłów.

## 2. Zakres i zapobieganie konfliktom nazw klas

- Wszystkie style należy umieszczać w obrębie własnej klasy nadrzędnej komponentu (np. `.Card`, `.Tab`, `.Box`).
- Zabrania się używania wewnątrz komponentu nazw klas podelementów identycznych z nazwami klas nadrzędnych innych komponentów, aby zapobiec wzajemnemu zakłócaniu stylów podczas składania komponentów:
  - Kontener zawartości okna wyskakującego `Box` powinien używać `.BoxCard`, aby nie kolidować z `.Card` komponentu `Card`
  - Pasek kart `Tab` powinien używać `.TabNav`, aby nie kolidować z `.Nav` komponentu `Nav` (co zapobiega dziedziczeniu `pointer-events: none`)
  - Elementy demonstracyjne w `Scroll` powinny używać `.Item`, aby nie kolidować z `.Card`
- Zabrania się stosowania `@import` między komponentami w plikach `_.styl` lub `demo/_.styl`; zależności stylów należy automatycznie dołączać poprzez `import '../Other/_.js'` w JS.

## 3. Szczegóły projektowania bezszwowego, płynnego szkła

- Eliminacja zagnieżdżanych białych bloków: treść powinna być układana bezpośrednio na płynnym płótnie `Bg`, unikając masywnych białych paneli oraz pełno szerokościowych białych pasków nagłówkowych.
- W menu rozwijanym należy używać niestandardowej, matowej warstwy `.SelMenu` z komponentu [Select](../../../ui/Select/), aby uniknąć bezpośredniego wyświetlania domyślnego czarnego menu `<select>` przeglądarki, które naruszałoby spójność wizualną.
- Wersja mobilna i szczegóły wyrównania:
  - Kontener listy `.CardLi` w wyskakującym oknie wyszukiwania oraz pole wprowadzania na górze `.SearchHead` powinny być wyrównane tak, aby ich lewe i prawe krawędzie nie wykazywały żadnych odchyleń
  - W wersji mobilnej wyskakujące okno wyszukiwania powinno być wyrównane do górnej krawędzi, aby omijać klawiaturę wirtualną; rozmiar czcionki w polu wprowadzania nie powinien być mniejszy niż `16px`, aby zapobiec automatycznemu powiększaniu w iOS
  - Siatka na wąskich ekranach powinna automatycznie przełączać się na pojedynczą kolumnę, zapewniając `scrollWidth <= innerWidth` strony

## 4. Wymagania dotyczące pisania w Stylus, czcionek i zasobów

- W plikach `.styl` zwykłych komponentów oraz katalogu `demo/` zabrania się definiowania `font-family`; globalne czcionki zmienne należy ujednolicać poprzez pole `css:` w [site.nt](../../../site/site.nt) (domyślnie ładowane są czcionki bezszeryfowe `t` oraz monospacowane `c` z pakietu `18s`), a [Bg](../../../ui/Bg/) za pomocą `@layer base` ujednolica globalną czcionkę, dziedziczenie czcionek w elementach formularzy oraz klasę pomocniczą `.Mono` dla tekstu monospacowanego (do wyświetlania lub wprowadzania tekstu monospacowanego należy konsekwentnie dodawać klasę `Mono` lub używać tagów `<code>`/`<pre>`).
- Pisząc standardowe właściwości CSS, nie dodawaj ręcznie prefiksu `-webkit-`; w stylach długość wyrażaj zawsze w `px` (zakazano `rem`, `em`, `pt`, `cm` itp., z wyjątkiem procentów `%` i ograniczeń viewportu `dvh`/`vw`); rozmiary w pikselach staraj się podawać jako liczby całkowite; `bun i` automatycznie zainstaluje hook git `pre-commit`, który przy commitach sprawdza zmienione pliki `.styl`/`.css` i wskazuje niezgodne jednostki.
- W Stylus należy używać jedynie podstawowego wcięcia i zmiennych; zabrania się stosowania niestandardowych funkcji lub złożonych mixinów.
- Ikony strzałki łamanej, znacznika i okrągłego symbolu czyszczenia dostarcza `Lg` — odpowiednio przez `var(--ico-chevron)`, `var(--ico-check)` i `var(--ico-clear)`. Kierunek, rozmiar i kolor dostosuj w CSS. Strzałka domyślnie skierowana jest w prawo; przyciski wstecz i dalej muszą być zgodne z układem RTL.
- Statyczne ikony umieszczaj w `ui/<Comp>/svg/`, ikony do demo w `demo/svg/`. W stylach odwołuj się do plików przez `url('./svg/name.svg')`; kolorowe ikony ładuj przez `background-image`, a ikony zmieniające kolor wraz z tekstem przez `mask-image` i `background-color currentColor`. JS ma tylko przełączać klasy lub parametry geometryczne.

## 5. Kompresja i dystrybucja SVG

- Uruchomienie `bun i` w tym repozytorium automatycznie zainstaluje hook `pre-commit`. Przy commitach SVGO kompresuje jedynie zaaddowane SVG-e, zachowując ID elementów i niezależne ścieżki. Jeśli ten sam plik ma niestagedowane zmiany, hook aktualizuje tylko staging area. SVGO nie jest wykonywany w trybie deweloperskim, przy buildzie ani w runtime przeglądarki.
- Odwołuj się bezpośrednio do plików SVG, bez ręcznego kodowania Base64 ani ucieczek. Narząd buildu koduje grafiki inline jako tekstowe Data URL, uciekając znaki `#` w kolorach, `%` w rozmiarach itp., zachowując `#id` po nazwie pliku.
- `webc dl` zachowuje pliki SVG i ścieżki względne. `webc pub` inlinuje grafiki używane wyłącznie przez pojedynczy komponent do jego stylów. Gdy wiele komponentów odwołuje się do tej samej grafiki, generowany jest współdzielony `svg/<hash>.js`, importowany przez powiązane komponenty.
- Strony online domyślnie inlinują SVG-i o rozmiarze do 4 KiB; większe grafiki są wydawane osobno. Powtarzające się grafiki inline są współdzielone przez zmienne CSS. Aplikacje offline pakują grafiki do `app.js`.
