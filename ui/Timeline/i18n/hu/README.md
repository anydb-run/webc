# Év szerinti csoportosított dátumkártyás idővonalas navigáció

Blogbejegyzéslista- és verziósnapló-évekre csoportosított dátumkártya-lista; asztali nézetben rögzített oldalsáv, szűk képernyőn (`<= 860px`) pedig az oldal teljes szélességű, hagyományos listává egyszerűsödik. Támogatja a CSR-kiszolgálást és az SSG-szegetes statikus hidratálást.

## Használati példa

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Motor kiadása', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Fokozatos hidratálás a statikus DOM-on (címkék legördülő szűrőjének rögzítése)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Paraméterek és exportok

- Alapértelmezett export: `Timeline(dom, title, group_li, onPick, extraRender)` – `{ setGroups, setActive, setTitle, unmount }` objektumot ad vissza.
- Név szerinti export: `timelineHydrate(root)` – az SSR-rel közvetlenül kiadott `.TagFilter` legördülő menüt `ui/TagFilter`-ré hidratálja; a kártyák `data-tag` attribútuma alapján elrejti a nem egyező kártyákat és az üres éveket, valamint visszaadja az eltávolító függvényt.
