# Stiluri pentru insigne de numărare și pastile de stare

Insignă minimalistă tip pastilă, pur stilizată (`.Badge`), cu aliniere implicită a cifrelor în tabular, incluzând variante semantice standard, principale, de succes și de avertizare.

## Exemple de utilizare

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descrierea claselor de stil

- `.Badge`: pastilă de numărare de bază, gri, cu colțuri rotunjite, cu cifre de lățime fixă `tabular-nums`
- `.Badge.Main`: etichetă de stare principală, albastră, ușor transparentă
- `.Badge.Ok`: etichetă pozitivă, verde, ușor transparentă
- `.Badge.Err`: etichetă de avertizare, roșie, ușor transparentă
