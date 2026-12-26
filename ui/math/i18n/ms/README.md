# math penukar LaTeX ringan kepada MathML asli dan pemuatan fon mengikut keperluan

Gunakan JS tulen untuk mengkompilasi formula LaTeX kepada MathML asli. Berkongsi logik imbasan aksara, pemadanan kurungan dan pengelakan aksara dengan [Markdown](../../../markdown/i18n/zh/README.md) melalui [scan](../../../scan/i18n/zh/README.md), tanpa kebergantungan parser pihak ketiga.

## Perkara penting untuk integrasi

Panggilan minimum `mathml(tex)` mengembalikan rentetan HTML bagi formula dalam baris. Untuk formula yang menduduki baris tersendiri, hantar `true` sebagai parameter kedua. Di bahagian pelayar, `mathFontEnsure(url)` boleh digunakan untuk memuatkan fon, manakala `mathHeadHtml(url)` menjana kandungan pengepala untuk halaman statik.

## Penggunaan

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Penjanaan tapak statik (SSG) hanya menyuntik tag pengepala mengikut konfigurasi site.nt math.font pada halaman yang mengandungi formula
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Ciri-ciri

- Analisis dan hasilkan ungkapan peringkat teratas satu persatu, sambil mengekalkan kod sumber formula dalam `<annotation encoding="application/x-tex">`
- Mendukung superskrip dan subskrip, pecahan, punca kuasa, matriks, `cases`, `align`, huruf Yunani serta operator kalkulus
- Apabila modul diimport, `18s@0.2.26/m.css` dimuatkan secara dinamik secara automatik. Tapak boleh menindih konfigurasi ini melalui `math.font` dalam `site.nt`. Halaman tanpa formula tidak mengalami sebarang beban tambahan daripada fon atau skrip.

## Parameter dan eksport

- Eksport lalai `mathml(tex, block = false)`: `tex` ialah kod sumber LaTeX, manakala `block` yang bernilai benar akan menambah `display="block"`. Fungsi ini mengembalikan rentetan MathML asli.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: Menyuntik helaian gaya fon dan peraturan persembahan asas ke dalam dokumen. Jika `doc` tidak disediakan, fungsi ini mengembalikan `false`. Suntikan pertama mengembalikan `true`, manakala jika kandungan sedia ada atau helaian gaya yang sama sudah wujud, ia mengembalikan `false`. Penggunaan `css_url` yang berbeza akan mengemas kini alamat pautan sedia ada.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: Menjana rentetan `<link data-webc-math>` dan `<style data-webc-math>` sebaris untuk digunakan dalam pengepala halaman statik.
- Eksport pemalar `MATH_CSS`, `MATH_CSS_URL` dan `MATH_FONT_FAMILY` yang masing-masing menyediakan peraturan persembahan asas, alamat fon lalai dan nama keluarga fon `m`.
