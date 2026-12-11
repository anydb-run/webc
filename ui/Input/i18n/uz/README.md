# Suzib yuruvchi yorliqli suyuq shisha kirish maydoni

Sof CSS asosida ishlab chiqilgan suzib yuruvchi yorliqli kirish maydoni: kirish bo'sh bo'lganda yorliq markazda joylashib o'rinbosar ko'rsatma vazifasini bajaradi, fokuslanganda yoki mazmun mavjud bo'lganda esa silliq ravishda kichrayib yuqoriga ko'tarilib yuqori yorliqqa aylanadi; shuningdek yengil ulash funksiyasi taqdim etiladi, til almashtirilganda yorliq va ko'rsatmalarni o'sha joyda yangilaydi, kirish mazmuni va fokus yo'qolmasdan.

## Ishlatish misoli

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

Statik HTML sahifasida ham quyidagi tuzilmani bevosita yozib sof CSS uslublaridan foydalanish mumkin:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Interfeyslar va parametrlar

- `Input(dom, val = '', type = 'text', cls = '')`: `dom` ga `<label class="Input">` ni ulaydi va `[ipt, set, unmount]` ni qaytaradi
- `ipt`: asosiy `<input>` elementi; uning `.value` qiymatini bevosita o'qish yoki yozish, shuningdek `.disabled = true` deb belgilash mumkin
- `set(label, hint?)`: suzib yuruvchi yorliq matnini o'sha joyda yangilaydi; `hint` uzatilganda fokuslangandagi ikkilamchi ko'rsatmani ham yangilaydi (uzatilmaganda yoki bo'sh qiymat bo'lganda CSS holat almashtirilishini ta'minlash uchun avtomatik ravishda `' '` saqlanadi)
- `unmount()`: tugunni uzib tozalaydi

## Uslub sinflari va holatlar tavsifi

- `.Input`: standart balandligi `52px` bo'lgan suyuq shisha suzib yuruvchi kirish maydoni; RTL mantiqiy joylashuv va fokuslangandagi yaltiroq halvani qo'llab-quvvatlaydi
- `.Input.Sm`: kompakt `42px` balandlik va `10px` yumaloq burchakli variant; asboblar paneli hamda shakllarning birlashtirilgan qatorlari uchun mos
- `.Input.Mono`: kirish mazmuni monospatsiyali `--font-mono` shriftiga almashtiriladi, yorliq esa oddiy sans-serif shriftida saqlanadi
- `.Input.Err`: xato tekshiruvi holati; chegaralar, fokus halvasi, kursor va suzib yuruvchi yorliq ogohlantirish rangidagi qizilga almashtiriladi
- `input:disabled`: bekor qilingan holatdagi yarim shaffof kulrang fon va bekor qilingan kursorni avtomatik ifodalaydi
