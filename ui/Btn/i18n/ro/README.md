# Sistem unificat de butoane din sticlă lichidă

Pe baza token-urilor de design `Lg`, oferă butoane standard, butoane de acțiune principală, butoane de avertizare, butoane instrumentale rotunde și butoane cu pictograme inline, toate conform unor specificații unificate.

## Puncte cheie de integrare

Importați `./ui/Btn/_.js` în punctul de intrare al componentei. Evenimentele butonului sunt legate de către apelant. La trimiterea cererii, setați `button.disabled = true`, iar la finalizare, restabiliți starea în funcție de contextul de business. Butonul trebuie să rămână dezactivat cât timp numărătoarea inversă a codului de verificare este în desfășurare. Butoanele cu pictograme trebuie să ofere o etichetă lizibilă.

## Exemple de utilizare

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Descrierea claselor de stil

- `.Btn`: butoane standard de tip capsulă din sticlă, care acceptă modificatorii `.Main` (albastru principal), `.Err` (roșu de avertizare) și `.Pill` (pastilă rotunjită din sticlă lichidă)
- `.Btn.Add` afișează un semn plus înaintea textului, a cărui culoare se schimbă odată cu textul; rămâne vizibil la trecerea cu mouse-ul și la apăsare. Poate fi combinat cu `.Main` și `.LgBtn`.
- `.Btn.Multiline`: textul lung se transferă automat pe rând nou, iar înălțimea butonului crește în funcție de conținut; potrivit pentru operațiuni aliniate pe ecrane înguste.
- `.BtnC`: butoane instrumentale rotunde, flotante, de `44x44px`, care acceptă `.Sm` (butoane rotunde compacte de `28x28px`) și includ un spațiu rezervat pentru pictogramă `.Ico`
- `.BtnP`: Buton text de tip pastilă, care partajează aceeași bază de capsulă de sticlă cu `.BtnC` (înălțime `44px`, lățime adaptivă), `.A` indică elementul curent (umbră concavă)
- `.BtnIco`: butoane inline cu pictograme, de `32x32px` (previn automat suprapunerea)
