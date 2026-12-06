# Yengil native dropdown tanlovchisi

Shaffof native `select` elementining ustiga neytral shisha effektlari bilan bezatilgan yengil dropdown komponenti; u stol kompyuterlari va mobil qurilmalardagi native pop-up tajribasini birdek qo‘llab-quvvatlaydi.

## Ishlatish misoli

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`: joylash uchun host-nod
- `opt_li`: variantlar ro‘yxati; matnli massiv yoki `[value, label]` ko‘rinishidagi ikki o‘lchamli massivni qo‘llab-quvvatlaydi
- `val`: standart tanlangan qiymat
- `onChange(val)`: variant o‘zgarganda ishga tushadigan callback
- Qaytariladigan qiymat `[setVal, getVal, unmount]`: qiymatni belgilash, olish va unmount qilish funksiyalari
