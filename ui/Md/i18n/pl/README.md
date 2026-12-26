# Lekki, bezpieczny komponent renderowania Markdown

Renderuje tekst Markdown do bezszwowych węzłów układu na płótnie, filtruje niebezpieczne protokoły linków i osadza bloki kodu `Code` z przyciskiem kopiowania.

## Kluczowe punkty integracji

Wystarczy przekazać kontener i tekst Markdown, aby wyświetlić treść główną; bloki kodu oraz przycisk kopiowania są montowane przez komponent. Jeśli strona wywołująca wygenerowała już statyczne HTML, należy użyć `mdHydrate(root)`, aby przejąć bloki kodu i uniknąć ponownego renderowania treści.

## Przykład użycia

```js
const [setMd, unmount] = Md(host, '# Tytuł\n\nTreść główna')
```

Tekst kodu jest wyświetlany natychmiast. W przypadku napotkania bloku kodu ładowane są komponenty `Code` i `Copy`, a w czasie oczekiwania w prawym górnym rogu wyświetlany jest mały napis `Load`. W przypadku niepowodzenia ładowania nadal można ręcznie zaznaczyć tekst. Opcje renderowania można utworzyć za pomocą `mdOptions()` z [markdown](https://webc.site/zh/ui/markdown) i przekazać je jako czwarty parametr. Aby zaktualizować treść, wywołaj `setMd(next_md, next_opt)`; podczas odinstalowywania wywołaj `unmount()`.

## Parametry i eksporty

- Eksport domyślny `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` montuje kontener dokumentu i zwraca `[setMd, unmount]`. `setMd(next_md, next_opt)` zastępuje treść główną oraz opcje.
- `codeMount(host, code, lang)` umożliwia dostosowanie bloków kodu. `host` to węzeł zastępczy bloku kodu, `code` to tekst kodu, a `lang` to identyfikator języka fence. Drugi element wartości zwracanej służy jako funkcja odinstalowująca. W przypadku pominięcia używane są wbudowany komponent `Code` i przycisk kopiowania.
- `opt` akceptuje opcje renderowania z [markdown](https://webc.site/zh/ui/markdown), w tym `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` oraz `font_url`.
- Opcjonalna funkcja zwrotna `onTitle(title)` jest synchronicznie wywoływana przy pierwszym renderowaniu oraz przy każdej zmianie treści głównej, otrzymując nagłówek poziomu pierwszego z pierwszej linii. W przypadku braku nagłówka otrzymywany jest pusty ciąg znaków. Można ją bezpośrednio wykorzystać do aktualizacji tytułu wyskakującego okna.
- Jeśli potrzebne jest jedynie odczytanie nagłówka i metadanych, zaimportuj `mdBrief` z `@webc.site/ui/markdown.js`, co pozwoli uniknąć ładowania stylów komponentu.
- Eksport nazwany `mdSplit(md_text = '')` wyodrębnia pierwszy nagłówek zaczynający się od `# ` jako skrót i zwraca `[brief, body, meta]`.
- Eksport nazwany `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` renderuje treść bezpośrednio do określonego węzła i zwraca funkcję czyszczącą.
- Nazwij i wyeksportuj `mdHydrate(root)`: automatycznie opakowuje bloki kodu `pre.MdCode` renderowane statycznie w kontenerze i montuje przycisk kopiowania `Copy`, zwracając funkcję odinstalowującą
