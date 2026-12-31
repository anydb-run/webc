# Menûya berdil a hilbijartina yekane bi tîrê

`webc add DropChoice` bimeşînin. Ji bo guhertina yek modê li kêlî sernavê sabît guncaw e. Hilbijartina heyî bi nivîseke şîn û tîrêke SVG ya li serê çepê tê nîşandan; dema menû ji nû ve were vekirin, fokus li ser hilbijartina heyî dikeve.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Têkevtina mobîl', ['Têkevtina bi parolê', 'Têkevtina bi SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` veguhêzên vebijarkan bi rêzê werdigire; şêweya standard a bişkoka çalakkirinê `BtnIco` ye.
- `init(title, label_li, index?)` navê ji bo xwendina ekranê, nivîsên vebijarkan û nîşeja hilbijartina ji sifirê destpê dikin, saz dike. Di cara yekem de vebijarka yekem bixweber tê hilbijartin. Dema ziman tê guhertin, heke nîşe were wekirdin, hilbijartin tê parastin.
- Piştî hilbijartinê menû tê girtin û veguhêza têkildar tê gazîkirin. Bi tîrên jor û jêr fokus tê veguhertin, bi Esc jî tê betalkirin. `unmount()` bişkoka, panel û guhdarîyan radike.
- Ji karûbarên carekê [DropMenu](https://webc.site/zh/ui/DropMenu) bi kar bînin; ji tora îkonan jî [DropGrid](https://webc.site/zh/ui/DropGrid) bi kar bînin.
