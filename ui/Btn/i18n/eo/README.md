# Unueca butona sistemo de likva vitro

Surbaze de la dezajnaj jetonoj `Lg`, provizante butonojn de unueca speco: normajn butonojn, ĉefajn agobutonojn, avertajn butonojn, rondajn ilbutonojn kaj enliniajn ikonbutonojn.

## Ekzemploj de uzo

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Klarigoj pri stilklasoj

- `.Btn`：Norma vitra kapsulbutono, kiu subtenas la modifilojn `.Main`（ĉefa bluo）、`.Err`（averta ruĝo）kaj `.Pill`（rondika likv-vitra pilolo）
- `.BtnC`：`44x44px` ronda flua ilbutono, kiu subtenas `.Sm`（`28x28px` kompaktan ronden butonon），kun enkonstruita `.Ico`-ikon-loktenilo
- `.BtnIco`：`32x32px` enlinia ikonbutono（aŭtomate kontraŭas kunpremiĝon）
