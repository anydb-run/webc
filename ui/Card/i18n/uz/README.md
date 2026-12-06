# Uzluksiz xiralashtirilgan shisha kartalar va roʻyxatlar

Yarim shaffof shisha teksturali havola/amaliyot kartalari hamda moslashuvchan toʻr roʻyxatlari; sichqoncha ustiga keltirilganda oʻng tomonda ingichka strelka paydo boʻladi va faol holat yorqinlashtirishni qoʻllab-quvvatlaydi.

## Ishlatish namunasi

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Komponentni bir bosishda nusxalash', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametrlar va eksport

- Standart eksport `Card(dom, item_li, onPick)`: karta toʻrini joylashtiradi; har bir element `[name, brief, href?]` koʻrinishida boʻlib, `[setList, unmount, setActive]` ni qaytaradi.
- Nomli eksport `cardOne(dom, name, brief, href, onTap)`: bitta kartani joylashtiradi va `unmount()` ni qaytaradi.
