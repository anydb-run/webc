# Enhedligt Liquid Glass-knapsystem

Baseret på `Lg`-designtokens leveres ensartede standardknapper, primærhandlingsknapper, advarselsknapper, runde værktøjsknapper og inline-ikonknapper.

## Nøglepunkter ved integration

Importér `./ui/Btn/_.js` i komponentens indgangspunkt. Knappernes events bindes af kaldenden. Når anmodningen udsendes, sættes `button.disabled = true`, og tilstanden gendannes efter forretningsstatus, når anmodningen er afsluttet. Så længe verificeringskoden timer, skal knappen forblive deaktiveret. Ikoneknapper skal forsynes med en læsbar etiket.

## Brugseksempler

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Beskrivelse af stilklasser

- `.Btn`: Standard glas-kapselknapper med modifikatorerne `.Main` (primær blå), `.Err` (advarselsrød) og `.Pill` (rundet Liquid Glass-pille)
- `.Btn.Add` viser et plus foran teksten, der skifter farve sammen med tekstfarven, og forbliver synlig ved hover og tryk. Kan kombineres med `.Main` og `.LgBtn`.
- `.Btn.Multiline`: Lang tekst brydes automatisk, og knappen tilpasser højden efter indholdet. Egnet til parallelle handlinger på smalle skærme.
- `.BtnC`: Runde, flydende værktøjsknapper på `44x44px` med støtte for `.Sm` (kompakte små runde knapper på `28x28px`) og indbygget `.Ico`-ikonpladsholder
- `.BtnP`: Tekstknap i pilleform, der deler den samme glasformede kapselbasis som `.BtnC` (`44px` høj, variabel bredde). `.A` angiver den aktive post (indskudt skygge).
- `.BtnIco`: Inline-ikonknapper på `32x32px` (automatisk undgår kompression)
