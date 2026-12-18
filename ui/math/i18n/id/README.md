# math konversi ringan LaTeX ke MathML asli dan pemuatan font sesuai kebutuhan

Penganalisis rumus matematika LaTeX dan kompiler MathML asli yang diimplementasikan dengan JS murni tanpa dependensi, dilengkapi font Latin Modern Math WOFF2 yang dihosting sendiri serta alat penyuntikan sesuai kebutuhan.

## Penggunaan

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Suntikkan @font-face dan gaya tata letak di sisi klien sesuai kebutuhan
mathFontEnsure()

// Untuk pembuatan situs statis (SSG), suntikkan tag header hanya pada halaman yang berisi rumus
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Fitur

- Kompilasi leksikal dan AST menghasilkan `<math>`, `semantics`, serta `<annotation encoding="application/x-tex">` asli
- Mendukung superskrip dan subskrip, pecahan, akar, matriks, `cases`, `align`, huruf Yunani, serta operator kalkulus
- Font `font/math.woff2`（Latin Modern Math）yang dihosting sendiri, dimuat secara dinamis sesuai kebutuhan bersama `ui/markdown`; halaman tanpa rumus tidak memerlukan font maupun skrip tambahan
