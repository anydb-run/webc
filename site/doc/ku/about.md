# Derbarê WebC de

WebC ji pakêtên bingehîn ên `@webc.site/*` û modûlên belavbar ên `ui/` pêk tê; ew sînorên mîmariyê yên «derxistina statîk a rasterast a naverên SEO-barbar, hîdrasyona kapasîteyên interaktîf li gorî giravên serbixwe» diparêze.

## Piştrastkirina renderkirina formulayan li gorî pêdiviyê

Ev rûpel formûlên matematîkî dihewîne; servera avakirin û pêşxistinê bi awayekî xweber wan nas dike û li gorî pêdiviyê şêwaznameya tîpên matematîkî ya di `site.nt` de hatî mîhengkirin (`m.css` a serbixwe ya `18s`) û etîketên MathML yên xwemalî têxe nav rûpelê; rûpelên bê formûl tu barê barkirina skript an tîpên matematîkî çênakin.

Hevkêşeya enerjiyê ya di nav rêzê de $E = mc^2$ û hevkêşeya hêza bilindbûnê $L = \frac{1}{2}\rho v^2 S C_L$, herwiha entegreya Gauss:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Qatbûna mîmariyê

| Qat | Peldanka | Berpirsiyariyê |
| :--- | :--- | :--- |
| Bingehên bingehîn | `pkg/` | Bingehên Web DOM, i18n di dema veguhastinê de, Rsbuild, motorê SSG |
| Modûlên belavbar | `ui/` | Bingehên şêwazê, amûrên tenê JS, pêkhateyên interaktîf, Markdown-a bê regex û MathML |
| Berhevkirina komê malperan | `site/` | Rêzikên rêçkirinê yên `site.nt`, şablonên skeletê yên Pug, giravên dinamik ên sivik |
