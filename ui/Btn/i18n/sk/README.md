# Systém jednotných tlačidiel z tekutého skla

Na základe dizajnových tokenov `Lg` ponúka jednotné špecifikácie bežných tlačidiel, hlavných akčných tlačidiel, varovných tlačidiel, okrúhlych nástrojových tlačidiel a vstavaných ikonových tlačidiel.

## Príklady použitia

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Popis štýlových tried

- `.Btn`：bežné sklenené kapsulové tlačidlo, podporuje modifikátory `.Main`（hlavná modrá）, `.Err`（varovná červená）a `.Pill`（zaoblená pilulka z tekutého skla）
- `.BtnC`：okrúhle plávajúce nástrojové tlačidlo s rozmermi `44x44px`, podporuje `.Sm`（`28x28px` kompaktné malé okrúhle tlačidlo）, obsahuje vstavané zástupné miesto pre ikonu `.Ico`
- `.BtnP`: Textové tlačidlo vo forme pilulky zdieľajúce so `.BtnC` rovnaký základ sklených kapsúl (výška `44px`, šírka sa prispôsobuje), `.A` označuje aktuálnu položku (vnútorný tieň)
- `.BtnIco`：vstavané ikonové tlačidlo s rozmermi `32x32px`（automatická ochrana proti stlačeniu）
