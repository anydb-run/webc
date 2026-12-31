# Yengil xavfsiz Markdown renderlash komponenti

Markdown matnini uzluksiz kanvas joylashuvi tugunlariga renderlaydi, xavfli havola protokollarini filtrlaydi va `Code` kod bloklari hamda nusxalash tugmasini ichiga joylashtiradi.

## Ulanish nuqtiyalari

Konteyner va Markdown matnini uzatish orqali asosiy matnni ko'rsatish mumkin; kod bloklari va nusxalash tugmasini komponent o'rnatadi. Agar chaqiruvchi statik HTML allaqachon yaratgan bo'lsa, `mdHydrate(root)` orqali kod bloklarini boshqaruvga oling va asosiy matnni takroran renderlashning oldini oling.

## Foydalanish misoli

```js
const [setMd, unmount] = Md(host, '# Sarlavha\n\nAsosiy mazmun')
```

Kod matni darhol ko'rsatiladi. Kod bloki uchun `Code` va `Copy` yuklanadi, kutish vaqtida yuqori o'ng burchakda kichik `Load` ko'rsatiladi. Yuklash muvaffaqiyatsiz bo'lsa ham matnni qo'lda tanlash mumkin. [markdown](https://webc.site/zh/ui/markdown) ning `mdOptions()` orqali renderlash parametrlarini yaratib, to'rtinchi parametr sifatida uzating. Mavzuni yangilash uchun `setMd(next_md, next_opt)` ni chaqiring, olib tashlashda `unmount()` ni chaqiring.

## Bir xil hujjatdagi bir nechta oqim diagrammalari

Har bir diagramma alohida `mermaid` kod bloki ichida yoziladi. Birinchi diagramma rendererning yuklanishini boshlaydi, qolgan diagrammalar esa bir martalik yuklanishdan foydalanadi. Kutish davomida har bir diagramma joyida [Load](../Load/) ko'rsatiladi. Oqim diagrammalari bo'lmagan maqolalarda renderer yuklanmaydi.

Misol uchun, quyidagi ikkita diagrammada bir xil tugun raqamlaridan foydalanish mumkin, ular bir-biriga ta'sir qilmaydi.

```mermaid
flowchart LR
  A[Maqolani tahrirlash] ==>|Saqlash| B[Sahifa yaratish]
```

```mermaid
graph LR
  A[Sahifa ochish] ==>|Zaruratga qarab yuklash| B[Oqim diagrammasini ko'rsatish]
```

Modulni yuklash muvaffaqiyatsiz bo'lsa, diagramma turi qo'llab-quvvatlanmasa yoki diagrammada tugunlar bo'lmasa, tegishli manba kodi saqlanib qoladi. Asosiy matnni yangilagan yoki komponentni o'chirib tashlagandan keyin ham eski yuklash topshiriqi yangi kontentni o'zgartirmaydi.

## Parametrlar va eksportlar

- Standart eksport `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: hujjat konteynerini o'rnatadi va `[setMd, unmount]` ni qaytaradi. `setMd(next_md, next_opt)` asosiy matn va parametrlarni almashtiradi.
- `codeMount(host, code, lang)` yordamida kod bloklarini o'zgartirish mumkin. `host` — kod bloki uchun joy egallaydigan tugun, `code` — kod matni, `lang` esa blokning til belgisi. Qaytariladigan qiymatning ikkinchi elementi o'chirish funksiyasi sifatida ishlatiladi. Ushbu callback yuborilsa, oqim diagrammalari hamda barcha boshqa kod bloklari boshqaruvga olinadi.
- `opt` [markdown](https://webc.site/zh/ui/markdown) renderlash parametrlarini qabul qiladi, jumladan `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` va `font_url`.
- Ixtiyoriy qayta chaqiruv `onTitle(title)` birinchi renderda va asosiy matn har almashtirilganda birinchi qatordagi birinchi darajali sarlavhani sinxron oladi. Sarlavha bo'lmasa, bo'sh satr yuboriladi. Buni oynacha sarlavhasini yangilash uchun bevosita ishlatish mumkin.
- Agar faqat sarlavha va metama'lumotlarni o'qish kerak bo'lsa, `@webc.site/ui/markdown.js` dan `mdBrief` ni import qiling; bu komponent uslublarini yuklashdan qochish imkonini beradi.
- Ismli eksport `mdSplit(md_text = '')`: birinchi `# ` sarlavhasini tavsif sifatida ajratib oladi va `[brief, body, meta]` ni qaytaradi.
- Ismli eksport `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: mazmunni to'g'ridan-to'g'ri ko'rsatilgan tugunga renderlaydi va tozalash funksiyasini qaytaradi.
- `mdHydrate(root)` nomli eksport: statik sahifalardagi oqim diagrammalari va oddiy kod bloklari uchun tegishli renderer hamda nusxalash tugmasini yuklaydi. Qaytariladigan o'chirish funksiyasi dastlabki tugunlarni tiklaydi.
