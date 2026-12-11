# Skysto stiklo bazinis stilius ir dizaino žetonai

Suteikiami visai svetainei vieningi `:root` CSS vizualinių ir maketo kintamųjų žetonai bei pusiau permatomo skysto stiklo paviršiaus klasė `.Lg`, leidžianti priimančiajai aplinkai perrašyti kintamuosius ir vienu veiksmu pritaikyti temą bei puslapio plotį.

## Naudojimo pavyzdys

```js
const panel = $div('Lg')
```

## Integruoti kintamieji ir stiliai

- Spalvų žetonai: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Paviršiaus gradientai ir antraščių tekstūra: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Maketo ir ritmo žetonai: `--w-max` (visuotinis didžiausias konteinerio plotis, pagal numatymą `1360px`), `--inset-x` (kapsulių / šoninės juostos optinio vidinio atstumo kompensacija `21px`), `--pad-x` (darbalaukyje `24px` / mobiliesiems `16px`), `--sp-sec` (atstumas virš skyriaus antraštės `16px` / mobiliesiems `14px`), `--nav-top` (prilipusios šoninės juostos poslinkis nuo viršaus `68px`, suskleidus per `:root.NavHide` automatiškai persijungia į `16px`)
- Stiliaus klasė `.Lg`: pusiau permatomas matinio stiklo fonas, plonas apvadas ir viršutinė vidinė šviesos juosta
