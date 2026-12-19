# Yuqoridagi navigatsiya bilan birga oʻrnini va balandligini moslashtiradigan yopishuvchi yon panel

Yon panelga `.DocRail` klassini qoʻshing va uni asosiy matn bilan yonma-yon joylashtiring. Sahifa siljishda yon panel navigatsiya ostida qoladi, mazmuni haddan tashqari uzun boʻlsa mustaqil ravishda siljishi mumkin.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` yopishuvchi panelning oʻrnini boshqaradi, standart ravishda 82px ajratiladi.
- `--rail-gap` pastki boʻshliqni boshqaradi, standart ravishda 20px ajratiladi. Maksimal balandlik `100dvh` dan ushbu ikki masofa ayiriladi.
- [Menu](https://webc.site/zh/ui/Menu) va [Timeline](https://webc.site/zh/ui/Timeline) yon panel uslublarini oʻz ichiga oladi. Koʻp ustunli tuzilmani [DocGrid](https://webc.site/zh/ui/DocGrid) bilan birga ishlatish mumkin.
