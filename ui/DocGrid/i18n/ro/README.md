# Schiță de layout pentru document responsiv și aliniere a paginii

Sistem de grilă responsiv pur stilistic, care reutilizează token-urile de layout `Lg` pentru a oferi cadrul de aliniere cu lățime maximă `.PageW`, standardele de aranjament pentru document cu trei coloane (`.DocGrid`) și demonstrația cu două coloane (`.Col2`).

## Puncte cheie de integrare

Importați stilurile la punctul de intrare al paginii și inserați nodurile existente în ordinea: bară laterală stângă, conținut, cuprins. Dacă nu există cuprins, adăugați `NoToc` containerului; dacă nu există bară laterală, adăugați `NoSide`. Comutarea breakpointurilor este gestionată de CSS, iar pagina nu necesită înregistrarea unui ascultător de redimensionare a ferestrei.

## Exemple de utilizare

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Descrierea claselor de stil

- `` `.PageW` ``: reutilizează `--w-max` (implicit `1360px`) și `--pad-x`, menținând alinierea stânga-dreapta la nivel de pixeli cu `.Nav` (conținutul din panoul lateral etc. nu mai necesită compensare prin margini negative)
- `.DocGrid` face ca conținutul principal să ocupe lățimea rămasă între cele două bare laterale. Lățimea maximă a barei laterale este `236px`, a cuprinsului `216px`, fiind limitate, respectiv, la `34%` și `24%` din lățimea containerului. Când lățimea viewportului nu depășește `1100px`, `.Toc` din dreapta este ascunsă; când nu depășește `760px`, layout-ul se restrânge la o singură coloană.
- `.DocGrid.NoSide`: layout cu două coloane atunci când nu există navigare în stânga
- `.DocGrid.NoToc`: în absența cuprinsului din dreapta, eliberează coloana dreaptă, permițând zonei principale de text să utilizeze lățimea rămasă (compatibil cu combinații precum `.WideSide` și `.NoSide`)
- `.DocGrid.WideSide` mărește lățimea maximă a barei laterale la `252px`, fiind potrivită pentru carduri de cronologie. Când lățimea viewportului nu depășește `1180px`, cuprinsul este ascuns; când nu depășește `860px`, layout-ul se restrânge la o singură coloană.
- `.Col2` folosește Flex pentru a face ca cele două subcoloane `.Col` să aibă aceeași lățime. Când lățimea viewportului nu depășește `900px`, cele două coloane sunt aranjate una sub cealaltă.
