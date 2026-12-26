# Mu WebC

Tha WebC air a dhèanamh suas de phacaidean prìomhachasan bunaiteach `@webc.site/*` agus modalan so-riochdachaidh `ui/`, agus cumaidh e ri crìochan ailtireachd a tha a’ toirt air «stàtadh dìreach susbaint a ghabhas SEO, uidheadhadh eadar-ghnìomhachd a rèir eileanan».

## Dearbhadh air reandaradh foirmlean a rèir feum

Tha foirmlean matamataigeach air an duilleag seo; nì an frithealaiche togail is leasachaidh iomradh orra gu fèin-obrachail agus cuiridh e a-steach, mar a dh’fheumar, an stoidhle foirmle-matha à `site.nt` (`m.css` fa leth `18s`) agus na tagaichean MathML thùsail; cha tèid sgriobt no foirmle sam bith a luchdadh air duilleagan gun fhoirmlean, agus mar sin cha tèid cosgais sam bith a thoirt airson na foirmlean no na cruthan-clò.

An co-aontar lùtha taobh a-staigh loidhne $E = mc^2$ agus foirmle an t-sèimh $L = \frac{1}{2}\rho v^2 S C_L$, a bharrachd air amalachadh Gauss:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Sgaradh ailtireachd

| Ìre | Dàraidh | Dleastanas |
| :--- | :--- | :--- |
| Prìomhachasan bun-ìre | `pkg/` | Prìomhachasan Web DOM, i18n aig àm co-dhèanamh, Rsbuild, einnsean SSG |
| Modalan so-riochdachaidh | `ui/` | Prìomhachasan stoidhle, innealan JS glan, co-phàirtean eadar-ghnìomhach, Markdown gun rèiteachadh agus MathML |
| Cruinneachadh lìonra làraichean | `site/` | Riaghailtean rianachd `site.nt`, teampaidean structair Pug, eileanan beaga dinimigeach |
