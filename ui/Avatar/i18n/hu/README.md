# Kör alakú profilképek

Futtassa a `webc add Avatar` parancsot. A profilkép a fiókok listájában vagy a személyes adatok között jelenik meg; a képet középre vágva, kör alakban mutatja.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- A `Avatar(dom, url, alt?)` csatolja a képet, és eltávolító függvényt ad vissza. Ha a kép mellett már megjelenik a becenév, az alternatív szöveget kihagyja.
- Ha nincs profilképcím, nem kell csatolni. Sikertelen betöltés esetén az összetevő automatikusan eltávolítja magát; nem jelenít meg kezdőbetűt, helyettesítő képet vagy sérült képet.
- Statikus profilképekhez a `avatarClass(dom, cls, alt?)` név szerinti exportált függvény szolgál. Állítsa be a `.Avatar.Sunset` elemet a `background-image: url('./svg/sunset.svg')` értékkel, majd hívja meg az `avatarClass(host, 'Sunset', 'Mira')` függvényt. A visszatérési érték szintén eltávolító függvény.
- Az alapértelmezett átmérő 40 pixel; a méret a tartályon a `--avatar-size` beállításával módosítható. Az oldal elhagyásakor hívja meg az `unmount()` függvényt.

Az [Auth](https://webc.site/zh/ui/Auth) a fiókok listájának opcionális profilképcímét használja. A profilkép a fióksor végén jelenik meg. A kijelentkezett fiókoknál szürke szűrőt alkalmaz, a többi fiók képe pedig eredeti színét őrzi.
