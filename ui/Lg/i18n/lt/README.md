# Skysto stiklo bazinis stilius ir dizaino žetonai

Suteikiami visai svetainei vieningi `:root` CSS vizualinių ir maketo kintamųjų žetonai bei pusiau permatomo skysto stiklo paviršiaus klasė `.Lg`, leidžianti priimančiajai aplinkai perrašyti kintamuosius ir vienu veiksmu pritaikyti temą bei puslapio plotį.

## Naudojimo pavyzdys

```js
const panel = $div('Lg')
```

## Integruoti kintamieji ir stiliai

- Spalvų žetonai: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Paviršiaus gradientai ir pavadinimų tekstūra: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, taip pat centralizuotai apibrėžti pakartotinai naudojami gradientai `--bg-ctl` (mygtukų / parinkiklių stiklinis paviršius), `--bg-err` (įspėjimo raudonas), `--bg-hint` (švelnus pagrindinės spalvos atspalvis), `--bg-lift`/`--bg-lift-hot` (šviesios pakeltos plokštumos ir užlaikymo būsena), `--bg-code` (kodo fonas); komponentai tiesiogiai naudoja `var(--bg-*)`, todėl kiekvienam nebereikia atskirai nurodyti atsarginio gradiento
- Išdėstymo ir ritmo žetonai: `--w-max` (bendra didžiausia konteinerio plotis, pagal numatymą `1360px`), `--pad-x` (darbalaukyje `24px` / mobiliajame įrenginyje `16px`), `--sp-sec` (atstumas virš skyriaus pavadinimo `16px` / mobiliajame įrenginyje `14px`), `--nav-top` (prilipusio šoninio skydelio atstumas nuo viršaus `68px`, suspaustoje būsenoje `:root.NavHide` automatiškai pakeičiamas į `16px`)
- Stiliaus klasė `.Lg`: pusiau permatomas matinio stiklo fonas, plonas apvadas ir viršutinė vidinė šviesos juosta
