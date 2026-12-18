# Vieninga skysto stiklo mygtukų sistema

Remiantis `Lg` dizaino žetonais, pateikiama vieningo standarto įprastų mygtukų, pagrindinių veiksmų mygtukų, įspėjamųjų mygtukų, apvalių įrankių mygtukų ir eilutės piktogramų mygtukų sistema.

## Naudojimo pavyzdžiai

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Stilių klasių aprašymas

- `.Btn`：įprastas stiklinis kapsulinis mygtukas, palaikantis pakeitiklius `.Main`（pagrindinis mėlynas）, `.Err`（įspėjamasis raudonas）ir `.Pill`（apvalus skysto stiklo piliulės formos）
- `.BtnC`：`44x44px` apvalus kilnojamas įrankių mygtukas, palaikantis `.Sm`（`28x28px` kompaktišką mažą apvalų mygtuką）, su integruota `.Ico` piktogramos vieta
- `.BtnP`：dalijasi ta pačia stiklinių kapsulių pagrindu sukurtų tekstinių mygtukų sistema kaip `.BtnC` (`44px` aukščio, plotis pritaikomas automatiškai), o `.A` žymi aktyvų elementą (vidinis šešėlis)
- `.BtnIco`：`32x32px` eilutės piktogramų mygtukas（automatiškai apsaugotas nuo suspaudimo）
