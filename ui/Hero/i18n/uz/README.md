# Moslashuvchan bosh sahifa birinchi ekran joylashuvi

Keng ekranlarda chapga sarlavha, qisqa tanishuv va amallar tugmalari, oʻngga logotip joylashtiriladi. Tor ekranlarda logotip va sarlavha yonma-yon markazga, qisqa tanishuv va tugmalar alohida qatorda joylanadi. Joylashuvni almashganda asl tugunlar va animatsiya progressi saqlanadi.

## Integresiya namunasi

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Sunʼiy intellekt uchun yaratilgan yangi dasturlash paradigmasi</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Barcha komponentlar</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Hujjatlar</a>
      </div>
    </div>
  </div>
</section>
```

## Ishlatish boʻyicha asosiy nuqtalar

- Komponent faqat uslubni taqdim etadi, oʻrnatish funksiyasini chaqirish shart emas. Logotip rasm yoki kanvasga ega konteyner boʻlishi mumkin. Interaktivlik va tozalash foydalanuvchi zimmasida.
- Qisqa tanishuv va amallar hududi yutqazilishi mumkin. Tor ekranlarda ikkita tugma teng kenglikka ega, bitta tugma amallar hududini toʻliq egallaydi. Uzun matn qator almashishi mumkin.
- Ildiz tugunida `--hero-title` va `--hero-title-sm` orqali keng va tor ekranlar uchun sarlavha shrift oʻlchamini sozlang. Asosiy tugma `--bg-main` dan foydalanadi.

## Brend so'zbelgisidan foydalanish

Ildiz tugunga `Branded` qo'siling. `<h1><span>Brand nomi</span></h1>` orqali sarlavha matnini saqlab qo'ling va `--hero-aspect` ni so'z belgisi en-balandlik nisbatiga o'rnating. So'z belgisi SVG manba kodi JS orqali `?raw` import qilib [Word3d](../../../Word3d/i18n/zh/README.md) ga o'tkaziladi; `--hero-word` endi ishlatilmaydi. Tor ekranlarda umumiy kenglikdan oraliqni ayirib, so'z belgisi en-balandlik nisbatiga bir qo'shgan qiymatga bo'ling — bu ikonka va so'z belgisi uchun umumiy balandlikni beradi. Ikonka to'rt tomonida teng shaffof bo'shliq bo'lsa, `--hero-inset` orqali bitta tomon bo'shliq ulushini belgilang. Keng ekranda ikonkalar chap kontent balandligi bo'yicha joylashtiriladi, joy yetarli bo'lmasa o'lcham cheklanadi. Chop etish va majburiy rang rejimida asl sarlavha ko'rsatiladi.

`--hero-wide` va `--hero-narrow` mos ravishda keng ekranda xitoycha matn hududining va tor ekranda butun kontent guruhining maksimal kengligini boshqaradi. Qisqacha tanishuvda `--hero-ink` va `--hero-edge` yordamida matn yuzi va pastki qirra ranglari sozlanadi. Shablon ildiz tarmoqchada joriy tarjima uzunligiga asosan birinchi ekran uchun boshlang'ich qiymat sifatida `--hero-chars` taqdim etadi; `heroView` yoqilganda sofskript komponenti [textFit](../../../textFit/i18n/zh/README.md) bir vaqtning o'zida o'rnatiladi va ekrandan tashqaridagi xonadonda o'lchash hamda dinamik dasturlash orqali har bir til uchun kenglikka eng mos `--hero-size` avtomatik hisoblanadi. Xitoy to'liq katakli harflari minimal 16 piksel, tor ekranda maksimal 22 piksel, keng ekranda maksimal 26 piksel; qisqalar harflar orasidagi bo'shliqlar orqali tekislanadi.

Ikonka bilan birga harakatlanish kerak bo'lsa, [Uch o'lchamli so'z belgisi](../../../Word3d/i18n/zh/README.md) sarlavha tuzilmasidan foydalaning. Statik zaxira rasm [Stage3d](../../../Stage3d/i18n/zh/README.md) tomonidan JS orqali uzatiladi va kerak bo'lganda ulashtiriladi. [Uch o'lchamli tavsif](../../../Text3d/i18n/zh/README.md) o'qish tartibida chiziladi va so'z belgisi bilan bir vaqtda rang solinadi. Dinamik effektlar o'chiрилgan holda asl matn ko'rsatiladi.
