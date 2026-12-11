# Materials base de vidre líquid i fitxers de disseny

Proporciona tokens de variables visuals i de disseny de `:root` CSS unificats per a tot el lloc, així com la classe `.Lg` de superfície de vidre líquid semitransparent, que permet a l'amfitrió sobrescriure les variables i personalitzar el tema i l'amplada de la pàgina amb un sol clic.

## Exemples d'ús

```js
const panel = $div('Lg')
```

## Variables i estils integrats

- Tokens de color: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Degradats de superfície i textura dels títols: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Tokens de disseny i ritme: `--w-max` (amplada màxima global del contenidor, per defecte `1360px`), `--inset-x` (compensació òptica del farciment interior per a càpsules/barres laterals `21px`), `--pad-x` (`24px` a escriptori / `16px` a mòbil), `--sp-sec` (espai superior dels títols de secció `16px` / `14px` a mòbil), `--nav-top` (desplaçament superior de la barra lateral fixada a dalt `68px`, l'estat replegat de `:root.NavHide` canvia automàticament a `16px`)
- Classe d'estil `.Lg`: fons de vidre esmerilat semitransparent, vora fina i ressalt superior interior
