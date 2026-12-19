# Odzivni ogrodje za dokumente in poravnana postavitev strani

Čisto slogovni odzivni mrežni sistem, ki ponovno uporablja postavitvene žetone `Lg` ter zagotavlja pravila za največjo poravnano okvirno širino `.PageW`, tristopenjske dokumente (`.DocGrid`) in dvostopenjske predstavitve (`.Col2`).

## Ključne točke integracije

V vhodno datoteko strani uvozite stile in jih v obstoječa vozlišča uvrstite v vrstnem redu: levi stranski panel, glavna vsebina, kazalo. Če kazala ni, vsebniku dodajte `NoToc`, če stranskega panela ni, pa dodajte `NoSide`. Preklapljanje med odzivnimi točkami obdeluje CSS, zato strani ni treba registrirati poslušalca za spreminjanje velikosti okna.

## Primer uporabe

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Opis slogovnih razredov

- `.PageW`：ponovno uporabi `--w-max` (privzeto `1360px`) in `--pad-x` ter ohrani levo-desno pikselsko poravnavo z `.Nav` (za stransko vrstico in podobne elemente ni več potrebna kompenzacija z negativnim razmikom)
- `.DocGrid` omogoči glavni vsebini, da zavzame preostalo širino med stranskima paneloma. Največja širina stranskega panela je `236px`, največja širina kazala pa `216px`, pri čemer sta omejena na največ `34%` oziroma `24%` širine vsebnika. Ko širina vidnega polja ne presega `1100px`, se desni `.Toc` skrije; ko ne presega `760px`, se zloži v en sam stolpec.
- `.DocGrid.NoSide`: postavitev z dvema stolpcema brez leve navigacije
- `.DocGrid.NoToc`: brez desnega kazala se sprosti desni stolpec, tako da lahko glavno besedilo izkoristi preostalo širino (podpira kombinacije z `.WideSide` in `.NoSide`)
- `.DocGrid.WideSide` poveča največjo širino stranskega panela na `252px`, kar je primerno za kartice časovnice. Ko širina vidnega polja ne presega `1180px`, se kazalo skrije; ko ne presega `860px`, se zloži v en sam stolpec.
- `.Col2` z uporabo Flexa enakomerno porazdeli širino med dva podstolpca `.Col`. Ko širina vidnega polja ne presega `900px`, se stolpca zvrstita drug nad drugim.
