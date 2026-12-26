# System for enhetlige knapper med flytende glass

Basert på `Lg`-designvarianter tilbyr systemet standardknapper, primære handlingsknapper, advarselsknapper, runde verktøyknapper og ikoner i linjen med enhetlige spesifikasjoner.

## Viktige punkter for integrering

Importer `./ui/Btn/_.js` i komponentens inngangspunkt. Knapphendelser bindes av kalleren. Når forespørselen sendes, settes `button.disabled = true`, og etter at den er fullført, gjenopprettes tilstanden i tråd med forretningslogikken. Knappen må forbli deaktivert mens nedtellingen for bekreftelseskode fortsatt pågår. Ikonknapper må ha en lesbar etikett.

## Bruksempel

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Beskrivelse av stilklasser

- `.Btn`：Vanlige glasskapselknapper, støtter modifikatorene `.Main`（primærblå）、`.Err`（advarselrød）og `.Pill`（rundet flytende glasskapsel）
- `.Btn.Add` viser et pluss foran teksten, med en farge som endres sammen med tekstfargen. Plussikonet er synlig både ved føring over og ved trykk. Kan kombineres med `.Main` og `.LgBtn`.
- `.Btn.Multiline`: Lang tekst brytes automatisk til ny linje, og knappen øker i høyde etter innholdet. Egnet for side-om-side-operasjoner på smale skjermer.
- `.BtnC`：`44x44px` runde flytende verktøyknapper, støtter `.Sm`（`28x28px` kompakte små runde knapper）, innebygd plassholder for `.Ico`-ikon
- `.BtnP`: Deler samme glasskapselbase som `.BtnC` for tekstbaserte pillknapper (`44px` høyde, tilpasset bredde), der `.A` indikerer det aktuelle elementet (innovervendt skygge)
- `.BtnIco`：`32x32px` ikonknapper i linjen（automatisk forhindrer sammenklemming）
