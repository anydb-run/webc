# Maidir le WebC

Tá WebC comhdhéanta de phacáistí bunphrimití `@webc.site/*` agus de mhodúil in-dáileadh `ui/`, agus leanann sé teorainneacha ailtireachta «aschur statach díreach do chuid in-SEO, hidráitiú cumais idirghníomhaíochta mar oileáin» go docht.

## Fíorú asraithe foirmlí de réir mar is gá

Tá foirmlí matamaiticiúla san leathanach seo; aithníonn freastalaí tógála agus forbartha iad go huathoibríoch agus cuirfidh siad foinsí Latin Modern Math (`math.woff2`) agus taganna MathML dúchasacha isteach de réir mar is gá; ní dhéanfaidh leathanaigh gan fhoirmlí aon chostas a bhaineann le scripty fóirmlí ná le luchtú fhoinsí a chruthú.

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
