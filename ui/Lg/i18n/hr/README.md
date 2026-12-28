# Osnovni materijal i dizajnerski tokeni tekućeg stakla

Osigurava ujednačene `:root` CSS varijable vizualnih i layoutnih tokena za cijelu stranicu, kao i klasu `.Lg` za poluprozirnu tečnu staklenu površinu; podržava predefiniranje varijabli u hostu radi prilagodbe teme i širine stranice jednim klikom.

## Ključne točke integracije

U ulaznu točku komponente s efektom stakla uvezite `./ui/Lg/_.js`. Kontejneru izravno dodajte klasu `Lg` ili u stilovima komponente pozovite navedene varijable. Prekoračenje teme primijenite na odgovarajući kontejner; nije potrebno registrirati JavaScript povratne pozive.

## Primjer uporabe

```js
const panel = $div('Lg')
```

## Opće ikone

Koristite `mask-image` za pozivanje `--ico-chevron` (strikasta strelica), `--ico-check` (kvačica) ili `--ico-clear` (kružna ikona za brisanje), pri čemu `currentColor` prati boju teksta. Strikasta strelica prema zadanim postavkama usmjerena je udesno. Postavka `scale var(--ico-forward-x) 1` označava naprijed, a `scale var(--ico-back-x) 1` označava nazad. Smjer prati najbliži kontejner s `dir="rtl"` ili `dir="ltr"`.

## Ugrađene varijable i stilovi

- Bojni tokeni: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Površinski prijelazi i tekstura naslova: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, te unificirani višekratno upotrebljivi prijelazi `--bg-ctl` (staklena površina gumba/odabira), `--bg-err` (upozoravajuće crvena), `--bg-hint` (blago nijansirana tematska boja), `--bg-lift`/`--bg-lift-hot` (svijetla podignuta površina i stanje navođenja) i `--bg-code` (pozadina koda); komponente ih izravno pozivaju putem `var(--bg-*)` i više ne definiraju vlastite rezervne prijelaze
- Tokeni rasporeda i ritma: `--w-max` (ukupna maksimalna širina kontejnera, zadano `1360px`), `--pad-x` (`24px` na stolnim uređajima / `16px` na mobilnim uređajima), `--sp-sec` (gornji razmak od naslova poglavlja `16px` / `14px` na mobilnim uređajima) i `--nav-top` (pomak vrha prianjajuće bočne trake `68px`, koji se u stanju minimiziranja `:root.NavHide` automatski mijenja na `16px`)
- `.Lg` pruža poluprozirnu pozadinu s efektom mat-stakla, tanke rubove i gornji sjaj.
- `.LgPanel` pruža rubove, sjenu i ograničenje dimenzija preglednika za padajući leteći panel. `.LgOption` pomoću Flexa poravnava naziv opcije i pomoćni tekst u zasebne stupce.
- `.LgEllipsis` prikazuje jednostranični tekst koji prekoračuje dostupnu širinu kao elipsu. Kada se nalazi u ugniježđenom Flex kontejneru, roditeljskom elementu koji se treba skupljati postavite `min-width: 0`.
