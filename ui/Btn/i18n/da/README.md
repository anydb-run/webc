# Enhedligt Liquid Glass-knapsystem

Baseret på `Lg`-designtokens leveres ensartede standardknapper, primærhandlingsknapper, advarselsknapper, runde værktøjsknapper og inline-ikonknapper.

## Brugseksempler

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Beskrivelse af stilklasser

- `.Btn`: Standard glas-kapselknapper med modifikatorerne `.Main` (primær blå), `.Err` (advarselsrød) og `.Pill` (rundet Liquid Glass-pille)
- `.BtnC`: Runde, flydende værktøjsknapper på `44x44px` med støtte for `.Sm` (kompakte små runde knapper på `28x28px`) og indbygget `.Ico`-ikonpladsholder
- `.BtnP`: Tekstknap i pilleform, der deler den samme glasformede kapselbasis som `.BtnC` (`44px` høj, variabel bredde). `.A` angiver den aktive post (indskudt skygge).
- `.BtnIco`: Inline-ikonknapper på `32x32px` (automatisk undgår kompression)
