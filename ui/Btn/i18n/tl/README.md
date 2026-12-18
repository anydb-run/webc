# Sistema ng Pinag-isang Button ng Liquid Glass

Batay sa `Lg` design token, nagbibigay ito ng mga button na may pinagsama-samang espesipikasyon: regular na button, primary action button, warning button, bilog na tool button, at inline icon button.

## Halimbawa ng Paggamit

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Paliwanag sa mga Style Class

- `.Btn`: Regular na glass capsule button, sumusuporta sa mga modifier na `.Main` (pangunahing asul), `.Err` (pulang warning), at `.Pill` (bilugang liquid glass pill)
- `.BtnC`: Bilog na floating tool button na `44x44px`, sumusuporta sa `.Sm` (kompaktong maliit na bilog na button na `28x28px`), at may built-in na `.Ico` icon placeholder
- `.BtnP`: isang text pill button na nagbabahagi ng iisang glass capsule base na may `.BtnC` (`44px` taas, adaptive na width), ang `.A` ay tumutukoy sa kasalukuyang item (inset shadow)
- `.BtnIco`: Inline icon button na `32x32px` (auto anti-squish)
