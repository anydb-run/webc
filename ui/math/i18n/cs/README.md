# math: lehký převod LaTeXu do nativního MathML a dynamické načítání fontů na vyžádání

Pomocí čistého JS kompiluje vzorce LaTeX do nativního MathML. Společně s [Markdown](../../../markdown/i18n/zh/README.md) sdílí logiku skenování znaků, párování závorek a escapování z [scan](../../../scan/i18n/zh/README.md); bez závislosti na třetích stranách pro analyzování.

## Klíčové body integrace

Minimální volání `mathml(tex)` vrátí HTML řetězec pro inline vzorec. Pokud má vzorec obsadit celý řádek, předejte jako druhý parametr `true`. Na straně prohlížeče lze použít `mathFontEnsure(url)` k načtení písma; pro statické stránky použijte `mathHeadHtml(url)` k vygenerování obsahu hlavičky.

## Použití

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Při generování statických webů (SSG) se hlavičkové štítky vloží pouze na stránkách s formulami podle konfigurace site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Vlastnosti

- Analyzuje a vyperuje jednotlivé výrazy na nejvyšší úrovni a v `<annotation encoding="application/x-tex">` zachovává zdrojový kód vzorce.
- Podpora horních a dolních indexů, zlomků, odmocnin, matic, `cases`, `align`, řeckých písmen a operátorů matematické analýzy
- Při importu modulu se automaticky dynamicky načte `18s@0.2.26/m.css`. Web může konfiguraci přepsat přes `math.font` v `site.nt`; stránky bez formulí nemají žádnou zátěž v podobě písma ani skriptů.

## Parametry a exporty

- Výchozí export `mathml(tex, block = false)`: `tex` je zdrojový kód LaTeXu; pokud je `block` pravdivé, přidá se `display="block"`. Vrací řetězec nativního MathML.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: Vloží do dokumentu tabulku stylů písma a základní sazební pravidla. Pokud `doc` chybí, vrátí `false`. Při prvním vložení vrátí `true`; pokud již existuje nebo je použit stejný obsah, vrátí `false`. Předání jiného `css_url` aktualizuje adresu již existujícího odkazu.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: Vygeneruje řetězce `<link data-webc-math>` a vnitřního `<style data-webc-math>` pro hlavičku statické stránky.
- Exportovány jsou konstanty `MATH_CSS`, `MATH_CSS_URL` a `MATH_FONT_FAMILY`, které poskytují základní sazební pravidla, výchozí adresu písma a název rodiny písma `m`.
