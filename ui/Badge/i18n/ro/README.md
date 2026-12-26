# Stiluri pentru insigne de numărare și pastile de stare

Badge micro în formă de pilulă, cu sticlă semitranparentă și stil pur (`.Badge`), combinând un fundal pastelat, un contur subțire și o micro-reflecție de sus; folosește implicit tipografia cifrelor cu lățime fixă la `11px` și include cinci variante semantice: implicită, culoare principală, succes, avertizare și eroare.

## Puncte cheie de integrare

După importarea stilurilor, adăugați `Badge` la nodul de numărare. Pentru a actualiza cantitatea, modificați direct textul; pentru a schimba starea, înlocuiți clasele precum `Ok`, `Err` etc., fără a fi nevoie de inițializare sau abonare. Când utilizați culori pentru a indica starea, păstrați și descrierea textuală.

## Exemple de utilizare

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descrierea claselor de stil

- `.Badge`: pilulă de bază cu efect de sticlă pentru numărătoare (înălțime `20px`, mărime font `11px`), cu cifre de lățime fixă `tabular-nums` activat
- `.Badge.Main`: etichetă cu fundal pastelat și contur în culoarea principală
- `.Badge.Ok`: etichetă cu fundal pastelat verde și contur
- `.Badge.Warn`: etichetă cu fundal pastelat chihlimbar și contur
- `.Badge.Err`: etichetă cu fundal pastelat roșu și contur
