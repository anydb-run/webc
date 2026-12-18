# Stiluri pentru insigne de numărare și pastile de stare

Insignă-capsulă miniatură sticloasă, pur stilizată (`.Badge`), care împărtășește cu `.BtnC`/`.BtnP` suprafața sticloasă (`--bg-ctl`), chenarul subțire ca un fir de păr și umbra difuză; compunere implicită a cifrelor cu lățime egală și variante semantice integrate: standard, principală, succes și avertizare.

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
