# Uzluksiz xiralashtirilgan shisha kartalar va roʻyxatlar

Yarim shaffof shisha teksturali havola/amaliyot kartalari hamda moslashuvchan toʻr roʻyxatlari; sichqoncha ustiga keltirilganda oʻng tomonda ingichka strelka paydo boʻladi va faol holat yorqinlashtirishni qoʻllab-quvvatlaydi.

## Integratsiya boʻyicha asosiy nuqtalar

`Card(dom)` chaqirilib oʻrnatiladi, keyin `init(item_li, index?)` orqali oddiy havolalar koʻrsatilganda yoʻnaltirishni brauzer bajaradi. `onPick(item, index)` uzatilgach, bosish avval tanlangan elementni almashtiradi, soʻngra asl element va indeks qaytariish funksiyasiga oʻtkaziladi, navigatsiyani ilova amalga oshiradi. `setActive(-1)` orqali ajratishni tozalash, sahifadan chiqqanda `unmount()` chaqiriladi.

## Ishlatish namunasi

```js
const [init, setActive, unmount] = Card(host, openCard)
`init([['Copy', 'Bir bosishda komponentni nusxalash', '/Copy']], 0)`
```

## Parametrlar va eksport

- `Card(dom, onPick?)` qaytishda `[init, setActive, unmount]` beradi. Har bir element `[name, brief, href?]` koʻrinishida. `init` da indeks koʻrsatilmagan taqdorda, hali ham yaroqli tanlangan oʻrin saqlanib qoladi.
- Nomli eksport `cardOne(dom, name, brief, href, onTap)`: bitta kartani joylashtiradi va `unmount()` ni qaytaradi.
- `.Card > .Name` gorizontal flex joylashuvidan foydalanadi va qatorga oʻtishga imkon beradi, bu sarlavha yonida holat yorligʻini yonma-yon koʻrsatishni qulaylashtiradi
- `.Card.Draft`: qoralama holati varianti, punktir amber rangli ingichka chegara va och iliq shisha fon rangidan foydalanadi, ishlab chiqish rejimida nashr etilmagan yozuvlarni ajratish uchun
