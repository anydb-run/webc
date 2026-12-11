# O WebC

WebC sa skladá z jadrových primitívnych balíkov `@webc.site/*` a distribučných modulov `ui/` a dodržiava architektonickú hranicu „statický priamy výstup obsahu vhodného pre SEO, interaktivita sa hydratuje podľa ostrovčekov“.

## Overenie vykresľovania vzorcov na vyžiadanie

Táto stránka obsahuje matematické vzorce. Konštrukčný a vývojový server ich automaticky rozpozná a podľa potreby vloží písmo Latin Modern Math (`math.woff2`) aj natívne značky MathML; na stránkach bez vzorcov sa nevygeneruje žiadny skript ani nenastane náklad na načítanie písma súvisiaci so vzorcami.

Rovnica energie v bežnom riadku $E = mc^2$ a vzorec vztlaku $L = \frac{1}{2}\rho v^2 S C_L$, ako aj Gaussov integrál:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Vrstvená architektúra

| Vrstva | Adresár | Zodpovednosť |
| :--- | :--- | :--- |
| Základné primitíva | `pkg/` | Primitíva Web DOM, i18n pri kompilácii, Rsbuild, SSG engine |
| Distribučné moduly | `ui/` | Primitíva štýlov, nástroje v čistej JS, interaktívne komponenty, Markdown bez regulárnych výrazov a MathML |
| Zostavovanie sietí stránok | `site/` | Pravidlá smerovania `site.nt`, kostra šablón v Pugu, ľahké dynamické ostrovčeky |
