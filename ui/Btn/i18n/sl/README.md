# Sistem enotnih gumbov iz tekočega stekla

Na podlagi žetonov `Lg` zagotavlja enotne standardne gumbe, glavne akcijske gumbe, opozorilne gumbe, okrogle orodne gumbe in gumbe z ikonicami v vrstici.

## Ključne točke integracije

V vhodno točko komponente uvozite `./ui/Btn/_.js`. Dogodke gumbov veže kličalec. Ob pošiljanju zahtevka nastavite `button.disabled = true`, po koncu pa stanje obnovite glede na poslovno logiko. Gumb naj ostane onemogočen, dokler se odštevanje potrditvene kode še izvaja. Ikonski gumbi morajo imeti berljivo oznako.

## Primer uporabe

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Opis slogovnih razredov

- `.Btn`：običajen stekleni kapsulasti gumb, ki podpira modifikatorje `.Main`（glavna modra barva）、`.Err`（opozorilna rdeča barva）in `.Pill`（zaobljena kapsula iz tekočega stekla）
- `.Btn.Add` pred besedilom prikaže znak plus, katerega barva se spreminja skupaj z barvo besedila; ob lebdenju in pritisku ostane viden. Je združljiv z `.Main` in `.LgBtn`.
- `.Btn.Multiline`: dolgo besedilo se samodejno preliva, višina gumba se prilagaja vsebini; primeren je za hkratne operacije na ozkih zaslonih.
- `.BtnC`：okrogli plavajoči orodni gumb velikosti `44x44px`, ki podpira `.Sm`（`28x28px` kompakten okrogel gumb）in ima vgrajeno mesto za ikono `.Ico`
- `.BtnP`: z `.BtnC` deli isti nabor steklenih kapsulastih osnov za besedilne gumbe (visok `44px`, širina se prilagaja), `.A` označuje trenutni element (vdolbena senca)
- `.BtnIco`：gumb z ikono v vrstici velikosti `32x32px`（samodejno preprečuje stiskanje）
