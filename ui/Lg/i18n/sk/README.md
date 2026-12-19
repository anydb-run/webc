# Základný materiál tekutého skla a dizajnové tokeny

Poskytuje jednotné celo-webové tokeny vizuálnych a rozložovacích premenných CSS v `:root` ako aj triedu `.Lg` pre polopriehľadný povrch tekutého skla, s podporou prepisovania premenných hostiteľom pre prispôsobenie témy a šírky stránky na jedno kliknutie.

## Kľúčové body integrácie

Vo vstupnom súbore komponentov s efektom skla importujte `./ui/Lg/_.js`. Triedu `Lg` pridajte priamo na kontajner alebo v štýloch komponentu odkážte na nižšie uvedené premenné. Prepísanie tém aplikujte na príslušný kontajner; nie je potrebné registrovať JavaScriptové spätné volania.

## Príklad použitia

```js
const panel = $div('Lg')
```

## Univerzálne ikony

Pomocou `mask-image` odkážte na `--ico-chevron` (lomená šípka), `--ico-check` (zaškrtnutie) alebo `--ico-clear` (kruhové vymazanie) a pomocou `currentColor` prispôsobte farbu textu. Lomená šípka smeruje predvolene doprava. Nastavenie `scale var(--ico-forward-x) 1` označuje pohyb vpred a `scale var(--ico-back-x) 1` pohyb naspäť. Orientácia sa riadi najbližším kontajnerom s `dir="rtl"` alebo `dir="ltr"`.

## Vstavané premenné a štýly

- Farebné tokeny: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Povrchové prechody a textúra nadpisov: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` a jednotne definované opakovane použiteľné prechody `--bg-ctl` (sklenený povrch tlačidiel/výberov), `--bg-err` (varovná červená), `--bg-hint` (svetlé zafarbenie hlavnej farby), `--bg-lift`/`--bg-lift-hot` (svetlý zvýšený povrch a stav po najazdení), `--bg-code` (pozadie kódu); komponenty ich priamo odkazujú pomocou `var(--bg-*)` a už pre každý z nich neuvádzajú samostatné rezervné prechody
- Tokeny rozloženia a rytmu: `--w-max` (globálna maximálna šírka kontajnera, predvolene `1360px`), `--pad-x` (na stolných zariadeniach `24px` / na mobilných zariadeniach `16px`), `--sp-sec` (horná medzera nad nadpisom sekcie `16px` / na mobilných zariadeniach `14px`), `--nav-top` (horný posun pripevneného bočného panela `68px`, v zbalenom stave `:root.NavHide` sa automaticky mení na `16px`)
- `.Lg` poskytuje polopriehľadné pozadie matného skla, tenký okraj a vrchný odlesk.
- `.LgPanel` poskytuje okraje, tieň a obmedzenie rozmerov pre vyskakovací panel. `.LgOption` pomocou Flexu zarovnáva názov možnosti a pomocný text do samostatných stĺpcov.
- `.LgEllipsis` zobrazí jednoriadkového text presahujúceho dostupnú šírku ako elípsu. Keď je umiestnený vo vnoreným Flex kontajneri, pre rodičovský prvok, ktorý sa má zmenšovať, nastavte `min-width: 0`.
