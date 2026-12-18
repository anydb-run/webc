# System for enhetlige knapper med flytende glass

Basert på `Lg`-designvarianter tilbyr systemet standardknapper, primære handlingsknapper, advarselsknapper, runde verktøyknapper og ikoner i linjen med enhetlige spesifikasjoner.

## Bruksempel

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Beskrivelse av stilklasser

- `.Btn`：Vanlige glasskapselknapper, støtter modifikatorene `.Main`（primærblå）、`.Err`（advarselrød）og `.Pill`（rundet flytende glasskapsel）
- `.BtnC`：`44x44px` runde flytende verktøyknapper, støtter `.Sm`（`28x28px` kompakte små runde knapper）, innebygd plassholder for `.Ico`-ikon
- `.BtnP`: Deler samme glasskapselbase som `.BtnC` for tekstbaserte pillknapper (`44px` høyde, tilpasset bredde), der `.A` indikerer det aktuelle elementet (innovervendt skygge)
- `.BtnIco`：`32x32px` ikonknapper i linjen（automatisk forhindrer sammenklemming）
