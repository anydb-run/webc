# Uniform knopsysteem voor vloeibaar glas

Gebaseerd op de `Lg`-ontwerptokens biedt dit een uniforme specificatie voor standaardknoppen, primaire actieknoppen, waarschuwingsknoppen, ronde toolknoppen en inline-icoonknoppen.

## Gebruiksvoorbeelden

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Uitleg van stijlklassen

- `.Btn`: standaard glazen capsuleknop, ondersteunt de modifiers `.Main` (primair blauw), `.Err` (waarschuwingsrood) en `.Pill` (afgeronde vloeibare-glas-pil)
- `.BtnC`: ronde zwevende toolknop van `44x44px`, ondersteunt `.Sm` (compacte ronde knop van `28x28px`), met ingebouwde `.Ico`-icoonplaceholder
- `.BtnP`: Deelt dezelfde set glazen capsule-basis als `.BtnC` voor tekstpillenknoppen (`44px` hoog, met adaptieve breedte); `.A` geeft het huidige item aan (met ingesloten schaduw)
- `.BtnIco`: inline-icoonknop van `32x32px` (automatische drukvermindering)
