# math: lekki konwerter LaTeX do natywnego MathML i ładowanie czcionek na żądanie

Kompilator analizy wzorów matematycznych LaTeX i generowania natywnego MathML, zaimplementowany w czystym JS bez zależności. Zawiera osadzoną, samodzielną czcionkę Latin Modern Math w formacie WOFF2 oraz narzędzie do wstrzykiwania na żądanie.

## Użycie

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Wstrzykiwanie @font-face i stylów typograficznych po stronie klienta na żądanie
mathFontEnsure()

// Przy statycznej generacji stron (SSG) tagi nagłówkowe wstrzykiwane są tylko na stronach zawierających wzory
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Funkcje

- Kompilacja leksykalna i AST generuje natywne `<math>`, `semantics` oraz `<annotation encoding="application/x-tex">`
- Obsługuje indeksy górne i dolne, ułamki, pierwiastki, macierze, `cases`, `align`, litery greckie oraz operatory z rachunku różniczkowego i całkowego
- Samodzielna czcionka `font/math.woff2` (Latin Modern Math), dynamicznie ładowana na żądanie wraz z `ui/markdown`; strony bez wzorów nie ponoszą żadnych kosztów czcionek ani skryptów
