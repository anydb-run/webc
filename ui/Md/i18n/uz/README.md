# Yengil xavfsiz Markdown renderlash komponenti

Markdown matnini uzluksiz kanvas joylashuvi tugunlariga renderlaydi, xavfli havola protokollarini filtrlaydi va `Code` kod bloklari hamda nusxalash tugmasini ichiga joylashtiradi.

## Foydalanish misoli

```js
const [setMd, unmount] = Md(host, '# Sarlavha\n\nAsosiy mazmun')
```

## Parametrlar va eksportlar

- Standart eksport `Md(dom, md_text)`: hujjat konteynerini ulaydi va `[setMd, unmount]` ni qaytaradi
- Nomlangan eksport `mdSplit(md_text)`: birinchi qatordagi `# ` belgisini qisqacha mazmun sifatida ajratib oladi va `[brief, body]` ni qaytaradi
- Nomlangan eksport `mdRender(host, md_text)`: mazmunni to‘g‘ridan-to‘g‘ri belgilangan tugunga renderlaydi va tozalash funksiyasini qaytaradi
- `mdHydrate(root)` funksiyasini nomlang: statik renderlangan `pre.MdCode` kod bloklarini avtomatik ravishda konteyner bilan o‘rab, `Copy` nusxalash tugmasini ulaydi va bekor qilish funksiyasini qaytaradi
