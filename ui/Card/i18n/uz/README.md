# Uzluksiz xiralashtirilgan shisha kartalar va roʻyxatlar

Yarim shaffof shisha teksturali havola/amaliyot kartalari hamda moslashuvchan toʻr roʻyxatlari; sichqoncha ustiga keltirilganda oʻng tomonda ingichka strelka paydo boʻladi va faol holat yorqinlashtirishni qoʻllab-quvvatlaydi.

## Ishlatish namunasi

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Komponentni bir bosishda nusxalash', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametrlar va eksport

- Илгари `Card(dom, item_li, onPick)` функцияси кўрсатилган: карточкалар тармоғини жойлаштириш, ҳар бир элемент `[name, brief, href?]` шаклида, қайтариладиган қиймат `[setList, setActive, unmount]`
- Nomli eksport `cardOne(dom, name, brief, href, onTap)`: bitta kartani joylashtiradi va `unmount()` ni qaytaradi.
