# Bir xil konteyner ichida oldinga va ortga o'tish

Har safar keyingi sahifani ochganda, avvalgi sahifadagi tugunlar va tinglovchilar avval tozalanadi. Ortga qaytganda, belgilangan funksiya sahifani qayta yaratadi; parollar, tekshirish kodlari kabi shakl ma'lumotlari keshlanmaydi.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Tafsilotlar' : 'Ro'yxat', 'Ro'yxatga qaytish')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Tafsilotlarni ko'rish')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` yangi sahifani joylaydi va `[header, un_li]` ni qaytaradi. Joriy sahifani tozalash funksiyasi `un_li` ga qo'shiladi.
- Sarlavha kerak bo'lsa, `header()` ni bir marta chaqiring. Matnni yangilash uchun `init(title, backLabel)` dan foydalaning yoki yorliqlar panelini `head` ga joylang. `setBack(fn)` orqali ortga qaytish amaliyotini o'zgartiring; `undefined` berilsa, ortga qaytish tugmasi yashiriladi.
- `nav.back()` ortga qaytish tugmasini bosish bilan bir xil ta'sirga ega. Konteynerdan chiqish uchun `nav.unmount()` ni chaqiring.
