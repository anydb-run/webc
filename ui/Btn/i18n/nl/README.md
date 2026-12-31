# Uniform knopsysteem voor vloeibaar glas

Gebaseerd op de `Lg`-ontwerptokens biedt dit een uniforme specificatie voor standaardknoppen, primaire actieknoppen, waarschuwingsknoppen, ronde toolknoppen en inline-icoonknoppen.

## Belangrijke punten voor integratie

Importeer `./ui/Btn/_.js` in de entry van de component. De eventhandlers voor de knop worden door de aanroeper gebonden. Stel `button.disabled = true` in wanneer het verzoek wordt verzonden en herstel de status na voltooiing op basis van de bedrijfslogica. Houd de knop uitgeschakeld zolang de aftelklok voor de verificatiecode nog loopt. Icoonknoppen moeten een leesbaar label hebben.

## Gebruiksvoorbeelden

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Uitleg van stijlklassen

- `.Btn`: standaard glazen capsuleknop, ondersteunt de modifiers `.Main` (primair blauw), `.Err` (waarschuwingsrood) en `.Pill` (afgeronde vloeibare-glas-pil)
- `.Btn.Add` toont een plusteken vóór de tekst, waarvan de kleur meeverandert met de tekst. Het teken blijft zichtbaar bij hover en wanneer de knop wordt ingedrukt. Kan worden gecombineerd met `.Main` en `.LgBtn`.
- `.Btn.Multiline`: Lange teksten worden automatisch omgebroken en de knop wordt zo hoog als de inhoud, geschikt voor naast elkaar geplaatste acties op smalle schermen.
- `.BtnC`: ronde zwevende toolknop van `44x44px`, ondersteunt `.Sm` (compacte ronde knop van `28x28px`), met ingebouwde `.Ico`-icoonplaceholder
- `.BtnP`: Deelt dezelfde set glazen capsule-basis als `.BtnC` voor tekstpillenknoppen (`44px` hoog, met adaptieve breedte); `.A` geeft het huidige item aan (met ingesloten schaduw)
- `.BtnIco`: inline-icoonknop van `32x32px` (automatische drukvermindering)
