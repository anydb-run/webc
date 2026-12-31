---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Regular ifodasiz holatlar mashinasi: Markdown va ehtiyoj bo'yicha MathML dizayni

Birinchi ekrandagi paket hajmini nazorat qilish va murakkab regular ifodalarning orqaga qaytish xarajatlarini bartaraf etish uchun, `ui/markdown` ichida tahlilni to'liq belgi kodlari asosidagi holatlar mashinasiga quramiz va formulalar mavjud bo'lsa, `ui/math` modulini ehtiyoj bo'yicha kechiktirilgan yuklaymiz.

## Asosiy ish jarayoni

1. Birinchi qatorni skanerlash va Frontmatter kalit-qimmat juftliklarini ajratib olish, asl hujjat sarlavhasi hamda sana metama'lumotlarini saqlab qolish
2. Blok darajasidagi holatlar mashinasi sarlavhalar, GFM jadvallari, vazifa ro'yxatlari, GitHub Alert hamda `$$...$$` formula bloklarini aniqlaydi
3. Qator ichidagi skanerlash orqali orqaga qaytirilgan belgili kodlar, havolalar, ta'kidlangan matnlar hamda `$...$` qator ichi formulalari aniqlanadi va `has_math` belgisi chiqariladi
4. XSS хавфсизлиги учун хавфли теглар ва протокол атрибутларини тозалаш ҳамда фильтрлашдан сўнг, эҳтиёжга қараб `ui/math` модули орқали `18s` математика шрифти стилларини динамик юклаш мумкин (бунинг учун `site.nt` файлидаги `math.font` конфигурациясидан фойдаланиш мумкин)
