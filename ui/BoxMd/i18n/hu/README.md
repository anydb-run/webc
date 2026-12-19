# Markdown olvasása egy felugró ablakban

Futtassa a `webc add BoxMd` parancsot a felhasználói megállapodás, a súgódokumentumok és az ismertetőoldalak megjelenítéséhez. A meghíváskor adja meg a Markdown-fájl címét.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

A `BoxMd(url, dom?)` a [Box](https://webc.site/zh/ui/Box) és az [Md](https://webc.site/zh/ui/Md) komponenseket használja újra. Alapértelmezés szerint az oldal gyökércsomópontjához csatolódik, bezáráskor visszaállítja az eredeti fókuszt; az `await BoxMd(url)` értéke `false`. A felugró ablak kizárólag olvasásra szolgál, bezárásakor nem kerül mentésre az elfogadás nyilvántartása.

- A komponens `GET` kérést küld a dokumentum címére; ha a szerver sikeresen válaszol, közvetlenül visszaadja a Markdown-szöveget. A komponens a `Response.text()` segítségével olvassa el a törzsszöveget; hálózati hiba vagy nem 2xx-es válasz esetén újratöltési gomb jelenik meg.
- A címekben szereplő `$LANG` a jelenlegi nyelvre cserélődik, például `/legal/zh/terms.md`. A felugró ablakon belüli nyelvváltás újratöltést indít, a korábbi kérés pedig megszakad.
- A dokumentum első sorában szereplő első szintű fejléc a törzsszöveg fölött jelenik meg. A relatív hivatkozások és képek a dokumentum könyvtárát veszik alapul.
- A felugró ablak legfeljebb a nézetmagasság 76%-át foglalhatja el, a törzsszöveg görgethető része pedig legfeljebb 68%-át. A rövid dokumentumok a tartalmukhoz igazodva zsugorodnak, a hosszúak pedig a [Scroll](https://webc.site/zh/ui/Scroll) virtuális görgetősávján keresztül görgethetők; támogatott a húzás, a görgetőkerék és az érintéses vezérlés.
- A felugró ablak megnyitásakor azonnal megjelenik a [Load](https://webc.site/zh/ui/Load), miközben lekéri a dokumentumot, majd szükség szerint betölti, megjeleníti és görgeti a komponenseket. Betöltési hiba esetén újra megpróbálható. Az `Esc` billentyűvel csak a legfelső felugró ablak zárható be. Kézi bezáráshoz használja a `mdDialog(url, dom?)` névvel exportált függvényt, amely `[result, close]` értéket ad vissza. A `close()` meghívásával zárja be a felugró ablakot, az `await result` pedig megvárja annak befejezését.
