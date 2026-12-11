# Skaičiaus ženkliukų ir būsenos kapsulių stilius

Minimalistinis, tik stiliaus kapsulinis ženkliukas (`.Badge`), pagal numatytuosius nustatymus naudojantis fiksuoto pločio skaitmenų išdėstymą, su įprastu, pagrindinės spalvos, sėkmės ir įspėjimo semantiniais variantais.

## Naudojimo pavyzdys

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stiliaus klasių aprašymas

- `.Badge`: bazinis pilkas, su apvaliais kampais skaičiaus kapsulinis ženkliukas, su įgalintu `tabular-nums` fiksuoto pločio skaitmenimis
- `.Badge.Main`: pagrindinės mėlynos spalvos, šviesiai skaidrus būsenos žymuo
- `.Badge.Ok`: žalios spalvos, šviesiai skaidrus teigiamas žymuo
- `.Badge.Err`: raudonos spalvos, šviesiai skaidrus įspėjamasis žymuo
