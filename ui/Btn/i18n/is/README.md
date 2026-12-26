# Samræmt hnappakerfi úr fljótandi gleri

Á grundvelli `Lg`-hönnunartákn boðir kerfið samræmda staðla fyrir reglulega hnappa, aðalvirkjanarhnappa, viðvörunarhnappa, hringlaga verkfærahnappa og táknhnappa í textalínu.

## Lykilatriði við inntak

Í inngangi þáttarins skal innleiða `./ui/Btn/_.js`. Atburðir hnappsins eru bundnir af kallanda. Þegar beiðni er send skal stilla `button.disabled = true` og endurstilla eftir viðskiptastöðu þegar henni lýkur. Hnappurinn skal vera óvirkur meðan talningu staðfestingarkóðans stendur áfram. Táknhnappar þurfa að fá lesanlega merkingu.

## Notkunardæmi

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Skýring á stílflokkum

- `.Btn`: Reglulegur glerkapslahnappur, styður skreytingarmerkin `.Main` (aðalblár), `.Err` (rauður viðvörun) og `.Pill` (hrjúf fljótandi glerkúla)
- `.Btn.Add` sýnir plúsmerki fyrir framan textann en litur þess fylgir lit textans. Merkið er áfram sýnilegt þegar farið er yfir hnappinn eða þrýst er á hann. Má sameina við `.Main` og `.LgBtn`.
- `.Btn.Multiline`: Langur texti fer sjálfkrafa yfir á næstu línu en hnappurinn hækkar í takt við efnið. Hentar fyrir hliðstæða aðgerðir á þröngum skjá.
- `.BtnC`: `44x44px` hringlaga fljótandi verkfærahnappur, styður `.Sm` (`28x28px` samþjappaður lítill hringhnappur), innbyggð `.Ico`-táknstæði
- `.BtnP`：Deilir sömu grunngrunni úr glerkapslum og `.BtnC` fyrir textahylkjahnappa (`44px` á hæð, með breidd sem aðlagast sjálfkrafa), þar sem `.A` táknar núverandi atriði (innfelld skuggamynd)
- `.BtnIco`: `32x32px` táknhnappur í textalínu (sjálfvirk þjöppunarhindrun)
