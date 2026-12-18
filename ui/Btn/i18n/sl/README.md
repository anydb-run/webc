# Sistem enotnih gumbov iz tekočega stekla

Na podlagi žetonov `Lg` zagotavlja enotne standardne gumbe, glavne akcijske gumbe, opozorilne gumbe, okrogle orodne gumbe in gumbe z ikonicami v vrstici.

## Primer uporabe

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Opis slogovnih razredov

- `.Btn`：običajen stekleni kapsulasti gumb, ki podpira modifikatorje `.Main`（glavna modra barva）、`.Err`（opozorilna rdeča barva）in `.Pill`（zaobljena kapsula iz tekočega stekla）
- `.BtnC`：okrogli plavajoči orodni gumb velikosti `44x44px`, ki podpira `.Sm`（`28x28px` kompakten okrogel gumb）in ima vgrajeno mesto za ikono `.Ico`
- `.BtnP`: z `.BtnC` deli isti nabor steklenih kapsulastih osnov za besedilne gumbe (visok `44px`, širina se prilagaja), `.A` označuje trenutni element (vdolbena senca)
- `.BtnIco`：gumb z ikono v vrstici velikosti `32x32px`（samodejno preprečuje stiskanje）
