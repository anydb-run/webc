# Év szerinti csoportosított dátumkártyás idővonalas navigáció

A blogbejegyzések listájához és a verziós naplókhoz készült, a képernyő tetején rögzülő éves idővonalas navigáció. Asztali eszközökön külső árnyék nélküli, folyékony üveghatású kártyák és `3px double` kijelölőkeret jeleníti meg; mobil eszközökön (`<= 860px`) automatikusan vízszintes, tapadó sínné alakul, amelyet a `Side` teljes archívumi fiók egészít ki. Támogatja a CSR-kiszolgálást és az SSG-statisztikus hidratálást.

## Használati példa

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Motor kiadása', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Fokozatos hidratálás statikus DOM-hoz
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Paraméterek és exportok

- Alapértelmezett export: `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)` — a következőt adja vissza: `{ setGroups, setActive, setTitle, unmount }`
- Név szerinti export: `timelineHydrate(root, pop_dom, onPick)` — középre igazítja a mobilos kiemelt kártyát, és az archívumi fiókot a kiváltógombhoz csatolja; visszaadja az eltávolítási függvényt.
