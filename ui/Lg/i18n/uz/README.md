# Suyuq shisha asosiy materiali va dizayn tokenlari

Butun sayt uchun yagona `:root` CSS vizual va tartib oʻzgaruvchilari tokenlarini, shuningdek `.Lg` yarim shaffof suyuq shisha yuzasi sinfini taqdim etadi; host tomonidan oʻzgaruvchilarni qayta yozish orqali mavzu va sahifa kengligini bir bosishda sozlashni qoʻllab-quvvatlaydi.

## Ishlatish misoli

```js
const panel = $div('Lg')
```

## Ichki o'zgaruvchanlar va uslublar

- Rang tokenlari: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Yuza gradienti va sarlavha fakturasi: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Tartib va ritm tokenlari: `--w-max` (global maksimal konteyner kengligi, standart `1360px`), `--inset-x` (kapsula/yon panel optik ichki chekinish kompensatsiyasi `21px`), `--pad-x` (desktop `24px` / mobil `16px`), `--sp-sec` (boʻlim sarlavhasi ustidagi boʻsh joy `16px` / mobil `14px`), `--nav-top` (yopishqoq yon panelning yuqori siljishi `68px`, `:root.NavHide` yigʻilgan holatda avtomatik `16px` ga oʻtadi)
- Uslub sinfi `.Lg`: yarim shaffof xira shisha foni, yupqa chegarasi va yuqori qismdagi ichki yorug'lik
