# Am WebC

Mae WebC yn cael ei adeiladu o bpecynnau craidd `@webc.site/*` a modwlau dosbarthadwy `ui/`, gan gadw at ffiniau pensaernïol «allgynhyrchu cynnwys sefydlog sy'n addas ar gyfer SEO'n uniongyrchol, a gweithredu rhyngweithiol fel ynysau annibynnol».

## Dilysiad rhaglennu fformiwlâu ar alw

Mae'r dudalen hon yn cynnwys fformiwlâu mathemategol, a bydd y gweinydd adeiladu a datblygu yn adnabod hyn yn awtomatig ac yn mewnblannu, os oes angen, y stail arddull ffontiau mathemategol a gynlluniwyd yn `site.nt` (`m.css` annibynnol `18s`) a thagiau MathML brodorol; ni fydd tudalennau heb fformiwlâu yn achosi unrhyw gost ychwanegol o ran sgriptiau fformiwlâu na llwytho ffontiau.

Hafaliad egni mewn llinell $E = mc^2$ a fformiwla'r grym codi $L = \frac{1}{2}\rho v^2 S C_L$, ynghyd â'r integryn Gauss:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Haenau'r bensaernïaeth

| Haen | Cyfeiriadur | Cyfrifoldeb |
| :--- | :--- | :--- |
| Craidd sylfaenol | `pkg/` | Craidd DOM gwe, i18n ar adeg cyfieithu, Rsbuild, a'r peiriant SSG |
| Modwlau dosbarthadwy | `ui/` | Craidd arddulliau, offer JS pur, cydrannau rhyngweithiol, Markdown heb ddefnyddio regex a MathML |
| Casglu rhwydwaith safleoedd | `site/` | Rheolau llywio `site.nt`, templedi craidd Pug, ac ynysau dynamig ysgafn |
