# Základný materiál tekutého skla a dizajnové tokeny

Poskytuje jednotné celo-webové tokeny vizuálnych a rozložovacích premenných CSS v `:root` ako aj triedu `.Lg` pre polopriehľadný povrch tekutého skla, s podporou prepisovania premenných hostiteľom pre prispôsobenie témy a šírky stránky na jedno kliknutie.

## Príklad použitia

```js
const panel = $div('Lg')
```

## Vstavané premenné a štýly

- Farebné tokeny: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Povrchové prechody a textúra nadpisov: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Tokeny rozloženia a rytmu: `--w-max` (globálna maximálna šírka kontajnera, predvolene `1360px`), `--inset-x` (optická kompenzácia vnútorného odsadenia pre kapsulu / bočný panel `21px`), `--pad-x` (stolné zariadenia `24px` / mobilné zariadenia `16px`), `--sp-sec` (horná medzera nad nadpisom sekcie `16px` / mobilné zariadenia `14px`), `--nav-top` (horný posun pripevneného bočného panela `68px`, v stave zbalenia `:root.NavHide` sa automaticky prepne na `16px`)
- Trieda `.Lg`: polopriehľadné matné sklenené pozadie, tenký rám a vrchná vnútorná zvýrazňovacia čiara
