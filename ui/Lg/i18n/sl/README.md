# Osnovni materiali in oblikovni simboli za tekoče steklo

Ponuja enotne vizualne in razporeditvene CSS spremenljivke `:root` za celotno spletno stran ter razred `.Lg` za polprosojno tekočinsko stekleno površino; gostitelj lahko spremenljivke prevlada za enoklikno prilagajanje teme in širine strani.

## Ključne točke za integracijo

V vhodni točki komponente z materialom stekla uvozite `./ui/Lg/_.js`. Kontejnerju neposredno dodajte razred `Lg` ali v slogih komponente uporabite naslednje spremenljivke. Prekrivanje teme postavite na ustreznem kontejnerju; registracija povratnih klicev JavaScript ni potrebna.

## Primer uporabe

```js
const panel = $div('Lg')
```

## Splošne ikone

Z `mask-image` vključite `--ico-chevron`（lomljena puščica）、`--ico-check`（potrditvena kljukica）ali `--ico-clear`（krožna ikona za brisanje） ter z `currentColor` prilagodite barvo besedilu. Lomljena puščica je privzeto usmerjena v desno. Z `scale var(--ico-forward-x) 1` označite napredovanje, z `scale var(--ico-back-x) 1` pa vračanje. Smer sledi najbližjemu kontejnerju z `dir="rtl"` ali `dir="ltr"`.

## Vgrajene spremenljivke in slogi

- Barvne spremenljivke: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Površinski prehodi in tekstura naslovov: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` ter enotno definirani ponovno uporabljivi prehodi `--bg-ctl` (steklena površina gumbov/izbirnikov), `--bg-err` (opozorilno rdeča), `--bg-hint` (svetla prelivna barva teme), `--bg-lift`/`--bg-lift-hot` (svetla dvignjena površina in stanje ob prehodu s pointerjem), `--bg-code` (ozadje kode); komponente neposredno sklicujejo `var(--bg-*)` in ne določajo več lastnih rezervnih prehodov
- Žetoni postavitve in ritma: `--w-max` (skupna največja širina vsebnika, privzeto `1360px`), `--pad-x` (namizje `24px` / mobilne naprave `16px`), `--sp-sec` (zgornji razmik pri naslovih poglavij `16px` / mobilne naprave `14px`), `--nav-top` (zgornji premik prilepljene stranske vrstice `68px`, v stanju zvitja `:root.NavHide` pa se samodejno preklopi na `16px`)
- `.Lg` zagotavlja prosojno ozadje v slogu matiranega stekla, tanko obrobo in zgornji svetlobni poudarek.
- `.LgPanel` zagotavlja obrobo, senčenje in omejitve velikosti vidnega polja za spustni plavajoči sloj. `.LgOption` s Flex razporeditvijo poravna naziv možnosti in pomožno besedilo v ločene stolpce.
- `.LgEllipsis` besedilo v eni vrstici, ki preseže razpoložljivo širino, prikaže kot elipso. Če je postavljeno v gnezdeni Flex-kontejner, starševskemu elementu, ki naj se skrči, nastavite `min-width: 0`.
