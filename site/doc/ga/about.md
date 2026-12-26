# Maidir le WebC

Tá WebC comhdhéanta de phacáistí bunphrimití `@webc.site/*` agus de mhodúil in-dáileadh `ui/`, agus leanann sé teorainneacha ailtireachta «aschur statach díreach do chuid in-SEO, hidráitiú cumais idirghníomhaíochta mar oileáin» go docht.

## Fíorú asraithe foirmlí de réir mar is gá

Tá foirmlí matamaitice ar an leathanach seo; aithníonn an freastalaí tógála agus forbartha iad go huathoibríoch agus cuirfidh sé isteach, de réir mar is gá, an stílephictiúr matamaitice atá socraithe in `site.nt` (`m.css` neamhspleách `18s`) agus na clibe MathML dúchasacha; ní dhéanfaidh leathanaigh gan fhoirmlí aon chostas a bhaineann le scriptí matamaitice ná le luchtú clónna a chruthú.

An chothromóid fuinnimh inlíne $E = mc^2$ agus foirmle an fhorsa aerloigh $L = \frac{1}{2}\rho v^2 S C_L$, chomh maith le hioncam Gauss:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Sraitheanna na hailtireachta

| Sraith | Comhadlann | Freagracht |
| :--- | :--- | :--- |
| Bunphrimití | `pkg/` | Primití Web DOM, i18n ag tréimhse na compaillithe, Rsbuild, inneall SSG |
| Modúil in-dáileadh | `ui/` | Primití stíle, uirlisí JS glan, comhpháirteanna idirghníomhaíochta, Markdown gan aon riail rialta agus MathML |
| Comhtháthú grúpa suíomhanna | `site/` | Rialacha rúitín `site.nt`, teimpléid cnámhaidhme Pug, oileáin dinimiciúla éadroma |
