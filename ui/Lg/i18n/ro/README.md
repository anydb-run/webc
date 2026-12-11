# Materiale de bază și token-uri de design pentru sticlă lichidă

Oferă token-uri CSS unificate la nivelul întregului site pentru variabilele vizuale și de aspect din `:root`, precum și clasa `.Lg` pentru suprafețe semitransparente cu efect de sticlă lichidă, permițând gazdei să suprascrie variabilele pentru a personaliza dintr-o singură mișcare tema și lățimea paginii.

## Exemple de utilizare

```js
const panel = $div('Lg')
```

## Variabile și stiluri integrate

- Token-uri de culoare: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gradienți de suprafață și textura antetului: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Token-uri de aspect și ritm: `--w-max` (lățimea maximă globală a containerului, implicit `1360px`), `--inset-x` (compensare optică a spațierii interioare pentru capsulă/bara laterală, `21px`), `--pad-x` (`24px` pe desktop / `16px` pe mobil), `--sp-sec` (spațiul liber deasupra titlurilor de secțiune, `16px` / `14px` pe mobil), `--nav-top` (decalajul superior al barei laterale fixate sus, `68px`; comută automat la `16px` în starea restrânsă `:root.NavHide`)
- Clasa de stil `.Lg`: fundal semitransparent de tip sticlă mată, chenar subțire și evidențiere superioară interioară
