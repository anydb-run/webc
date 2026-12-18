# Markdown – zero-regex parser oparty na maszynie stanów

Parser CommonMark / GFM / Frontmatter / Math Markdown i kompilator HTML zaimplementowany w czystym JS jako maszyna stanów. Kluczowy kod parsujący nie zawiera żadnych wyrażeń regularnych. Posiada wbudowany izomorficzny filtr bezpieczeństwa HTML i dynamicznie importuje `ui/math` do renderowania wzorów matematycznych na żądanie.

## Użycie

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Renderowanie asynchroniczne: moduł ui/math oraz czcionki WOFF2 są ładowane dynamicznie wyłącznie po wykryciu wzorów matematycznych
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Parsowanie i renderowanie synchroniczne
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Funkcje

- Czysta maszyna stanów oparta na znakach, bez wyrażeń regularnych; kompatybilna z przeglądarkami, Node i Bun
- Obsługa Frontmatter (rozpoznawane są tylko `tag`, `date`, `author`, `publish` — wszystkie można pominąć; `tag: #a #b` lub forma listy; strony z `publish: false` są pomijane podczas budowania, a jako tytuł brany jest tylko pierwszy nagłówek H1), tabele GFM, pola wyboru zadań, bloki cytowań GitHub Alert oraz kotwice nagłówków w spisie treści
- Wbudowany izomorficzny filtr XSS oparty na maszynie stanów (blokuje `javascript:`, `vbscript:`, nieobrazowe `data:` oraz niebezpieczne tagi i zdarzenia)
- Automatycznie rozróżnia ceny `$100` od wzorów w tekście `$E=mc^2$` / `$$...$$`; dynamicznie importuje `../math/_.js` na żądanie
