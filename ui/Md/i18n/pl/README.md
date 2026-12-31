# Lekki, bezpieczny komponent renderowania Markdown

Renderuje tekst Markdown do bezszwowych węzłów układu na płótnie, filtruje niebezpieczne protokoły linków i osadza bloki kodu `Code` z przyciskiem kopiowania.

## Kluczowe punkty integracji

Wystarczy przekazać kontener i tekst Markdown, aby wyświetlić treść główną; bloki kodu oraz przycisk kopiowania są montowane przez komponent. Jeśli strona wywołująca wygenerowała już statyczne HTML, należy użyć `mdHydrate(root)`, aby przejąć bloki kodu i uniknąć ponownego renderowania treści.

## Przykład użycia

```js
const [setMd, unmount] = Md(host, '# Tytuł\n\nTreść główna')
```

Tekst kodu jest wyświetlany natychmiast. W przypadku napotkania bloku kodu ładowane są komponenty `Code` i `Copy`, a w czasie oczekiwania w prawym górnym rogu wyświetlany jest mały napis `Load`. W przypadku niepowodzenia ładowania nadal można ręcznie zaznaczyć tekst. Opcje renderowania można utworzyć za pomocą `mdOptions()` z [markdown](https://webc.site/zh/ui/markdown) i przekazać je jako czwarty parametr. Aby zaktualizować treść, wywołaj `setMd(next_md, next_opt)`; podczas odinstalowywania wywołaj `unmount()`.

## Wiele diagramów przepływu w tym samym dokumencie

Każdy diagram należy zapisać w osobnym bloku kodu `mermaid`. Pierwszy diagram uruchamia pobieranie renderera, a pozostałe diagramy współdzielą to samo ładowanie. W trakcie oczekiwania w miejscu każdego diagramu wyświetlany jest komunikat [Load](../Load/). Artykuły bez diagramów przepływu nie pobierają renderera.

Na przykład poniższe dwa diagramy mogą używać tych samych numerów węzłów, nie wpływając na siebie nawzajem.

```mermaid
flowchart LR
  A[Edytuj artykuł] ==>|Zapisz| B[Wygeneruj stronę]
```

```mermaid
graph LR
  A[Otwórz stronę] ==>|Ładuj na żądanie| B[Wyświetl diagram przepływu]
```

Jeżeli ładowanie modułu nie powiedzie się, typ diagramu nie jest obsługiwany lub diagram nie zawiera węzłów, zachowuje się odpowiedni kod źródłowy. Po zaktualizowaniu treści lub odinstalowaniu komponentu poprzednie zadania ładowania nie nadpisują nowej zawartości.

## Parametry i eksporty

- Eksport domyślny `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` montuje kontener dokumentu i zwraca `[setMd, unmount]`. `setMd(next_md, next_opt)` zastępuje treść główną oraz opcje.
- `codeMount(host, code, lang)` pozwala dostosować bloki kodu. `host` jest węzłem zastępczym bloku kodu, `code` jest tekstem kodu, a `lang` jest identyfikatorem języka płotki. Drugi element wartości zwracanej jest funkcją odinstalowującą. Przekazanie tego wywołania zwrotnego przejmie wszystkie bloki kodu, w tym diagramy przepływu.
- `opt` akceptuje opcje renderowania z [markdown](https://webc.site/zh/ui/markdown), w tym `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` oraz `font_url`.
- Opcjonalna funkcja zwrotna `onTitle(title)` jest synchronicznie wywoływana przy pierwszym renderowaniu oraz przy każdej zmianie treści głównej, otrzymując nagłówek poziomu pierwszego z pierwszej linii. W przypadku braku nagłówka otrzymywany jest pusty ciąg znaków. Można ją bezpośrednio wykorzystać do aktualizacji tytułu wyskakującego okna.
- Jeśli potrzebne jest jedynie odczytanie nagłówka i metadanych, zaimportuj `mdBrief` z `@webc.site/ui/markdown.js`, co pozwoli uniknąć ładowania stylów komponentu.
- Eksport nazwany `mdSplit(md_text = '')` wyodrębnia pierwszy nagłówek zaczynający się od `# ` jako skrót i zwraca `[brief, body, meta]`.
- Eksport nazwany `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` renderuje treść bezpośrednio do określonego węzła i zwraca funkcję czyszczącą.
- Nazwany eksport `mdHydrate(root)`: ładuje renderer i przycisk kopiowania odpowiednio dla diagramów przepływu oraz zwykłych bloków kodu na statycznych stronach. Zwrócona funkcja odinstalowująca przywraca oryginalne węzły.
