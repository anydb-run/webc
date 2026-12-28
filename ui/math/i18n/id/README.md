# math konversi ringan LaTeX ke MathML asli dan pemuatan font sesuai kebutuhan

Gunakan JS murni untuk mengompilasi rumus LaTeX menjadi MathML asli. Berbagi logika pemindaian karakter, pencocokan tanda kurung, dan penghindaran dari [scan](../../../scan/i18n/zh/README.md) dengan [Markdown](../../../markdown/i18n/zh/README.md), tanpa dependensi parser pihak ketiga.

## Poin integrasi

Panggilan minimal `mathml(tex)` mengembalikan string HTML untuk rumus dalam baris. Jika perlu menempati satu baris penuh, kirimkan `true` sebagai parameter kedua. Di sisi peramban, gunakan `mathFontEnsure(url)` untuk memuat font, sedangkan untuk halaman statis, gunakan `mathHeadHtml(url)` untuk menghasilkan konten bagian kepala.

## Penggunaan

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Untuk pembuatan situs statis (SSG), tag bagian kepala hanya disuntikkan ke halaman yang berisi rumus sesuai konfigurasi site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Fitur

- Analisis dan hasilkan ekspresi tingkat atas satu per satu, dengan mempertahankan kode sumber rumus di dalam `<annotation encoding="application/x-tex">`
- Mendukung superskrip dan subskrip, pecahan, akar, matriks, `cases`, `align`, huruf Yunani, serta operator kalkulus
- Saat modul diimpor, `18s@0.2.26/m.css` dimuat secara dinamis; situs dapat menimpa konfigurasi melalui `math.font` di `site.nt`, dan halaman tanpa rumus tidak memuat font maupun skrip apa pun

## Parameter dan ekspor

- Ekspor default `mathml(tex, block = false)`: `tex` adalah kode sumber LaTeX; jika `block` bernilai benar, atribut `display="block"` ditambahkan, dan fungsi mengembalikan string MathML asli.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: Menyuntikkan lembar gaya font dan aturan tata letak dasar ke dokumen; jika `doc` tidak disediakan, fungsi mengembalikan `false`. Suntikan pertama kali mengembalikan `true`; jika sudah ada atau konten lembar gayanya sama, fungsi mengembalikan `false`. Memberikan `css_url` yang berbeda akan memperbarui alamat tautan yang sudah ada.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: Menghasilkan string `<link data-webc-math>` dan `<style data-webc-math>` inline untuk bagian kepala halaman statis.
- Mengekspor konstanta `MATH_CSS`, `MATH_CSS_URL`, dan `MATH_FONT_FAMILY` yang masing-masing menyediakan aturan tata letak dasar, alamat font default, dan nama rumpun font `m`.
