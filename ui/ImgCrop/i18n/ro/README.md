# Selectați zona de decupare pe imaginea originală

Faceți clic pe miniatura de sus pentru a încerca decuparea imaginii originale în cinci rapoarte de aspect diferite. La schimbarea exemplului, chenarul de selecție revine în centrul imaginii. Pictograma de încărcare de mai jos permite selectarea unei imagini locale.

Imaginea originală umple proporțional lățimea zonei de decupare. Când înălțimea imaginii depășește 40% din înălțimea ferestrei de vizualizare, aceasta poate fi derulată; pe dispozitivele mobile, puteți glisa în sus sau în jos din afara chenarului de selecție. Butoanele de previzualizare și încărcare rămân întotdeauna sub zona de decupare.

Trageți chenarul de selecție pentru a-i ajusta poziția, trageți oricare dintre colțuri sau folosiți două degete pentru a-i ajusta dimensiunea. Faceți clic în afara chenarului pentru a-l muta în acel loc. Mai jos se afișează în timp real o previzualizare a avatarului circular; la export se păstrează cele patru colțuri ale pătratului.

## Dimensiunea minimă de decupare

Al patrulea parametru al funcției `ImgCrop(dom, url, onReady?, min_size?)` reprezintă lungimea minimă a laturii chenarului de decupare pe imaginea originală, exprimată în pixeli, transmisă ca număr întreg pozitiv. Valoarea implicită este calculată pe baza unui avatar de 128 px afișat pe un ecran de 2x, rezultând o latură minimă de 256 de pixeli. Toate dispozitivele folosesc același standard, iar valoarea transmisă se aplică direct.

De exemplu, `ImgCrop(dom, url, undefined, 320)` impune ca chenarul de selecție să aibă cel puțin 320 × 320 de pixeli. Dacă oricare dintre laturile imaginii originale este mai mică de 320 de pixeli, interfața solicită selectarea unei alte imagini. Pentru a vă asigura că imaginea exportată de 512 × 512 nu mărește imaginea originală, transmiteți `512`.

## Salvarea imaginii

Butoanul de salvare se află în formularul exterior. Când utilizatorul face clic pe salvare, codul apelant extrage rezultatul decupării prin funcția `file()`.

După ce imaginea originală este focalizată, utilizați tastele direcționale pentru a muta chenarul de selecție; mențineți apăsată tasta Shift pentru ajustări fine, pixel cu pixel. Folosiți tasta plus pentru a mări chenarul și tasta minus pentru a-l micșora.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` poate fi adresa avatarului curent sau o adresă temporară a unui fișier local. Imaginile de pe domenii diferite necesită ca serviciul de imagini să permită paginii curente să le acceseze prin CORS. Faceți clic pe pictograma de încărcare din dreapta previzualizării pentru a selecta din nou o imagine JPG, PNG sau WebP.
- `onReady(ready)` este opțional. Transmiteți `false` la începutul încărcării sau la schimbarea imaginii. În timpul decodării imaginii se afișează [Load](https://webc.site/zh/ui/Load); `true` se transmite abia după ce dimensiunea este conformă și previzualizarea este randată.
- `stage` afișează imaginea originală și chenarul de selecție și preia focusul de la tastatură. `canvas` afișează previzualizarea decupată.
- `file()` returnează asincron un fișier PNG de 512 × 512. Dacă imaginea nu este încă pregătită, se returnează `null`. Componenta se ocupă doar de decupare; încărcarea este gestionată de codul apelant.
- `unmount()` elimină componenta și eliberează adresele temporare generate la schimbarea imaginii. Adresele temporare transmise trebuie eliberate de codul apelant după demontare.
