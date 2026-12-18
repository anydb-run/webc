# Systém jednotných tlačítek z tekutého skla

Na základě designových tokenů `Lg` poskytuje jednotná standardní tlačítka, primární akční tlačítka, varovná tlačítka, kulatá nástrojová tlačítka a řádková ikonová tlačítka.

## Příklady použití

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Popis stylových tříd

- `.Btn`: běžné kapslovité tlačítko z tekutého skla, podporuje modifikátory `.Main` (primární modrá), `.Err` (varovná červená) a `.Pill` (zaoblená tobolka z tekutého skla)
- `.BtnC`: kulaté plovoucí nástrojové tlačítko o velikosti `44x44px`, podporuje `.Sm` (kompaktní malé kulaté tlačítko o velikosti `28x28px`), obsahuje vestavěný placeholder ikony `.Ico`
- `.BtnP`: textové tobolkové tlačítko sdílející stejnou skleněnou tobolkovou základnu jako `.BtnC` (výška `44px`, šířka se přizpůsobuje obsahu). `.A` označuje aktuální položku (vnitřní stín).
- `.BtnIco`: řádkové ikonové tlačítko o velikosti `32x32px` (automaticky zabraňuje stlačení)
