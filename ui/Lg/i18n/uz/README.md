# Suyuq shisha asosiy materiali va dizayn tokenlari

Butun sayt uchun yagona `:root` CSS vizual va tartib oʻzgaruvchilari tokenlarini, shuningdek `.Lg` yarim shaffof suyuq shisha yuzasi sinfini taqdim etadi; host tomonidan oʻzgaruvchilarni qayta yozish orqali mavzu va sahifa kengligini bir bosishda sozlashni qoʻllab-quvvatlaydi.

## Ishlatish misoli

```js
const panel = $div('Lg')
```

## Ichki o'zgaruvchanlar va uslublar

- Rang tokenlari: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Yuzaki gradatsiya va sarlavha teksturası: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, shuningdek yagona belgilangan qayta ishlatiladigan gradatsiyalar `--bg-ctl` (tugma/sechuvchi shisha sirti), `--bg-err` (ogohlantirish qizili), `--bg-hint` (mavzu rangining och tusi), `--bg-lift`/`--bg-lift-hot` (och rangli ko'tarilgan sirt va sushuv holati), `--bg-code` (kod foni); komponentlar ularni bevosita `var(--bg-*)` orqali chaqiradi, endi har bir komponent alohida zaxira gradatsiya yozmaydi
- Tuzilma va ritm tokenlari: `--w-max` (global maksimal konteyner kengligi, standart `1360px`), `--pad-x` (stol kompyuterida `24px` / mobil qurilmada `16px`), `--sp-sec` (bo'lim sarlavhasi ustidagi bo'shliq `16px` / mobil qurilmada `14px`), `--nav-top` (yuqoriga yapishuvchi yon panelning yuqori siljishi `68px`, `:root.NavHide` yig'ilgan holatda avtomatik ravishda `16px` ga o'zgaradi)
- Uslub sinfi `.Lg`: yarim shaffof xira shisha foni, yupqa chegarasi va yuqori qismdagi ichki yorug'lik
