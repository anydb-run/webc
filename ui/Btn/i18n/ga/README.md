# Córas comhchuibhrithe cnaipe gloine leachtach

Bunaithe ar tháscairí dearaidh `Lg`, soláthraíonn sé cnaipeanna gnáth, cnaipeanna príomhghníomhaíochta, cnaipeanna rabhaidh, cnaipeanna uirlíse ciorclacha agus cnaipeanna deilbhíní líneach ar chaighdeán comhchuibhrithe.

## Príomhphointí nascachta

Iompaigh `./ui/Btn/_.js` ag pointe iontrála an chomhpháirt. Nasctar imeachtaí an chnaipe ag an gcurálaí. Nuair a seoltar iarratas, socraigh `button.disabled = true` agus athchórais é de réir staid an ghnó nuair a bheidh sé críochnaithe. Coinnigh an cnaipe déchleimhithe dá bhfuil an cuntas siar ar an gcód fíoraithe fós ag rith. Ní mór lipéad inléite a sholáthar do chnaipe íocóin.

## Samplaí úsáide

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Míniú ar na ranganna stíle

- `.Btn`: cnaipe gnáth gloine-capsúil, ag tacú leis na modhnóirí `.Main` (gorm príomhúil), `.Err` (dearg rabhaidh) agus `.Pill` (piolla gloine leachtach cruinn)
- Taispeánann `.Btn.Add` comhartha plús roimh an téacs, agus athraíonn a dhath de réir dhath an téacs; fanann sé infheicthe agus é curtha os cionn nó brúite. Is féidir é a chomhcheangal le `.Main` agus `.LgBtn`.
- `.Btn.Multiline`: Déantar téacs fada a thiontú go línte nua go huathoibríoch, agus méadaíonn airde an chnaipe de réir an ábhair; tá sé oiriúnach d'oireachtaí taobh le taobh ar scáileáin chaola.
- `.BtnC`: cnaipe uirlíse snámhach ciorclach `44x44px`, ag tacú le `.Sm` (cnaipe beag dlúth `28x28px`), agus áitfhásta deilbhín `.Ico` ionsuite
- `.BtnP`：comhroinneann an cnaipe pilléad téacs ar bhonn gloine capsaileach céanna le `.BtnC` (`44px` ar airde, le leithead atáirgthe go huathoibríoch), agus seasann `.A` don mhír reatha (le scáth infhillte)
- `.BtnIco`: cnaipe deilbhín líneach `32x32px` (coiscthe brú go huathoibríoch)
