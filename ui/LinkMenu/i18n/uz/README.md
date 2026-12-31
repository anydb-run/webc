# Yuqori panel tashqi havola menyu

Kod boʻjtash platformalari, ijtimoiy tarmoq hisoblari yoki boshqa tashki havolalarni bitta tugmaga joylashtiring. Har bir havola yangi yoqada ochiladi, shuningdek brauzerning oʻng tugma menyusidan manzilni nusxalash mumkin.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` havolalarni uzatilgan tartibda koʻrsatadi. Har bir element `[kalit_ismi, manzil]` koʻrinishida boʻlib, ishonchli HTTP yoki HTTPS manzilini uzating.
- Boʻsh roʻyxatda tugma koʻrsatilmaydi. Bitta element boʻlsa, ikonkani bosish orqali havola toʻgʻridan-toʻgʻri ochiladi. Bir nechta element boʻlsa, tugmani bosing yoki yuqori/pastki strelka tugmalarini bosib menyuni oching, keyin strelka tugmalari bilan tanlang va Enter bilan oching. Esc bosish orqali yoping va fokusni tugmaga qaytaring.
- `github` va `atomgit` oʻz ikonkasi va platforma nomiga ega. Boshqa kalitlar uchun standart ravishda zanjir ikonkasi va kalit nomi koʻrsatiladi. Kalit nomi havolaning CSS klass nomi ham hisoblanadi, `:is(.LinkMenu.bsky, .LinkMenu .bsky)` orqali `--link-icon: url('./svg/bsky.svg')` ni sozlash mumkin.
- `$i18n` callbackida `init(menyu_nomi, havola_nomlari_roʻyxati)` ni chaqirish mumkin, u avvalgi tartibda nomlarni yangilaydi va fokusni saqlab qoladi. Nomlar roʻyxati keltirilmagan holida standart nomlar ishlatiladi. Bitta havola uchun roʻyxatdagi birinchi element tugma nomi sifatida ishlatiladi.
- `unmount()` menyuni yopadi, elementlarni va eshittiruvchilarni olib tashlaydi, takroran chaqirish mumkin.
