# math penukar LaTeX ringan kepada MathML asli dan pemuatan fon mengikut keperluan

Penganalisis formula matematik LaTeX dan pengkompil MathML asli yang dilaksanakan dengan JS tulen tanpa sebarang kebergantungan, disertakan fon Latin Modern Math WOFF2 yang dihoskan sendiri serta alat suntikan mengikut keperluan.

## Penggunaan

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Suntikan @font-face dan gaya tipografi mengikut keperluan pada bahagian klien
mathFontEnsure()

// Untuk penjanaan tapak statik (SSG), hanya suntik tag pengepala pada halaman yang mengandungi formula
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Ciri-ciri

- Kompilasi leksikal dan AST menghasilkan output `<math>`, `semantics` serta `<annotation encoding="application/x-tex">` yang asli
- Mendukung superskrip dan subskrip, pecahan, punca kuasa, matriks, `cases`, `align`, huruf Yunani serta operator kalkulus
- Fon `font/math.woff2` (Latin Modern Math) dihoskan sendiri, dimuatkan secara dinamik mengikut keperluan bersama `ui/markdown`; halaman tanpa formula tiada kos fon atau skrip langsung
