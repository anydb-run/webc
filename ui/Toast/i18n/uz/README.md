# Yigʻishtirilgan yengil xabar toast paneli (oddiy va xato holatlarini qoʻllab-quvvatlaydi)

Ekraning yuqori o‘ng burchagida qo‘lda yopiladigan yoki avtomatik ravishda yo‘qoladigan xabar panjaralarini ustma-ust joylang.

## Ulashish bo‘yicha asosiy nuqtalar

Bir matnli xabar uchun `toast(msg)` yoki `toastErr(msg)` dan foydalaning. Ichki amallarni joylashtirish kerak bo‘lsa, `toastRender(render)` dan foydalaning; `render(body, close)` tozalash funksiyasini qaytarishi mumkin. Uzoq davom etuvchi bildirishnomalar uchun muddatni 0 ga qo‘ying va qaytarilgan yopish funksiyasini saqlab, vazifa tugaganda uni chaqiring.

## Ishlatish namuni

```js
toast('Oʻzgarishlar saqlandi', 3)
toastRender((body, close) => {
  body.textContent = 'Ўзлаштирилган мазмун'
  close()
})
toastErr('Tarmoq soʻrovi muvaffaqiyatsiz')
```

## Parametrlar va eksport

- `toast(msg, timeout_s = 5, dom = null)`: соф матнли хабарламани кўрсатади ва `close()` ёпиш функциясини қайтаради; `timeout_s = 0` бўлганда автоматик ёпилмайди
- `toastRender(render, timeout_s = 5, dom = null)`: `render(body, close)` орқали мазмунни ўзлаштириб, тозалаш функциясини қайтаради
- `toastErr(msg, timeout_s = 5, dom = null)`: умумий пастки бажаришдан фойдаланиб, қизил хато услубидаги матнли хабарламани кўрсатади
- Default eksport `toast` bilan bir xil
