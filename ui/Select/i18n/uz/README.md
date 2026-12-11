# Suyuq shishali pastga ochiluvchi tanlovchi

Sof funksiya asosida sozlangan muzlatilgan shisha effektli suzuvchi pastga ochiluvchi tanlov boshqaruv elementi; ish vaqtida variantlar matnini dinamik yangilash, klaviatura yo‘nalish tugmalari bilan almashtirish va tashqi tomondan bosish orqali yopishni qo‘llab-quvvatlaydi.

## Ishlatish misoli

```js
const { setVal, getVal, setOpts, unmount } = Select(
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
- `{ setVal, getVal, setOpts, unmount }` ni qaytaradi: qiymatni belgilash, qiymatni olish, variantlarni dinamik yangilash va komponentni yechish hamda tozalash funksiyalari
