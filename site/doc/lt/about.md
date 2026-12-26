# Apie WebC

WebC sudaro `@webc.site/*` pagrindinių primityvų paketas ir `ui/` platinami moduliai; laikomasi architektūrinio principo: „SEO tinkamam turiniui taikomas statinis tiesioginis generavimas, o interaktyvumas prijungiamas izoliuotomis salomis su hidratacija“.

## Formulių atvaizdavimo pagal poreikį patikrinimas

Šiame puslapyje yra matematinių formulių, todėl kūrimo ir plėtros serveris automatiškai jas aptiks bei prireikus įterps `site.nt` konfigūracijoje nurodytą matematinių šriftų stilių lentelę (atskirą `18s` `m.css`) ir natyviuosius MathML žymenis; puslapiuose be formulių nebus įkeliami jokie formulės skriptai ar šriftai, todėl nekils papildomos našumo naštos.

Eilutės energijos lygtis $E = mc^2$, keliamosios jėgos formulė $L = \frac{1}{2}\rho v^2 S C_L$ ir Gauso integralas:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Architektūros sluoksniai

| Sluoksnis | Katalogas | Paskirtis |
| :--- | :--- | :--- |
| Pagrindiniai primityvai | `pkg/` | Web DOM primityvai, vertimas kompiliavimo metu, Rsbuild, SSG variklis |
| Platinami moduliai | `ui/` | Stiliaus primityvai, grynojo JS įrankiai, interaktyvūs komponentai, Markdown be reguliariųjų išraiškų ir MathML |
| Svetainių grupės komplektavimas | `site/` | `site.nt` maršrutų taisyklės, Pug karkaso šablonai, lengvos dinaminės salos |
