# Materials base de vidre líquid i fitxers de disseny

Proporciona tokens de variables visuals i de disseny de `:root` CSS unificats per a tot el lloc, així com la classe `.Lg` de superfície de vidre líquid semitransparent, que permet a l'amfitrió sobrescriure les variables i personalitzar el tema i l'amplada de la pàgina amb un sol clic.

## Punts clau d'integració

Importa `./ui/Lg/_.js` a l'entrada del component de material de vidre. Afegeix directament la classe `Lg` al contenidor o cita les variables següents als estils del component. La sobreescriptura del tema s'ha d'aplicar al contenidor corresponent; no cal registrar cap callback de JavaScript.

## Exemples d'ús

```js
const panel = $div('Lg')
```

## Icones generals

Fes servir `mask-image` per citar `--ico-chevron` (fletxa en zigzag), `--ico-check` (marca de verificació) o `--ico-clear` (botó circular d'esborrament), i utilitza `currentColor` perquè segueixi el color del text. Per defecte, la fletxa en zigzag apunta cap a la dreta. Estableix `scale var(--ico-forward-x) 1` per indicar avançament, i `scale var(--ico-back-x) 1` per indicar retrocés. La direcció segueix el contenidor més proper amb `dir="rtl"` o `dir="ltr"`.

## Variables i estils integrats

- Tokens de color: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Degradats superficials i textura dels títols: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, així com els degradats reutilitzables definits de manera unificada `--bg-ctl` (superfície de vidre de botons/selectors), `--bg-err` (vermell d'avís), `--bg-hint` (matís del color temàtic), `--bg-lift`/`--bg-lift-hot` (superfície elevada clara i estat de sobrevol), `--bg-code` (fons del codi); els components hi fan referència directament amb `var(--bg-*)`, sense que cadascun escrigui el seu propi degradat de reserva
- Tokens de disposició i ritme: `--w-max` (amplada màxima global del contenidor, per defecte `1360px`), `--pad-x` (escriptori `24px` / mòbil `16px`), `--sp-sec` (espai superior del títol de secció `16px` / mòbil `14px`), `--nav-top` (desplaçament superior de la barra lateral fixada `68px`, que canvia automàticament a `16px` en l'estat replegat `:root.NavHide`)
- `.Lg` proporciona un fons de vidre esmerilat semitransparent, un contorn prim i un ressalt superior.
- `.LgPanel` proporciona el contorn, l'ombra i la restricció de mides del contenidor emergent desplegable. `.LgOption` utilitza Flex per alinear en columnes separades el nom de l'opció i el text auxiliar.
- `.LgEllipsis` mostra com a suspensió els textos d'una sola línia que superen l'amplada disponible. Quan es col·loca dins d'un contenidor Flex anidat, estableix `min-width: 0` al parent que s'ha de reduir.
