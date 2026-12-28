# math: lekki konwerter LaTeX do natywnego MathML i ładowanie czcionek na żądanie

Kompiluje formuły LaTeX do natywnego MathML za pomocą czystego JS. Współdzieli logikę skanowania znaków, dopasowywania nawiasów i ucieczek z [Markdown](../../../markdown/i18n/zh/README.md) oraz [scan](../../../scan/i18n/zh/README.md), bez zależności od zewnętrznych parserów.

## Kluczowe punkty integracji

Minimalne wywołanie `mathml(tex)` zwraca ciąg HTML z formułą wewnątrztekstową. Aby formuła zajmowała osobny wiersz, przekaż `true` jako drugi parametr. W przeglądarce można użyć `mathFontEnsure(url)` do załadowania czcionki, a w statycznych stronach — `mathHeadHtml(url)` do wygenerowania zawartości nagłówka.

## Użycie

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// W generowaniu statycznych stron (SSG) znaczniki nagłówka są wstrzykiwane tylko na stronach zawierających formuły, zgodnie z konfiguracją site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Funkcje

- Analizuje i wypisuje wyrażenia najwyższego poziomu jedno po drugim, zachowując kod źródłowy formuły wewnątrz `<annotation encoding="application/x-tex">`
- Obsługuje indeksy górne i dolne, ułamki, pierwiastki, macierze, `cases`, `align`, litery greckie oraz operatory z rachunku różniczkowego i całkowego
- Przy imporcie modułu automatycznie ładuje dynamicznie `18s@0.2.26/m.css`; strona może nadpisać tę konfigurację za pomocą `math.font` w `site.nt`; strony bez formuł nie ponoszą żadnych kosztów czcionek ani skryptów

## Parametry i eksporty

- Domyślnie eksportowana funkcja `mathml(tex, block = false)`: `tex` to kod źródłowy LaTeX, a gdy `block` ma wartość true, dodawany jest atrybut `display="block"`; zwraca ciąg znaków z natywnym MathML.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: wstrzykuje do dokumentu arkusz stylów czcionki oraz podstawowe reguły typograficzne. Gdy `doc` jest pominięte, zwraca `false`. Pierwsze wstrzyknięcie zwraca `true`; gdy styl już istnieje lub ma identyczną zawartość, zwraca `false`. Przekazanie innego `css_url` aktualizuje adres istniejącego linku.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: generuje dla nagłówka statycznej strony ciągi znaków `<link data-webc-math>` oraz wstawianego wewnątrz `<style data-webc-math>`.
- Eksportowane stałe `MATH_CSS`, `MATH_CSS_URL` oraz `MATH_FONT_FAMILY` odpowiednio dostarczają podstawowe reguły typograficzne, domyślny adres czcionki oraz nazwę rodziny czcionek `m`.
