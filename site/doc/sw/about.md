# Kuhusu WebC

WebC inajengwa na kifurushi cha msingi cha `@webc.site/*` na moduli zinazoweza kugawanywa za `ui/`, ikidumuisha mipaka ya usanifu ya "maudhui ya SEO yametolewa kwa njia ya jadi, uwezo wa mwingiliano ukijengwa kama visiwa vinavyounganishwa".

## Uthibitishaji wa Uchoraji wa Fomula Kulingana na Hitaji

Ukurasa huu una fomula za kihisabati; seva ya ujenzi na ya maendeleo zitautambua kiotomatiki na kuingiza fonti ya Latin Modern Math (`math.woff2`) na lebo asili za MathML kulingana na hitaji; kurasa zisizo na fomula hatauzalisha skripti yoyote ya fomula wala gharama ya kupakia fonti.

Mlinganyo wa nishati mstari $E = mc^2$ na fomula ya nguvu ya kuinua $L = \frac{1}{2}\rho v^2 S C_L$, pamoja na integrali ya Gauss:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Tabaka za Usanifu

| Tabaka | Imara | Jukumu |
| :--- | :--- | :--- |
| Fomula za msingi | `pkg/` | Fomula za msingi za Web DOM, i18n ya wakati wa utungaji, Rsbuild, injini ya SSG |
| Moduli zinazoweza kugawanywa | `ui/` | Fomula za msingi za mitindo, zana za JS tupu, vipengele vya mwingiliano, Markdown isiyo na regulari na MathML |
| Kikundi cha tovuti | `site/` | Kanuni za njia za `site.nt`, mifumo ya msingi ya Pug, visiwa vidogo vinachobadilika |
