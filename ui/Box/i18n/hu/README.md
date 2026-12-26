# Modális pop-up ablak (támogatja a fedőréteget, a bezáró gombot és az Esc billentyűvel történő bezárást)

A pop-up ablak középre van igazítva, a kártya tartalma testreszabható. A kártya alján lévő kör alakú bezárógombra vagy a fedőrétegre kattintva zárható be. Több egymásra helyezett pop-up ablak esetén az `Esc` billentyű csak a legfelsőt zárja be.

## Beágyazott kártyák

A `boxCard(cls?)` függvénnyel létrehozhatók a pop-up ablakkal azonos megjelenésű kártyák. A `$add(dom, card)` függvénnyel illeszthetők be az oldalba, tartalmukat a hívó fél csatolja. A beágyazott kártyákhoz nem tartozik fedőréteg, bezárógomb vagy billentyűzetfigyelés, ezért formanyomtatványok előnézetéhez alkalmasak.

## Már kötött pop-up ablakok

- A [Confirm](https://webc.site/zh/ui/Confirm) a `await Confirm(标题, 说明)` segítségével várja meg a felhasználó megerősítését.
- A [BoxMd](https://webc.site/zh/ui/BoxMd) a `await BoxMd(url)` segítségével jelenít meg Markdown-dokumentumokat.
- Az [Auth](https://webc.site/zh/ui/Auth) inicializálja a fiókkezelést, a szükséges bejelentkezési módok regisztrálása után pedig közvetlenül meghívja az `await authOpen()` függvényt.
- A [Captcha](https://webc.site/zh/ui/Captcha) esetén használja a `const [, open] = init(load, submit)` kifejezést, majd hívja meg az `await open()` függvényt.
- Az [I18n](https://webc.site/zh/ui/I18n) és a [Search](https://webc.site/zh/ui/Search) rendre az `i18nOpen` és a `searchOpen` függvényeket biztosítja; meghívásuk után visszaadja a kézi bezáráshoz szükséges függvényt.

## Várakozás a felhasználói műveletre

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Megerősítés'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

A `boxOpen(render, cls, signal?, dom?)` függvényben a `done()` meghívása az engedélyezést jelenti, és `true` értéket ad vissza. A fedőréteg, a bezárógomb, az Esc vagy a megszakítási jel esetén `false` értéket ad vissza. Bezáráskor előbb eltávolítja a tartalmat, visszaállítja az eredeti fókuszt, majd befejezi a várakozást.

## A pop-up ablakok és eredményeik kezelése

- A `boxDialog(render, cls, dom?)` függvény `[result, close]` értéket ad vissza. A `done(value)` meghívásával lezárható a művelet és visszaadható az üzleti eredmény; a `close()` meghívásakor az `await result` értéke `false` lesz.
- A `boxScope(dialog)` függvény `[open, dismiss]` értéket ad vissza. Az `await open(...args)` várakozik az eredményre. A tartozékos oldal eltávolításakor a `dismiss()` meghívása csak az adott oldalon megnyitott pop-up ablakokat zárja be, az már elküldött üzleti műveletek továbbra is végrehajtódnak.

## A bezárás saját kezű kezelése

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Súgóüzenet')
  $add(card, title)
  return () => {}
})
```

## Paraméterek magyarázata

- Az alapértelmezés szerint exportált `Box(render, dom?, cls?, onClose?, closable?)` függvény a kézi bezáráshoz szükséges `close()` függvényt adja vissza.
- `render(card, boxClose)`：bekapcsolja a pop-up tartalmát, és visszaadhatja a tisztítási zárlatot
- A célkonténerhez való csatolás, alapértelmezés szerint a `$root()` használata
- `cls`: A `.Box` gyökércsomóhoz hozzáadott további osztálynév (például a `Wide` széles pop-up ablakhoz)
- Az ablak bezárása után futtató értesítési callback-függvény
- `closable`: Megadja, hogy engedélyezett-e a fedőréteg-kattintás, a bezárógomb és az `Esc` billentyűvel történő bezárás; alapértelmezetten `true`
