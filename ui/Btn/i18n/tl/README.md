# Sistema ng Pinag-isang Button ng Liquid Glass

Batay sa `Lg` design token, nagbibigay ito ng mga button na may pinagsama-samang espesipikasyon: regular na button, primary action button, warning button, bilog na tool button, at inline icon button.

## Mga pangunahing punto sa pag-integrate

Sa entry point ng component, i-import ang `./ui/Btn/_.js`. Ang mga button event ay i-bind ng caller. Kapag ipinadala na ang request, itakda ang `button.disabled = true`, at pagkatapos nito, ibalik ang estado batay sa status ng negosyo. Habang nagpapatuloy ang countdown ng verification code, dapat manatiling disabled ang button. Ang mga icon button ay kailangang magbigay ng nababasang label.

## Halimbawa ng Paggamit

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Paliwanag sa mga Style Class

- `.Btn`: Regular na glass capsule button, sumusuporta sa mga modifier na `.Main` (pangunahing asul), `.Err` (pulang warning), at `.Pill` (bilugang liquid glass pill)
- Ang `.Btn.Add` ay nagpapakita ng plus sign bago ang teksto na sumasabay sa kulay ng teksto; mananatili itong nakikita kapag naka-hover o napindot. Maaari itong pagsamahin sa `.Main` at `.LgBtn`.
- Ang `.Btn.Multiline`: Awtomatikong magli-wrap ang mahabang teksto, at tataas ang button ayon sa nilalaman; angkop ito para sa magkatabing operasyon sa makitid na screen.
- `.BtnC`: Bilog na floating tool button na `44x44px`, sumusuporta sa `.Sm` (kompaktong maliit na bilog na button na `28x28px`), at may built-in na `.Ico` icon placeholder
- `.BtnP`: isang text pill button na nagbabahagi ng iisang glass capsule base na may `.BtnC` (`44px` taas, adaptive na width), ang `.A` ay tumutukoy sa kasalukuyang item (inset shadow)
- `.BtnIco`: Inline icon button na `32x32px` (auto anti-squish)
