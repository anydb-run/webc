# Markdown – zero-regex parser oparty na maszynie stanów

Parser CommonMark / GFM / Frontmatter / Math Markdown i kompilator HTML zaimplementowany w czystym JS jako maszyna stanów. Kluczowy kod parsujący nie zawiera żadnych wyrażeń regularnych. Posiada wbudowany izomorficzny filtr bezpieczeństwa HTML i dynamicznie importuje `ui/math` do renderowania wzorów matematycznych na żądanie.

## Użycie

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` i `toHtml(md_text, opt)` współdzielą opcje renderowania. Każde wywołanie `mdOptions()` tworzy niezależną instancję.

- `setBreaks`, `setStripH1`, `setHeadingIds` i `setExtBlank` odpowiednio kontrolują: łamanie wierszy, usuwanie nagłówków poziomu 1, generowanie identyfikatorów nagłówków oraz otwieranie linków zewnętrznych w nowym oknie.
- `setPrefix(href_prefix, src_prefix = '')` ustawia w jednym wywołaniu prefiksy dla linków i zasobów; gdy prefiks zasobów jest pusty, ponownie używany jest prefiks linków.
- `setHrefResolve(resolve)` ustawia niestandardową funkcję rozwiązywania linków o sygnaturze `resolve(raw, is_img)`, gdzie `is_img` rozróżnia adresy obrazów. Zwrócony niepusty ciąg znaków ma pierwszeństwo; w przypadku wartości pustej stosuje się spadek do połączenia z prefiksem.
- `setMathRender(render)` wstrzykuje funkcję renderowania wzorów o sygnaturze `render(tex, display)`; gdy `display` jest prawdą, renderowany jest wzór blokowy. Po pominięciu zwracany jest domyślny MathML.
- `setMathFont(url)` określa arkusz stylów czcionki ładowany podczas renderowania asynchronicznego; pusty ciąg znaków wyłącza ładowanie.
- `parse(md_text = '')` zwraca blokowe drzewo AST, `meta` oraz `has_math`. `mdBrief(md_text = '')` zwraca `[title, body, meta]`. `render(md_text = '', opt?)` i `toHtml(md_text = '', opt?)` zwracają `{ html, title, desc, toc_li, meta, has_math }`.

## Funkcje

- Czysta maszyna stanów oparta na znakach, bez wyrażeń regularnych; kompatybilna z przeglądarkami, Node i Bun
- Obsługa Frontmatter (rozpoznawane są wyłącznie pola `tag`, `date`, `author` i `publish`; wszystkie są opcjonalne; `tag` obsługuje zapis `#a #b` lub formę listy; strony oznaczone jako `publish: false` są w trybie deweloperskim podglądane jako szkic, a w budowie wydawniczej pomijane; tytuł pobierany jest wyłącznie z pierwszego nagłówka H1), tabele GFM, kontrolki zadań, bloki cytatu GitHub Alert, spis treści TOC ze kotwicami nagłówków
- Wbudowany izomorficzny filtr XSS oparty na maszynie stanów (blokuje `javascript:`, `vbscript:`, nieobrazowe `data:` oraz niebezpieczne tagi i zdarzenia)
- Automatycznie rozróżnia ceny `$100` od wzorów w tekście `$E=mc^2$` / `$$...$$`; dynamicznie importuje `../math/_.js` na żądanie
