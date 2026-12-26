# WebC haqida

WebC `@webc.site/*` asosiy primitivlar paketlari va `ui/` taqsimlanadigan modullaridan tashkil topadi hamda「SEO uchun mos kontentni statik holda to'g'ridan-to'g'ri chiqarish, interaktiv imkoniyatlarni alohida orollar orqali gidratsiya qilish」arxitektura chegarasiga rioya qiladi.

## Formulalarni zarur bo'lganda renderlashni tekshirish

Bu sahifada matematik formulalar mavjud; qurish va ishlab chiqish serveri ularni avtomatik ravishda aniqlab, ehtiyoj bo‘yicha `site.nt` sozlamasidagi matematik shrift uslublarini (`18s` uchun alohida `m.css`) hamda asl MathML teglarini kiritadi; formulalar bo‘lmagan sahifalarda esa formulalar bilan bog‘liq skriptlar yoki shriftlarni yuklashga oid hech qanday xarajat yuzaga kelmaydi.

Satr ichidagi energiya tenglamasi $E = mc^2$ va ko'taruvchi kuch formulasi $L = \frac{1}{2}\rho v^2 S C_L$, shuningdek, Gauss integrali:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Arxitektura qatlamlari

| Qatlam | Katalog | Vazifasi |
| :--- | :--- | :--- |
| Pastki primitivlar | `pkg/` | Web DOM primitivlari, kompilyatsiya davridagi i18n, Rsbuild, SSG dvigateli |
| Taqsimlanadigan modullar | `ui/` | Uslub primitivlari, sof JS vositalari, interaktiv komponentlar, nol regulyar ifodali Markdown va MathML |
| Saytlar guruhini yig'ish | `site/` | `site.nt` routing qoidalari, Pug skelet shablonlari, yengil dinamik orollar |
