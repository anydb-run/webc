# Informazioni su WebC

WebC è composto dai pacchetti primitivi core `@webc.site/*` e dai moduli distribuibili `ui/`, aderendo al confine architettonico per cui «i contenuti SEO-esportabili sono generati in formato statico, mentre le capacità interattive si idratano a isole isolate».

## Verifica del rendering on-demand delle formule

Questa pagina contiene formule matematiche; il server di build e sviluppo le rileverà automaticamente e, se necessario, inietterà il foglio di stile per i caratteri matematici configurato in `site.nt` (il file separato `m.css` da `18s`) e i tag MathML nativi; le pagine senza formule non genereranno alcun overhead relativo a script o caricamento di caratteri per le formule.

Equazione dell'energia in linea $E = mc^2$ e formula della portanza $L = \frac{1}{2}\rho v^2 S C_L$, nonché l'integrale gaussiano:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Stratificazione dell'architettura

| Livello | Directory | Responsabilità |
| :--- | :--- | :--- |
| Primitivi di base | `pkg/` | Primitivi Web DOM, i18n in fase di compilazione, Rsbuild, motore SSG |
| Moduli distribuibili | `ui/` | Primitivi di stile, utility in puro JS, componenti interattivi, Markdown senza regex e MathML |
| Composizione del sito | `site/` | Regole di routing `site.nt`, template scheletro Pug, isole dinamiche leggere |
