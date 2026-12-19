# Stiluri pentru insigne de numărare și pastile de stare

Insignă-capsulă miniatură sticloasă, pur stilizată (`.Badge`), care împărtășește cu `.BtnC`/`.BtnP` suprafața sticloasă (`--bg-ctl`), chenarul subțire ca un fir de păr și umbra difuză; compunere implicită a cifrelor cu lățime egală și variante semantice integrate: standard, principală, succes și avertizare.

## Puncte cheie de integrare

După importarea stilurilor, adăugați `Badge` la nodul de numărare. Pentru a actualiza cantitatea, modificați direct textul; pentru a schimba starea, înlocuiți clasele precum `Ok`, `Err` etc., fără a fi nevoie de inițializare sau abonare. Când utilizați culori pentru a indica starea, păstrați și descrierea textuală.

## Exemple de utilizare

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descrierea claselor de stil

- `.Badge`: insignă-capsulă sticloasă de bază pentru numărătoare (înălțime `20px`), cu activat `tabular-nums` pentru cifre de lățime egală
- `.Badge.Main`: etichetă de text cu contur în culoarea principală
- `.Badge.Ok`: etichetă de text cu contur verde
- `.Badge.Err`: etichetă de text cu contur roșu
