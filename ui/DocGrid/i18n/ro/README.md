# Schiță de layout pentru document responsiv și aliniere a paginii

Sistem de grilă responsiv pur stilistic, care reutilizează token-urile de layout `Lg` pentru a oferi cadrul de aliniere cu lățime maximă `.PageW`, standardele de aranjament pentru document cu trei coloane (`.DocGrid`) și demonstrația cu două coloane (`.Col2`).

## Exemple de utilizare

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Descrierea claselor de stil

- `` `.PageW` ``: reutilizează `--w-max` (implicit `1360px`) și `--pad-x`, menținând alinierea stânga-dreapta la nivel de pixeli cu `.Nav` (conținutul din panoul lateral etc. nu mai necesită compensare prin margini negative)
- `.DocGrid`: cele trei coloane umplu complet `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); pe ecranele înguste, `.Toc` din dreapta se pliază automat și se transformă într-o singură coloană
- `.DocGrid.NoSide`: layout cu două coloane atunci când nu există navigare în stânga
- `.DocGrid.NoToc`: în absența cuprinsului din dreapta, eliberează coloana dreaptă, permițând zonei principale de text să utilizeze lățimea rămasă (compatibil cu combinații precum `.WideSide` și `.NoSide`)
- `.DocGrid.WideSide`: lărgește coloana din stânga (`--w-side-wide`, potrivit pentru cuprins de tip carduri cronologice); sub `860px` se pliază într-o singură coloană
- `.Col2`: container cu două coloane de lățime egală (se utilizează împreună cu subcoloanele `.Col`); sub `900px` se pliază într-o singură coloană
