# Menûya girêdanên derveyî ya pola jorîn

Platforma mîzangeha kodê, hesabên civakî an jî girêdanên din ên derveyî di heman bişkêkê de bicîh bikin. Her girêdan di tabeke nû de vedibe; hûn dikarin bi menûya rast-klîkê ya gerokê jî navnîşanê kopî bikin.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` girêdanan li gorî rêza ku tê pasandin nîşan dide. Her hêman ji `[navê kilîdê, navnîşan]` pêk tê; ji kerema xwe tenê navnîşanên HTTP an HTTPS yên pêbawer pasandin bikin.
- Heke lîste vala be, bişkêk nayê nîşandan. Heke tenê yek hêman hebe, bi klîkkirina îkonê girêdan rasterast vedibe. Heke çend hêman hebin, bi klîkkirina bişkêkê an bi tîpên aliyê jor û jêr menûyê vekin; paşê bi tîpên aliyê hilbijêrin û bi tîpa Enterê vekin. Bi tîpa Esc menûyê veşêrin û fokusa klavyeyê vegerînin ser bişkêkê.
- `github` û `atomgit` bi îkon û navê platformê re tên. Ji bo kilîdên din, bi awayê bingehîn îkona zincîrê û navê kilîdê tê nîşandan. Navê kilîdê herwiha navê pola CSS-yê ya girêdanê ye; hûn dikarin bi `:is(.LinkMenu.bsky, .LinkMenu .bsky)` `--link-icon: url('./svg/bsky.svg')` diyar bikin.
- Hûn dikarin di fonksiyona paşveçûnê ya `$i18n` de `init(navê menûyê, lîsteya navên girêdanan)` bang bikin da ku navan li gorî rêza wan a berê nû bikin û fokusa heyî biparêzin. Heke lîsteya navan neyê pasandin, navên bingehîn tên bikaranîn. Heke tenê yek girêdan hebe, hêmana yekem a lîsteyê wekî navê bişkêkê tê bikaranîn.
- `unmount()` menûyê veşêre, nodan û guhdarvanan rake; dikare çend caran bê bangkirin.
