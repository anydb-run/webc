# Apie WebC

WebC sudaro `@webc.site/*` pagrindinių primityvų paketas ir `ui/` platinami moduliai; laikomasi architektūrinio principo: „SEO tinkamam turiniui taikomas statinis tiesioginis generavimas, o interaktyvumas prijungiamas izoliuotomis salomis su hidratacija“.

## Formulių atvaizdavimo pagal poreikį patikrinimas

Šiame puslapyje yra matematinių formulių – kūrimo ir vystymo serveris jas automatiškai atpažįsta ir pagal poreikį įterpia „Latin Modern Math“ šriftą (`math.woff2`) bei natyviuosius MathML žymenus; puslapiuose be formulių nebus įkeliami jokie formulių skriptai ar šriftai.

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
