# A felső navigációhoz igazodó pozíciót és magasságot követő rögzített oldalsáv

Az oldalsávhoz adja hozzá a `.DocRail` osztályt, hogy a fő tartalommal egymás mellett jelenjen meg. Görgetéskor az oldalsáv a navigáció alatt rögzül, tartalma pedig önállóan görgethető, ha túl hosszú.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- A `--nav-top` szabályozza a rögzítési pozíciót, alapértelmezés szerint 82 px-ot foglal le.
- A `--rail-gap` szabályozza az alsó üres teret, alapértelmezés szerint 20 px-ot foglal le. A maximális magasságot a `100dvh` értékéből mindkét távolság levonásával határozzuk meg.
- A [Menu](https://webc.site/zh/ui/Menu) és a [Timeline](https://webc.site/zh/ui/Timeline) már tartalmazza az oldalsáv stílusait. Többoszlopos elrendezés esetén a [DocGrid](https://webc.site/zh/ui/DocGrid)-vel együtt használható.
