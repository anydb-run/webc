# Adaptív ikon-gombsáv

Futtassa a `webc add DropBar` parancsot. A gombsáv sorrendben egy sor kör alakú ikont jelenít meg. Ha nincs elegendő hely, az utolsó helyen háromszög alakú gomb jelenik meg, amelyre kattintva a [DropGrid](https://webc.site/zh/ui/DropGrid) bontható ki. A konténer szélesebbé válásakor további gombok kerülnek vissza a sorba.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('További bejelentkezési módok', ['Google', 'GitHub', 'Apple'])
```

- A `DropBar(dom, item_li, cls?)` egy konténert, egy `[visszahívás, ikon-osztálynév]` listát és egy opcionális gombsáv-stílusosztályt fogad. Az ikon stílusa, pl. `.Google > .Ico`, egyszerre érvényes a sorban és a panelen.
- A `init(title, label_li, aria_li?)` beállítja a kibontási gomb képernyőolvasó nevét, a panel szövegét és az opcionális sorbeli gombok képernyőolvasó szövegét. A harmadik paraméter elhagyásakor a panel szövege kerül újrafelhasználásra.
- Az `unmount()` megszakítja a méretfigyelést, bezárja a felugró panelt, és eltávolítja a gombokat.
