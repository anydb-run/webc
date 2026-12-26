# Nyíllal ellátott egylapos legördülő menü

Futtassa a `webc add DropChoice` parancsot. Alkalmas arra, hogy egy rögzített címke mellett mód válthasson. A jelenlegi elem kék szöveget és balra mutató SVG nyilat használ; új megnyitáskor a fókusz a jelenlegi elemre kerül.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Bejelentkezés mobillel', ['Jelszavas bejelentkezés', 'SMS-es bejelentkezés'], 0)
```

- A `DropChoice(dom, pick_li, cls?)` sorrendben fogadja az opciók visszahívásait; a kiváltó gomb alapértelmezett stílusa `BtnIco`.
- A `init(title, label_li, index?)` beállítja a képernyőolvasó nevet, az opciók szövegét és a nulláról induló kiválasztott elem indexét. Első alkalommal alapértelmezés szerint az első elem kerül kiválasztásra. Nyelvváltásakor az index elhagyásával megőrizhető a korábbi kiválasztás.
- A kiválasztás után a menü bezárul, és a megfelelő visszahívás kerül végrehajtásra. A fókusz a felfelé és lefelé mutató nyílbillentyűkkel mozgatható, az Esc gombbal megszakítható. Az `unmount()` eltávolítja a gombot, a panelt és az eseményfigyelőket.
- Egyes egyszerű műveletekhez a [DropMenu](https://webc.site/zh/ui/DropMenu) eszközt, ikonrácsokhoz pedig a [DropGrid](https://webc.site/zh/ui/DropGrid) eszközt használja.
