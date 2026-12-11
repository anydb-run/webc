---
Regular ifodasiz holatlar mashinasi: Markdown va ehtiyoj bo'yicha MathML dizayni
date: 2026-12-02T10:00:00Z
---

# Regular ifodasiz holatlar mashinasi: Markdown va ehtiyoj bo'yicha MathML dizayni

Birinchi ekrandagi paket hajmini nazorat qilish va murakkab regular ifodalarning orqaga qaytish xarajatlarini bartaraf etish uchun, `ui/markdown` ichida tahlilni to'liq belgi kodlari asosidagi holatlar mashinasiga quramiz va formulalar mavjud bo'lsa, `ui/math` modulini ehtiyoj bo'yicha kechiktirilgan yuklaymiz.

## Asosiy ish jarayoni

1. Birinchi qatorni skanerlash va Frontmatter kalit-qimmat juftliklarini ajratib olish, asl hujjat sarlavhasi hamda sana metama'lumotlarini saqlab qolish
2. Blok darajasidagi holatlar mashinasi sarlavhalar, GFM jadvallari, vazifa ro'yxatlari, GitHub Alert hamda `$$...$$` formula bloklarini aniqlaydi
3. Qator ichidagi skanerlash orqali orqaga qaytirilgan belgili kodlar, havolalar, ta'kidlangan matnlar hamda `$...$` qator ichi formulalari aniqlanadi va `has_math` belgisi chiqariladi
4. XSS xavfsizlik tozaligi doirasida xavfli teglar va protokol atributlari filtrlanib, so'ngra ehtiyoj bo'yicha `ui/math` hamda o'z serverida joylashtirilgan `math.woff2` shrifti ulanadi
