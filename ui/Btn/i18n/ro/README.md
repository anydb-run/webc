# Sistem unificat de butoane din sticlă lichidă

Pe baza token-urilor de design `Lg`, oferă butoane standard, butoane de acțiune principală, butoane de avertizare, butoane instrumentale rotunde și butoane cu pictograme inline, toate conform unor specificații unificate.

## Exemple de utilizare

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Descrierea claselor de stil

- `.Btn`: butoane standard de tip capsulă din sticlă, care acceptă modificatorii `.Main` (albastru principal), `.Err` (roșu de avertizare) și `.Pill` (pastilă rotunjită din sticlă lichidă)
- `.BtnC`: butoane instrumentale rotunde, flotante, de `44x44px`, care acceptă `.Sm` (butoane rotunde compacte de `28x28px`) și includ un spațiu rezervat pentru pictogramă `.Ico`
- `.BtnP`: Buton text de tip pastilă, care partajează aceeași bază de capsulă de sticlă cu `.BtnC` (înălțime `44px`, lățime adaptivă), `.A` indică elementul curent (umbră concavă)
- `.BtnIco`: butoane inline cu pictograme, de `32x32px` (previn automat suprapunerea)
