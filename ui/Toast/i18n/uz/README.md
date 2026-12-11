# Yigʻishtirilgan yengil xabar toast paneli (oddiy va xato holatlarini qoʻllab-quvvatlaydi)

Ekraning yuqori o‘ng burchagida qo‘lda yopiladigan yoki avtomatik ravishda yo‘qoladigan xabar panjaralarini ustma-ust joylang.

## Ishlatish namuni

```js
toast('Oʻzgarishlar saqlandi', 3)
toastErr('Tarmoq soʻrovi muvaffaqiyatsiz')
```

## Parametrlar va eksport

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: toast panelini koʻrsatadi va `close()` yopish funksiyasini qaytaradi; `timeout_s = 0` boʻlganda avtomatik yopilmaydi
- `toastErr(msg_or_render, timeout_s = 5, dom)`: qizil rangli xato uslubidagi toast panelini koʻrsatadi
- Default eksport `toast` bilan bir xil
