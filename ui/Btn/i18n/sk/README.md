# Systém jednotných tlačidiel z tekutého skla

Na základe dizajnových tokenov `Lg` ponúka jednotné špecifikácie bežných tlačidiel, hlavných akčných tlačidiel, varovných tlačidiel, okrúhlych nástrojových tlačidiel a vstavaných ikonových tlačidiel.

## Kľúčové body integrácie

Do vstupného bodu komponentu importe `./ui/Btn/_.js`. Udalosti tlačidla viaže volajúca strana. Pri odosielaní požiadavky nastavte `button.disabled = true` a po dokončení ju obnovte podľa stavu aplikácie. Ak odpočítavanie overovacieho kódu prebieha, tlačidlo má zostať deaktivované. Ikonické tlačidlá musia mať čitateľný popis.

## Príklady použitia

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Popis štýlových tried

- `.Btn`：bežné sklenené kapsulové tlačidlo, podporuje modifikátory `.Main`（hlavná modrá）, `.Err`（varovná červená）a `.Pill`（zaoblená pilulka z tekutého skla）
- `.Btn.Add` zobrazuje pred textom znamienko plus, ktoré mení farbu spolu s textom, a zostáva viditeľné aj pri najazdení a stlačení. Možno ho kombinovať s `.Main` a `.LgBtn`.
- `.Btn.Multiline`: dlhý text sa automaticky zalomí a tlačidlo sa výškovo prispôsobí obsahu, čo je vhodné pre vedľa seba zaradené operácie na úzkych obrazovkách.
- `.BtnC`：okrúhle plávajúce nástrojové tlačidlo s rozmermi `44x44px`, podporuje `.Sm`（`28x28px` kompaktné malé okrúhle tlačidlo）, obsahuje vstavané zástupné miesto pre ikonu `.Ico`
- `.BtnP`: Textové tlačidlo vo forme pilulky zdieľajúce so `.BtnC` rovnaký základ sklených kapsúl (výška `44px`, šírka sa prispôsobuje), `.A` označuje aktuálnu položku (vnútorný tieň)
- `.BtnIco`：vstavané ikonové tlačidlo s rozmermi `32x32px`（automatická ochrana proti stlačeniu）
