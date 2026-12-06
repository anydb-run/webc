# Áttetsző, lebegő mennyezeti navigációs sáv

Áttetsző, keret nélküli, kétoldalas foglalatú navigációs sáv, amely a görgető tartánnyal együtt lefelé görgetéskor automatikusan elrejti magát, felfelé görgetéskor pedig újra megjelenik.

## Használati példa

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Paraméterek és visszatérési értékek

- `dom`: a csatolási gazdacsomópont
- `scroll_view`: opcionális görgetésfigyelő tartály; megadása esetén lefelé görgetéskor elrejtés, felfelé görgetéskor megjelenítés kerül engedélyezésre
- Visszatér `[left, right, unmount]`: a bal és jobb oldali foglalat-tartályok és az eltávolítási tisztítófüggvény
