# Bir ayarı dəyişdirin

Mətinə klikləməklə, keçidə klikləməklə və ya fokuslanıb boşluq düyməsinə basmaqla keçidi dəyişmək mümkündür. Keçid yerli yoxlama qutusundan istifadə edir və formaların göndərilməsini, sıfırlanmasını və klaviatura idarəetməsini dəstəkləyir.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Mövcud avatar')
```

- `Switch(dom, checked, onChange)` default olaraq bağlıdır. İstifadəçi keçidi dəyişdikdə, boolean dəyər ötürən ixtiyari `onChange(checked)` çağırılır.
- `init(text)` görünən etiketi və ekran oxuyucusu adını təyin edir. Dil dəyişdirilərkən bu funksiya yenidən çağırıla bilər, keçidin vəziyyəti isə dəyişməz qalır.
- Vəziyyəti oxumaq və ya təyin etmək üçün `input.checked` istifadə edin. Kodla verilən dəyər geri çağırmanı tetikləməz. Keçidi müvəqqəti deaktiv etmək üçün `input.disabled = true` təyin edin.
- Node-ları və hadisə dinləyicilərini silmək üçün `unmount()` çağırın.
