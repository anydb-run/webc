# Mengenai WebC

WebC terdiri daripada pakej primitif teras `@webc.site/*` dan modul boleh edar `ui/`, dengan mengekalkan sempadan seni bina「kandungan boleh SEO dikeluarkan secara statik terus, keupayaan interaktif dihidratkan mengikut pulau terpencil」.

## Pengesahan pemaparan formula mengikut keperluan

Halaman ini mengandungi formula matematik; pelayan pembinaan dan pembangunan akan mengenalinya secara automatik dan menyuntik helaian gaya fon matematik yang dikonfigurasikan dalam `site.nt` (`m.css` berasingan untuk `18s`) serta tag MathML asli mengikut keperluan; halaman yang tidak mengandungi formula tidak akan menghasilkan sebarang skrip formula atau kos pemuatan fon.

Persamaan tenaga dalam baris $E = mc^2$ dan formula daya angkat $L = \frac{1}{2}\rho v^2 S C_L$, serta kamiran Gauss:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Lapisan seni bina

| Lapisan | Direktori | Tanggungjawab |
| :--- | :--- | :--- |
| Primitif lapisan bawah | `pkg/` | Primitif Web DOM, i18n masa kompilasi, Rsbuild, enjin SSG |
| Modul boleh edar | `ui/` | Primitif gaya, alat JS tulen, komponen interaktif, Markdown tanpa regular dan MathML |
| Pemasangan kumpulan laman | `site/` | Peraturan laluan `site.nt`, templat rangka Pug, pulau dinamik ringan |
