# Suzib yuruvchi yorliqli suyuq shisha kirish maydoni

Sof CSS asosida ishlab chiqilgan suzib yuruvchi yorliqli kirish maydoni: kirish bo'sh bo'lganda yorliq markazda joylashib o'rinbosar ko'rsatma vazifasini bajaradi, fokuslanganda yoki mazmun mavjud bo'lganda esa silliq ravishda kichrayib yuqoriga ko'tarilib yuqori yorliqqa aylanadi; shuningdek yengil ulash funksiyasi taqdim etiladi, til almashtirilganda yorliq va ko'rsatmalarni o'sha joyda yangilaydi, kirish mazmuni va fokus yo'qolmasdan.

## Ulaish nuqtalari

Ulash uchun faqat konteyner yetarli. Standart bo‘yicha bo‘sh matn maydoni yaratiladi. `init(label, hint?)` bir vaqtning o‘zida suzuvchi yorliq va fokuslash ko‘rsatmasini sozlaydi; kiritiladigan qiymat, majburiylik va qo‘llab-quvvatlamaslik holatini bevosita tabiiy kirish maydoni orqali boshqarish mumkin. Formani olib tashlashdan oldin `unmount()` ni chaqiring.

Parol uchun [InputPassword](https://webc.site/zh/ui/InputPassword), tekshirish kodi uchun esa [InputCode](https://webc.site/zh/ui/InputCode) dan foydalanish mumkin. Parol maydoni ham, mavjud akkauntga bog‘langan tekshirish kodi maydoni ham `[input, init, unmount]` ni qaytaradi.

## Ishlatish misoli

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Statik HTML sahifasida ham quyidagi tuzilmani bevosita yozib sof CSS uslublaridan foydalanish mumkin:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Interfeyslar va parametrlar

- `Input(dom, val = '', type = 'text', cls = '')`: `dom` ga `<label class="Input">` ni ulaydi va `[ipt, init, unmount]` ni qaytaradi.
- `ipt`: asosiy `<input>` elementi; uning `.value` qiymatini bevosita o'qish yoki yozish, shuningdek `.disabled = true` deb belgilash mumkin
- `init(label, hint?)` matnni joyida yangilaydi, kiritilgan mazmun va fokusni saqlab qoladi. Ko‘rsatma ko‘rsatilmaganda eski ko‘rsatma tozalanadi, biroq CSS holat almashinuvi uchun zarur bo‘lgan bo‘shliq saqlanib qoladi.
- `unmount()`: tugunni uzib tozalaydi

## Uslub sinflari va holatlar tavsifi

- `.Input`: standart balandligi `52px` bo'lgan suyuq shisha suzib yuruvchi kirish maydoni; RTL mantiqiy joylashuv va fokuslangandagi yaltiroq halvani qo'llab-quvvatlaydi
- `.Input.Sm`: kompakt `42px` balandlik va `10px` yumaloq burchakli variant; asboblar paneli hamda shakllarning birlashtirilgan qatorlari uchun mos
- `.Input.Mono`: kirish mazmuni monospatsiyali `--font-mono` shriftiga almashtiriladi, yorliq esa oddiy sans-serif shriftida saqlanadi
- `.Input.Err`: xato tekshiruvi holati; chegaralar, fokus halvasi, kursor va suzib yuruvchi yorliq ogohlantirish rangidagi qizilga almashtiriladi
- `input:disabled`: bekor qilingan holatdagi yarim shaffof kulrang fon va bekor qilingan kursorni avtomatik ifodalaydi

## Qo‘shma kirish maydonlari

- `.InputStack` forma elementlarini vertikal tartibda joylashtirib, xato ko‘rsatmasini tegishli kirish maydonining darhol yonida chiqaradi. Masofani `--input-gap` orqali o‘zgartirish mumkin.
- `.InputRow` kirish maydonini hudud kodi tanlagichi, tekshirish kodi tugmasi kabi elementlar bilan bir qatorda ko‘rsatadi; kirish maydoni qolgan kenglikni egallaydi.
- `Input/action.js` dan `inputAction` standart ravishda import qilinadi va u [Btn](https://webc.site/zh/ui/Btn) bilan birgalikda ishlatiladi. `inputAction(dom, icon, value?, type?, cls?)` quyidagilarni qaytaradi: `{ input, init, row, button, unmount }`. Tugmaga ikonka sinfi nomini o‘tkazib, tugmaga kirish mumkinligi uchun nom va bosish xatti-harakatini belgilang. Parolni ko‘rsatish/berkitish kaliti va sana tanlagich ham aynan shu tuzilmadan foydalanadi.
- Qo‘shma qatorga `.InputGroup` qo‘shilganda, xato ko‘rsatmasi butun qator ostida chiqariladi. Hudud kodi, tekshirish kodi tugmasi va parolni ko‘rsatish/berkitish kaliti o‘z joyida qoladi.

## Xato ko‘rsatmalari

Kiritish paytida eski ko‘rsatma yashiriladi. To‘ldirilgan mazmun fokusdan chiqarilganda format bo‘yicha tekshiriladi; bo‘sh majburiy maydonlar yuborilganda yoki `reportValidity()` chaqirilganda ko‘rsatiladi. Bir nechta maydon bir vaqtning o‘zida xato qilsa, fokus birinchi xatoli maydonga qaytariladi. Ko‘rsatma `aria-errormessage` orqali kirish maydoniga bog‘lanadi, mavjud `aria-describedby` esa saqlanib qoladi.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Foydalanuvchi nomida @ bo‘lishi mumkin emas' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Foydalanuvchi nomi')
inputRequired(name)
```

- `inputRequired(input)` majburiylikni belgilaydi. Odatiy matn maydonida maxsus format belgilanmagan bo‘lsa, u faqat bo‘shliqdan iborat mazmunni ham to‘sib qoladi. Parolda foydalanuvchi kiritgan bo‘shliqlar saqlanib qoladi.
- `inputValidity(input, message, show?)` tabiiy tekshiruvni darhol yangilaydi va hozir ko‘rsatilayotgan ko‘rsatmani qaytaradi. Kiritish paytida ko‘rsatishni kechiktirish uchun `false` o‘tkazing; noto‘g‘ri fayl tanlanganda kabi darhol ko‘rsatish talab etiladigan holatlarda esa `true` o‘tkazing. Til almashganda ko‘rsatish holatini saqlab qolish uchun uchinchi parametrga o‘tkazmang. Bo‘sh satr maxsus xatoni tozalaydi, biroq tabiiy majburiylik va format tekshiruvi ishlab turadi.
- `Input` ko‘rsatmalarni avtomatik ravishda bog‘laydi. Mustaqil tabiiy elementlarni ulagandan keyin `const unbind = inputFeedback(input)` ni chaqirish mumkin; masalan, avatar faylini tanlagichda. Olib tashlashdan oldin `unbind()` ni chaqiring.
- Bir nechta maydon natijasini birgalikda belgilaydigan holatlar uchun `errorBox('EditError')` yordamida forma darajasidagi ko‘rsatma tugunini yaratish mumkin. Forma muvaffaqiyatsizlik paytida unga matn yozadi, qayta kiritish yoki qayta urinish paytida esa uni tozalaydi. Tarmoq xatosi va saqlash muvaffaqiyatsizligi maydonlarning tabiiy yaroqlilik holatini o‘zgartirmaydi.
