# Нууц үгийг харах боломжтой оролтын хээс

`webc add InputPassword`-ийг ажиллуулна. Компонент нь [Input](https://webc.site/zh/ui/Input)-ийн хөвөгч шошго болон уугуул оролтын хээснүүдийг дахин ашиглана. Баруун талын нүдний дүрсийг дарж харуулах, нуух горимыг солих бөгөөд оролтын утга болон курсорын байрлалыг хадгална.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Шинэ нууц үг', 'Шинэ нууц үгээ оруулна уу')
```

- `InputPassword(dom, value?, cls?)` нь нууц үгийг анхнаас нуух, эхлэх утга нь хоосон. `cls` нь `Sm`, `Err` зэрэг [Input-ийн хэв маягийг](https://webc.site/zh/ui/Input) дэмжинэ.
- Нэвтрэхдээ анхнаас `current-password` ашиглана. Бүртгэх эсвэл нууц үгийг шинэчлэх үед `input.autocomplete`-ийг `new-password` болгож тохируулна.
- `init(label, hint?)` нь шошго болон фокусын зааврыг нэг дор шинэчилнэ. Зааврыг өгөөгүй бол хуучин зааврыг устгана. Үүнийг `$i18n` колбэк дотор дуудаж болно. Харах товчийн дэлгэц уншигчийн текстийг компонент өөрөө шинэчилнэ.
- `input.disabled = true` гэж тохируулбал харах товчийг нуух болно. `unmount()`-г дуудбал нууц үгийг цэвэрлэж, элемент болон сонсогчдыг устгана.
