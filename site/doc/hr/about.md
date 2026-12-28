# O WebC-u

WebC se sastoji od paketa temeljnih primitiva `@webc.site/*` i distribuirivih modula `ui/`, uz strogo poštivanje arhitektonske granice: „statički izravni izlazak SEO-sadržaja, interaktivnost hidrirana po izoliranim otocima".

## Validacija renderiranja formula po potrebi

Ova stranica sadržava matematičke formule, a poslužitelj za izgradnju i razvoj automatski ih prepoznaje te po potrebi ubrizgava tablicu stilova matematičkih fontova iz konfiguracije `site.nt` (samostalni `m.css` za `18s`) i izvorne MathML oznake; stranice bez formula neće učitavati nikakve skripte ni fontove povezane s formulama.

Jednadžba energije u retku $E = mc^2$, formula uzgona $L = \frac{1}{2}\rho v^2 S C_L$ te Gaussov integral:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Slojevi arhitekture

| Razina | Direktorij | Odgovornost |
| :--- | :--- | :--- |
| Temeljne primitive | `pkg/` | Web DOM primitive, i18n u vrijeme kompilacije, Rsbuild, SSG mehanizam |
| Distribuirivi moduli | `ui/` | Stilske primitive, alati isključivo u JS-u, interaktivne komponente, Markdown bez regularnih izraza i MathML |
| Sklapanje mreže stranica | `site/` | Pravila usmjeravanja `site.nt`, Pug predlošci okvira, lagani dinamički otoci |
