# Základný materiál tekutého skla a dizajnové tokeny

Poskytuje jednotné celo-webové tokeny vizuálnych a rozložovacích premenných CSS v `:root` ako aj triedu `.Lg` pre polopriehľadný povrch tekutého skla, s podporou prepisovania premenných hostiteľom pre prispôsobenie témy a šírky stránky na jedno kliknutie.

## Príklad použitia

```js
const panel = $div('Lg')
```

## Vstavané premenné a štýly

- Farebné tokeny: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Povrchové prechody a textúra nadpisov: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` a jednotne definované opakovane použiteľné prechody `--bg-ctl` (sklenený povrch tlačidiel/výberov), `--bg-err` (varovná červená), `--bg-hint` (svetlé zafarbenie hlavnej farby), `--bg-lift`/`--bg-lift-hot` (svetlý zvýšený povrch a stav po najazdení), `--bg-code` (pozadie kódu); komponenty ich priamo odkazujú pomocou `var(--bg-*)` a už pre každý z nich neuvádzajú samostatné rezervné prechody
- Tokeny rozloženia a rytmu: `--w-max` (globálna maximálna šírka kontajnera, predvolene `1360px`), `--pad-x` (na stolných zariadeniach `24px` / na mobilných zariadeniach `16px`), `--sp-sec` (horná medzera nad nadpisom sekcie `16px` / na mobilných zariadeniach `14px`), `--nav-top` (horný posun pripevneného bočného panela `68px`, v zbalenom stave `:root.NavHide` sa automaticky mení na `16px`)
- Trieda `.Lg`: polopriehľadné matné sklenené pozadie, tenký rám a vrchná vnútorná zvýrazňovacia čiara
