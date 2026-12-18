# Materials base de vidre líquid i fitxers de disseny

Proporciona tokens de variables visuals i de disseny de `:root` CSS unificats per a tot el lloc, així com la classe `.Lg` de superfície de vidre líquid semitransparent, que permet a l'amfitrió sobrescriure les variables i personalitzar el tema i l'amplada de la pàgina amb un sol clic.

## Exemples d'ús

```js
const panel = $div('Lg')
```

## Variables i estils integrats

- Tokens de color: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Degradats superficials i textura dels títols: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, així com els degradats reutilitzables definits de manera unificada `--bg-ctl` (superfície de vidre de botons/selectors), `--bg-err` (vermell d'avís), `--bg-hint` (matís del color temàtic), `--bg-lift`/`--bg-lift-hot` (superfície elevada clara i estat de sobrevol), `--bg-code` (fons del codi); els components hi fan referència directament amb `var(--bg-*)`, sense que cadascun escrigui el seu propi degradat de reserva
- Tokens de disposició i ritme: `--w-max` (amplada màxima global del contenidor, per defecte `1360px`), `--pad-x` (escriptori `24px` / mòbil `16px`), `--sp-sec` (espai superior del títol de secció `16px` / mòbil `14px`), `--nav-top` (desplaçament superior de la barra lateral fixada `68px`, que canvia automàticament a `16px` en l'estat replegat `:root.NavHide`)
- Classe d'estil `.Lg`: fons de vidre esmerilat semitransparent, vora fina i ressalt superior interior
