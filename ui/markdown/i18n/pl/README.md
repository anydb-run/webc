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
- Obsługuje Frontmatter, tabele GFM, pola wyboru zadań, bloki cytowań GitHub Alert oraz spis treści (TOC) z kotwicami nagłówków
- Wbudowany izomorficzny filtr XSS oparty na maszynie stanów (blokuje `javascript:`, `vbscript:`, nieobrazowe `data:` oraz niebezpieczne tagi i zdarzenia)
- Automatycznie rozróżnia ceny `$100` od wzorów w tekście `$E=mc^2$` / `$$...$$`; dynamicznie importuje `../math/_.js` na żądanie
