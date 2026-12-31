# A felső navigációhoz igazodó pozíciót és magasságot követő rögzített oldalsáv

Az oldalsávhoz adja hozzá a `.DocRail` osztályt, hogy a fő tartalommal egymás mellett jelenjen meg. Görgetéskor az oldalsáv a navigáció alatt rögzül, tartalma pedig önállóan görgethető, ha túl hosszú.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- A dokumentáció navigálásához, a tartalomjegyzékhez és a blog idővonalához használjon [Scroll](https://webc.site/zh/ui/Scroll) görgetőlistát; a fejléc és a szűrősáv a tetején marad. Amikor a lista meghaladja a rendelkezésre álló magasságot, a görgetéssel vagy a görgetősáv területére irányítva megjelenik a görgetősáv. A cikkek közötti váltáskor az aktuális elem a látható területre görgetődik.
- A `--nav-top` szabályozza a rögzítési pozíciót, alapértelmezés szerint 82 px-ot foglal le.
- A `--rail-gap` szabályozza az alsó üres teret, alapértelmezés szerint 20 px-ot foglal le. A maximális magasságot a `100dvh` értékéből mindkét távolság levonásával határozzuk meg.
- A [Menu](https://webc.site/zh/ui/Menu) és a [Timeline](https://webc.site/zh/ui/Timeline) már tartalmazza az oldalsáv stílusait. Többoszlopos elrendezés esetén a [DocGrid](https://webc.site/zh/ui/DocGrid)-vel együtt használható.
