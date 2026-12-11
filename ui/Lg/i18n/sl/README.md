# Osnovni materiali in oblikovni simboli za tekoče steklo

Ponuja enotne vizualne in razporeditvene CSS spremenljivke `:root` za celotno spletno stran ter razred `.Lg` za polprosojno tekočinsko stekleno površino; gostitelj lahko spremenljivke prevlada za enoklikno prilagajanje teme in širine strani.

## Primer uporabe

```js
const panel = $div('Lg')
```

## Vgrajene spremenljivke in slogi

- Barvne spremenljivke: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Površinski prehodi in tekstura naslovov: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Razporeditvene in ritmične spremenljivke: `--w-max` (največja širina celotnega vsebinskega kontejnerja, privzeto `1360px`), `--inset-x` (optična kompenzacija notranje razdalje za kapsule/stranske vrstice `21px`), `--pad-x` (namizna naprava `24px` / mobilna naprava `16px`), `--sp-sec` (zgornja praznina pri naslovih poglavij `16px` / mobilna naprava `14px`), `--nav-top` (zgornji odmik prilepljene stranske vrstice `68px`, `:root.NavHide` v skrivalnem stanju samodejno preklopi na `16px`)
- Razred sloga `.Lg`: polprosojno matirano stekleno ozadje, tanka obroba in zgornja notranja svetloba
