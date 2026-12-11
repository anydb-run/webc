# Wytyczne dotyczące stylowania i projektowania bezszwowego

W oparciu o tokeny projektowe [Lg](../../ui/Lg/), bezszwowe płótno [Bg](../../ui/Bg/) oraz system przycisków [Btn](../../ui/Btn/), należy zachowywać prostotę i wielokrotne wykorzystanie stylów, nie powtarzając ręcznie gradientów i wymiarów.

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
- W menu rozwijanym należy używać niestandardowej, matowej warstwy `.SelMenu` z komponentu [Select](../../ui/Select/), aby uniknąć bezpośredniego wyświetlania domyślnego czarnego menu `<select>` przeglądarki, które naruszałoby spójność wizualną.
- Wersja mobilna i szczegóły wyrównania:
  - Kontener listy `.CardLi` w wyskakującym oknie wyszukiwania oraz pole wprowadzania na górze `.SearchHead` powinny być wyrównane tak, aby ich lewe i prawe krawędzie nie wykazywały żadnych odchyleń
  - W wersji mobilnej wyskakujące okno wyszukiwania powinno być wyrównane do górnej krawędzi, aby omijać klawiaturę wirtualną; rozmiar czcionki w polu wprowadzania nie powinien być mniejszy niż `16px`, aby zapobiec automatycznemu powiększaniu w iOS
  - Siatka na wąskich ekranach powinna automatycznie przełączać się na pojedynczą kolumnę, zapewniając `scrollWidth <= innerWidth` strony

## 4. Wymagania dotyczące pisania w Stylus, czcionek i zasobów

- W plikach `.styl` zwykłych komponentów oraz katalogu `demo/` zabrania się definiowania `font-family`; globalne czcionki zmienne należy ujednolicać poprzez pole `css:` w [site.nt](../../site/site.nt) (domyślnie ładowane są czcionki bezszeryfowe `t` oraz monospacowane `c` z pakietu `18s`), a [Bg](../../ui/Bg/) za pomocą `@layer base` ujednolica globalną czcionkę, dziedziczenie czcionek w elementach formularzy oraz klasę pomocniczą `.Mono` dla tekstu monospacowanego (do wyświetlania lub wprowadzania tekstu monospacowanego należy konsekwentnie dodawać klasę `Mono` lub używać tagów `<code>`/`<pre>`).
- Należy pisać standardowe właściwości CSS, bez ręcznego dodawania prefiksów `-webkit-`; wymiary w pikselach powinny być w miarę możliwości podawane jako liczby całkowite z jednostką `px`.
- W Stylus należy używać jedynie podstawowego wcięcia i zmiennych; zabrania się stosowania niestandardowych funkcji lub złożonych mixinów.
- Ikony komponentów należy umieszczać w `ui/<Comp>/svg/` i odwoływać się do nich w pliku `_.styl` za pomocą ścieżki względnej `./svg/xxx.svg`; polecenia `webc dl` i `webc pub` automatycznie przeskanują, wstawią inline lub wyodręcznią i deduplikują zasoby.
