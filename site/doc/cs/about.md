# O WebC

WebC se skládá z balíků základních primitiv `@webc.site/*` a distribuovatelných modulů `ui/` a dodržuje architektonickou hranici „statický výstup obsahu pro SEO a hydratace interaktivity na úrovni ostrovů".

## Ověření vykreslování vzorců podle potřeby

Tato stránka obsahuje matematické vzorce. Server pro sestavování a vývoj automaticky rozpozná a podle potřeby vloží tabulku stylů matematických písem z konfigurace `site.nt` (samostatný soubor `m.css` pro `18s`) a nativní značky MathML; stránky bez vzorců nebudou generovat žádné skripty pro vzorce ani způsobí zátěž spojenou s načítáním písem.

Inline energetická rovnice $E = mc^2$ a vzorec pro vztlak $L = \frac{1}{2}\rho v^2 S C_L$, stejně jako Gaussov integrál:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Vrstlení architektury

| Vrstva | Adresář | Odpovědnost |
| :--- | :--- | :--- |
| Základní primitiva | `pkg/` | Primitiva pro Web DOM, i18n v době kompilace, Rsbuild, SSG engine |
| Distribuovatelné moduly | `ui/` | Stylová primitiva, čistě JS nástroje, interaktivní komponenty, Markdown bez regulárních výrazů a MathML |
| Sestavování sítě webů | `site/` | Pravidla směrování `site.nt`, šablony kostry v Pug, lehké dynamické ostrovy |
