# Suyuq shishali pastga ochiluvchi tanlovchi

Sof funksiya asosida sozlangan muzlatilgan shisha effektli suzuvchi pastga ochiluvchi tanlov boshqaruv elementi; ish vaqtida variantlar matnini dinamik yangilash, klaviatura yo‘nalish tugmalari bilan almashtirish va tashqi tomondan bosish orqali yopishni qo‘llab-quvvatlaydi.

## Ishlatish misoli

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`: joylash uchun host-nod
- `opt_li`: variant koroteg'lar ro'yxati `[[value, label, meta?], ...]`, `meta` — o'ng tomonda xiralashtirilgan yordamchi matn (masalan, boblar soni), teng kenglikdagi raqamlar ishlatiladi
- `val`: standart tanlangan qiymat
- Variant tugunlarida `data-val` (qiymat), `.OptTxt` (matn) va ixtiyoriy `.OptMeta` (yordamchi matn) mavjud; bu klondan keyin DOM asosida qayta faollashtirishni osonlashtiradi
- `onChange(val)`: variant o‘zgarganda ishga tushadigan callback
- `{ setVal, getVal, setOpts, unmount }` ni qaytaradi: qiymatni belgilash, qiymatni olish, variantlarni dinamik yangilash va komponentni yechish hamda tozalash funksiyalari
