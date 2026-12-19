# Sistemi i unifikuar i butonave me xham të lëngshëm

Bazuar në tokenet e dizajnit `Lg`, ofron butona standard, butona kryesorë veprimi, butona paralajmërimi, butona rrumbullakët valos për vegla dhe butona me ikona brenda rreshtit, të gjithë me specifikime të unifikuara.

## Pika kryesore të integrimit

Importoni `./ui/Btn/_.js` në hyrjen e komponentit. Ngjarjet e butonit lidhen nga pala që e thërret. Kur dërgohet kërkesa, vendosni `button.disabled = true` dhe, pas përfundimit, rikthejeni sipas gjendjes së biznesit. Kur numërimi mbrapsht i kodit të verifikimit është ende në proces, butoni duhet të mbetet i çaktivizuar. Butonat me ikonë duhet të ofrojnë një etiketë të lexueshme.

## Shembuj përdorimi

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Shpjegim i klasave të stilit

- `.Btn`: Buton kapsule standard prej xhami, mbështet modifikuesit `.Main` (blu kryesore), `.Err` (e kuqe paralajmëruese) dhe `.Pill` (pilulë rrumbullakët prej xhami të lëngshëm)
- `.Btn.Add` shfaq një shenjë plus përpara tekstit, me ngjyrë që ndryshon sipas ngjyrës së tekstit; mbetet e dukshme gjatë mbajtjes së treguesit dhe shtypjes. Mund të kombinohet me `.Main` dhe `.LgBtn`.
- `.Btn.Multiline`: teksti i gjatë rreshtohet automatikisht, butoni shtohet në lartësi sipas përmbajtjes; i përshtatshëm për veprime anash në ekrane të ngushta.
- `.BtnC`: Buton rrumbullakët valos për vegla me përmasa `44x44px`, mbështet `.Sm` (buton i vogël kompakt rrumbullakët, `28x28px`), me vendmbajtës të integruar `.Ico` për ikonë
- `.BtnP`: buton pilule me tekst që ndanë bazën e njëjtë me kapsulë xhami me `.BtnC` (`44px` lartësi, gjerësi e vetëpërshtatshme), `.A` tregon elementin aktual (hije e brendshme)
- `.BtnIco`: Buton me ikonë brenda rreshtit me përmasa `32x32px` (parandalon automatikisht presionin)
