# Osnovni materiali in oblikovni simboli za tekoče steklo

Ponuja enotne vizualne in razporeditvene CSS spremenljivke `:root` za celotno spletno stran ter razred `.Lg` za polprosojno tekočinsko stekleno površino; gostitelj lahko spremenljivke prevlada za enoklikno prilagajanje teme in širine strani.

## Primer uporabe

```js
const panel = $div('Lg')
```

## Vgrajene spremenljivke in slogi

- Barvne spremenljivke: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Površinski prehodi in tekstura naslovov: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` ter enotno definirani ponovno uporabljivi prehodi `--bg-ctl` (steklena površina gumbov/izbirnikov), `--bg-err` (opozorilno rdeča), `--bg-hint` (svetla prelivna barva teme), `--bg-lift`/`--bg-lift-hot` (svetla dvignjena površina in stanje ob prehodu s pointerjem), `--bg-code` (ozadje kode); komponente neposredno sklicujejo `var(--bg-*)` in ne določajo več lastnih rezervnih prehodov
- Žetoni postavitve in ritma: `--w-max` (skupna največja širina vsebnika, privzeto `1360px`), `--pad-x` (namizje `24px` / mobilne naprave `16px`), `--sp-sec` (zgornji razmik pri naslovih poglavij `16px` / mobilne naprave `14px`), `--nav-top` (zgornji premik prilepljene stranske vrstice `68px`, v stanju zvitja `:root.NavHide` pa se samodejno preklopi na `16px`)
- Razred sloga `.Lg`: polprosojno matirano stekleno ozadje, tanka obroba in zgornja notranja svetloba
