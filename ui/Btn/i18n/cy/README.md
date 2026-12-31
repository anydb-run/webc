# System Botymau Unffurf Wydr Hylifol

Ar sail tocynnau dylunio `Lg`, darperir botymau arferol, botymau gweithrediad prif, botymau rhybudd, botymau offer crwn a botymau eiconau mewn-rheng â safonau unffurf.

## Pwyntiau cysylltu allweddol

Mewnforiwch `./ui/Btn/_.js` yn fynediad y gydran. Mae'r alwyr yn rhwymo digwyddiadau'r botymau. Pan gysylltir cais, gosodwch `button.disabled = true`, ac ar ôl iddo orffen, adferwch yn ôl cyflwr y busnes. Dylid cadw'r botwm wedi'i analluogu tra bod cyfrif cefn y cod cadarnhau yn parhau. Rhaid i botymau eicon ddarparu label darllenadwy.

## Enghraifft Defnydd

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Esboniad Dosbarthiadau Arddull

- `.Btn`: botwm capswl wydr arferol, sy'n cefnogi'r moddificiadau `.Main` (glas prif), `.Err` (coch rhybudd) a `.Pill` (pillen wydr hylifol grwn)
- Mae `.Btn.Add` yn dangos arwydd plws o flaen y testun, gyda'i liw yn newid yn unol â lliw'r testun; mae'n aros yn weledyddol wrth ymdrochi a phwysau. Gellir ei gyfuno â `.Main` a `.LgBtn`.
- `.Btn.Multiline`: mae testun hir yn rholio'n awtomatig i linellau newydd, mae'r botwm yn uwch yn ôl y cynnwys, addas ar gyfer gweithrediadau ochr yn ochr ar sgriniau cul.
- `.BtnC`: botwm offer crwn arnofiol `44x44px`, sy'n cefnogi `.Sm` (botwm crwn cydlyn `28x28px`), ac sy'n cynnwys lleoliad eicon `.Ico`
- `.BtnP`：yn rhannu'r un sylfaen capswl gwydr â `.BtnC` i greu botwm pil testun (`44px` o uchder, lled addasol), mae `.A` yn dynodi'r eitem bresennol (cysgod wedi'i dywallt i mewn)
- `.BtnIco`: botwm eicon mewn-rheng `32x32px` (atal gwasgu'n awtomatig)
