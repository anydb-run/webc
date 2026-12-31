# Suyuq shisha asosiy materiali va dizayn tokenlari

Butun sayt uchun yagona `:root` CSS vizual va tartib oʻzgaruvchilari tokenlarini, shuningdek `.Lg` yarim shaffof suyuq shisha yuzasi sinfini taqdim etadi; host tomonidan oʻzgaruvchilarni qayta yozish orqali mavzu va sahifa kengligini bir bosishda sozlashni qoʻllab-quvvatlaydi.

## Integrirovka asosiy nuqtalari

Shisha materiali ishlatilgan komponentning kirish nuqtasida `./ui/Lg/_.js` faylni import qiling. Konteynerga to'g'ridan-to'g'ri `Lg` klassini qo'shing yoki komponent uslubida quyidagi o'zgaruvchilardan foydalaning. Mavzu qoplamalari mos konteynerga joylashtiriladi, JavaScript callback'larini ro'yxatga olish shart emas.

## Ishlatish misoli

```js
const panel = $div('Lg')
```

## Umumiy ikonkalar

`mask-image` orqali `--ico-chevron` (singari strelka), `--ico-check` (tasdiqlash belgisi) yoki `--ico-clear` (doira shaklidagi tozalash) o'zgaruvchilaridan foydalaniladi, `currentColor` matn rangini kuzatishda ishlatiladi. Singari strelka o'ng tomonga yo'nalgan holatda bo'ladi. `scale var(--ico-forward-x) 1` qiymati o'rnatilganda oldinga, `scale var(--ico-back-x) 1` qiymati o'rnatilganda orqaga yo'nalish ko'rsatiladi. Yo'nalish eng yaqin `dir="rtl"` yoki `dir="ltr"` konteyerga amal qiladi.

## Ichki o'zgaruvchanlar va uslublar

- Rang tokenlari: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Yuzaki gradatsiya va sarlavha teksturası: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, shuningdek yagona belgilangan qayta ishlatiladigan gradatsiyalar `--bg-ctl` (tugma/sechuvchi shisha sirti), `--bg-err` (ogohlantirish qizili), `--bg-hint` (mavzu rangining och tusi), `--bg-lift`/`--bg-lift-hot` (och rangli ko'tarilgan sirt va sushuv holati), `--bg-code` (kod foni); komponentlar ularni bevosita `var(--bg-*)` orqali chaqiradi, endi har bir komponent alohida zaxira gradatsiya yozmaydi
- Tuzilma va ritm tokenlari: `--w-max` (global maksimal konteyner kengligi, standart `1360px`), `--pad-x` (stol kompyuterida `24px` / mobil qurilmada `16px`), `--sp-sec` (bo'lim sarlavhasi ustidagi bo'shliq `16px` / mobil qurilmada `14px`), `--nav-top` (yuqoriga yapishuvchi yon panelning yuqori siljishi `68px`, `:root.NavHide` yig'ilgan holatda avtomatik ravishda `16px` ga o'zgaradi)
- `.Lg` yarim shaffof soyitilgan shisha fon, ingichka chegarani va yuqoridagi yorug'lik effektini taqdim etadi.
- `.LgPanel` ochiladigan tarmoqcha uchun chegarani, soyani va ko'rinish maydoni o'lcham chegaralashini taqdim etadi. `.LgOption` Flex yordamida variant nomini va yordamchi matnni ustunlar bo'ylab joylashtiradi.
- `.LgEllipsis` mavjud kenglikdan oshib ketadigan yagona qator matnni uch nuqta bilan ko'rsatadi. Juftlashtirilgan Flex konteyner ichiga joylanganda, qiymish kerak bo'lgan ota elementga `min-width: 0` o'rnatiladi.
