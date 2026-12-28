# Tentang WebC

WebC terdiri dari paket primitif inti `@webc.site/*` dan modul yang dapat didistribusikan `ui/`, serta berpegang pada batasan arsitektur "konten yang dapat di-SEO diekspor langsung secara statis, kemampuan interaktif dihidrasi secara terisolasi".

## Verifikasi perenderan rumus sesuai kebutuhan

Halaman ini berisi rumus matematika. Server build dan pengembangan akan secara otomatis mendeteksi dan menyuntikkan stylesheet gaya font matematika yang dikonfigurasi di `site.nt` (`m.css` terpisah untuk `18s`) serta tag MathML asli sesuai kebutuhan; halaman yang tidak berisi rumus tidak akan menghasilkan beban pemuatan skrip atau font rumus apa pun.

Persamaan energi dalam baris $E = mc^2$ dan rumus gaya angkat $L = \frac{1}{2}\rho v^2 S C_L$, serta integral Gauss:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Lapisan arsitektur

| Lapisan | Direktori | Tanggung jawab |
| :--- | :--- | :--- |
| Primitif tingkat dasar | `pkg/` | Primitif Web DOM, i18n saat kompilasi, Rsbuild, mesin SSG |
| Modul yang dapat didistribusikan | `ui/` | Primitif gaya, utilitas JS murni, komponen interaktif, Markdown tanpa regex dan MathML |
| Perakitan jaringan situs | `site/` | Aturan perutean `site.nt`, templat kerangka Pug, pulau dinamis ringan |
