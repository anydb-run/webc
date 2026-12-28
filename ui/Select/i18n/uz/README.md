# Suyuq shishali pastga ochiluvchi tanlovchi

Sof funksiya asosida sozlangan muzlatilgan shisha effektli suzuvchi pastga ochiluvchi tanlov boshqaruv elementi; ish vaqtida variantlar matnini dinamik yangilash, klaviatura yo‘nalish tugmalari bilan almashtirish va tashqi tomondan bosish orqali yopishni qo‘llab-quvvatlaydi.

## Ulashish nuqtalari

Bir bandidi `[value, label, meta?]` ko‘rinishida ifodalanadi. Foydalanuvchi tanlashidan so‘ng `onChange(value)` ishga tushadi. Dastur `setVal(value)` ni chaqirganda odatda sessiz yangilanadi, sinxron xabarnoma kerak bo‘lsa `setVal(value, true)` yuboriladi. `init(opt_li, val?)` variantlar va tanlangan qiymatni sinxron yangilaydi; qiymat ko‘rsatilmaganda hali amaldagi tanlov saqlanadi, aks holda birinchi band tanlanadi, yechib olishda `unmount()` chaqiriladi.

## Ishlatish misoli

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`: joylash uchun host-nod
- `opt_li`: variant koroteg'lar ro'yxati `[[value, label, meta?], ...]`, `meta` — o'ng tomonda xiralashtirilgan yordamchi matn (masalan, boblar soni), teng kenglikdagi raqamlar ishlatiladi
- `val`: standart tanlangan qiymat
- Variant tugunlarida `data-val` (qiymat), `.OptTxt` (matn) va ixtiyoriy `.OptMeta` (yordamchi matn) mavjud; bu klondan keyin DOM asosida qayta faollashtirishni osonlashtiradi
- `onChange(val)`: variant o‘zgarganda ishga tushadigan callback
- `Select(dom, onChange?)` `{ init, setVal, getVal, unmount }` ni qaytaradi. `getVal()` joriy qiymatni o‘qiydi, `init` `onChange` ni ishga tushirmaydi.
