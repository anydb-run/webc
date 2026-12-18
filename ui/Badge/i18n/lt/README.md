# Skaičiaus ženkliukų ir būsenos kapsulių stilius

Gryno stiliaus stiklinis mikro apvalus ženklelis (`.Badge`), dalijantis stiklinį paviršių (`--bg-ctl`), plonytį apvadą ir švelnų šešėlį su `.BtnC`/`.BtnP`; pagal numatymą – proporcingo pločio skaitmenų išdėstymas, įmontuoti įprasto, pagrindinės spalvos, sėkmės ir įspėjimo semantiniai variantai.

## Naudojimo pavyzdys

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stiliaus klasių aprašymas

- `.Badge`: bazinis stiklinis skaitiklio ženklelis (`20px` aukščio), su `tabular-nums` proporcingo pločio skaitmenimis
- `.Badge.Main`: pagrindinės spalvos apvadu pažymėtas tekstinis ženklelis
- `.Badge.Ok`: žaliu apvadu pažymėtas tekstinis ženklelis
- `.Badge.Err`: raudonu apvadu pažymėtas tekstinis ženklelis
