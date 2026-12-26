# Kўp manbali buyruqlarni almashtirish paneli

`Tab`, `Select`, `Code` va `store` elementlarini birlashtirgan murakkab buyruqlarni ko'rsatish paneli; vkladka sarlavhasiga tusiruvchi ro'yxat variantlarini joylashtirish, buyruq chiqarilmalari bilan real vaqt rejimida o'zaro bog'lashni va mahalliy afzalliklarni saqlab qolishni qo'llab-quvvatlaydi.

## Ulashish bo'yicha asosiy jihatlar

Har bir yorliq `renderCmd(value)` funksiyasini taqdim etishi kerak, ya'ni joriy tanlovga mos buyruq satrini qaytaradi. Tushirib ochiladigan tanlovlar bo'lmasa, bo'sh ro'yxat uzatiladi. Yorliq va tushirib ochiladigan ro'yxat alohida saqlash kalitlaridan foydalanadi. Tashqi parametrlar o'zgargach, buyruqlarni qayta hisoblash uchun `refresh()` chaqiriladi, yukdan olinganda esa `unmount()` chaqiriladi.

## Ishlatish misoli

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Onlayn',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lokal',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Parametr va qaytariladigan qiymatlar

- `dom`: joylashtiriladigan ustun tuguni
- `tab_li`: tab qatorlari ro'yxati `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, unda `opt_li` — `[[value, label, meta?], ...]` qatorlari ro'yxati
- `active_val`: dastlab faollashtiriladigan vkladka kaliti
- `store_key`: ixtiyoriy vkladka tanlovi saqlanadigan kalit nomi
- Qaytaradi `[setLabels, refresh, unmount]`: vkladka sarlavhalarini dinamik yangilash, buyruq mazmunini majburiy yangilash va yuklab olishni to'xtatish funksiyalari
