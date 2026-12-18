# Samræmt hnappakerfi úr fljótandi gleri

Á grundvelli `Lg`-hönnunartákn boðir kerfið samræmda staðla fyrir reglulega hnappa, aðalvirkjanarhnappa, viðvörunarhnappa, hringlaga verkfærahnappa og táknhnappa í textalínu.

## Notkunardæmi

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Skýring á stílflokkum

- `.Btn`: Reglulegur glerkapslahnappur, styður skreytingarmerkin `.Main` (aðalblár), `.Err` (rauður viðvörun) og `.Pill` (hrjúf fljótandi glerkúla)
- `.BtnC`: `44x44px` hringlaga fljótandi verkfærahnappur, styður `.Sm` (`28x28px` samþjappaður lítill hringhnappur), innbyggð `.Ico`-táknstæði
- `.BtnP`：Deilir sömu grunngrunni úr glerkapslum og `.BtnC` fyrir textahylkjahnappa (`44px` á hæð, með breidd sem aðlagast sjálfkrafa), þar sem `.A` táknar núverandi atriði (innfelld skuggamynd)
- `.BtnIco`: `32x32px` táknhnappur í textalínu (sjálfvirk þjöppunarhindrun)
