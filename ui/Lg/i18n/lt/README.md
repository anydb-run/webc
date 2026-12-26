# Skysto stiklo bazinis stilius ir dizaino žetonai

Suteikiami visai svetainei vieningi `:root` CSS vizualinių ir maketo kintamųjų žetonai bei pusiau permatomo skysto stiklo paviršiaus klasė `.Lg`, leidžianti priimančiajai aplinkai perrašyti kintamuosius ir vienu veiksmu pritaikyti temą bei puslapio plotį.

## Prieigos pagrindai

Į komponento, naudojamo stiklo medžiagos, įvesties tašką importuokite `./ui/Lg/_.js`. Tiesiog suteikite konteineriui klasę `Lg` arba komponento stiliuose nurodykite toliau pateiktus kintamuosius. Temos pakeitimus taikykite atitinkamam konteineriui, JavaScript grąžinamųjų skambučių registruoti nereikia.

## Naudojimo pavyzdys

```js
const panel = $div('Lg')
```

## Bendrieji piktogramų elementai

Naudokite `mask-image`, kad nurodytumėte `--ico-chevron` (lūžinė strėlė), `--ico-check` (varnelė) arba `--ico-clear` (apvalus ištrynimo ženklas), ir `currentColor`, kad piktograma atitiktų teksto spalvą. Lūžinė strėlė pagal nutylėjimą nukreipta į dešinę. Nustatę `scale var(--ico-forward-x) 1` nurodysite judėjimą pirmyn, o nustatę `scale var(--ico-back-x) 1` – judėjimą atgal. Kryptis priklauso nuo artimiausio `dir="rtl"` arba `dir="ltr"` konteinerio.

## Integruoti kintamieji ir stiliai

- Spalvų žetonai: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Paviršiaus gradientai ir pavadinimų tekstūra: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, taip pat centralizuotai apibrėžti pakartotinai naudojami gradientai `--bg-ctl` (mygtukų / parinkiklių stiklinis paviršius), `--bg-err` (įspėjimo raudonas), `--bg-hint` (švelnus pagrindinės spalvos atspalvis), `--bg-lift`/`--bg-lift-hot` (šviesios pakeltos plokštumos ir užlaikymo būsena), `--bg-code` (kodo fonas); komponentai tiesiogiai naudoja `var(--bg-*)`, todėl kiekvienam nebereikia atskirai nurodyti atsarginio gradiento
- Išdėstymo ir ritmo žetonai: `--w-max` (bendra didžiausia konteinerio plotis, pagal numatymą `1360px`), `--pad-x` (darbalaukyje `24px` / mobiliajame įrenginyje `16px`), `--sp-sec` (atstumas virš skyriaus pavadinimo `16px` / mobiliajame įrenginyje `14px`), `--nav-top` (prilipusio šoninio skydelio atstumas nuo viršaus `68px`, suspaustoje būsenoje `:root.NavHide` automatiškai pakeičiamas į `16px`)
- `.Lg` suteikia pusiau skaidrų matinio stiklo foną, ploną apvadą ir viršutinį šviesos efektą.
- `.LgPanel` suteikia išskleidžiamojo sluoksnio apvadą, šešėlį ir peržiūros lango dydžio apribojimus. `.LgOption` su Flex padalina parinkties pavadinimą ir pagalbinį tekstą į atskiras stulpelius.
- `.LgEllipsis` vieną teksto eilutę, viršijančią prieinamą plotį, paverčia tritaškiu. Kai elementas naudojamas įterptame Flex konteineryje, tėvui, kurį reikia suspausti, nustatykite `min-width: 0`.
