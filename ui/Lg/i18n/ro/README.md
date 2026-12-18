# Materiale de bază și token-uri de design pentru sticlă lichidă

Oferă token-uri CSS unificate la nivelul întregului site pentru variabilele vizuale și de aspect din `:root`, precum și clasa `.Lg` pentru suprafețe semitransparente cu efect de sticlă lichidă, permițând gazdei să suprascrie variabilele pentru a personaliza dintr-o singură mișcare tema și lățimea paginii.

## Exemple de utilizare

```js
const panel = $div('Lg')
```

## Variabile și stiluri integrate

- Token-uri de culoare: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Degradări de suprafață și textură pentru titluri: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, precum și degradările reutilizabile definite unitar `--bg-ctl` (suprafață sticloasă pentru butoane/selectoare), `--bg-err` (roșu de avertizare), `--bg-hint` (nuanță deschisă a culorii tematice), `--bg-lift`/`--bg-lift-hot` (suprafață deschisă ridicată și stare la trecerea mouse-ului), `--bg-code` (fundal pentru cod); componentele le referă direct prin `var(--bg-*)`, fără a mai defini separat degradări de rezervă pentru fiecare
- Jetoane pentru layout și ritm: `--w-max` (lățime maximă globală a containerului, implicit `1360px`), `--pad-x` (`24px` pe desktop / `16px` pe mobil), `--sp-sec` (spațiu liber deasupra titlurilor de secțiune `16px` / `14px` pe mobil), `--nav-top` (deplasare superioară a barei laterale fixate `68px`, comutând automat la `16px` în starea de minimizare `:root.NavHide`)
- Clasa de stil `.Lg`: fundal semitransparent de tip sticlă mată, chenar subțire și evidențiere superioară interioară
