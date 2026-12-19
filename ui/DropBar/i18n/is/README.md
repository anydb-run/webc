# Aðlögunarhæfur hnappastikur með táknum

Keyrðu `webc add DropBar`. Hnappastikurnar sýna röð af hringlaga táknum í röð. Þegar plássið verður ónóg birtist þríhyrningshnappur á síðasta stað; smelltu á hann til að víkka út [DropGrid](https://webc.site/zh/ui/DropGrid). Þegar innihaldið breiðist út aftur koma fleiri hnappar inn í raðina.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Fleiri innskráningaraðferðir', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` tekur við innihaldseiningu, lista yfir `[afturkall, táknaflokkur]` og valfrjálsum stílflokki fyrir hnappastikuna. Táknastíll, t.d. `.Google > .Ico`, á jafnt við um hnappana í raðinni og um pallinn.
- `init(title, label_li, aria_li?)` stillir skermlesinn texta fyrir víkkunarhnappinn, texta pallsins og valfrjálsan skermlesinn texta fyrir hnappana í raðinni. Ef þriðja argúmentinu er sleppt er texti pallsins notaður aftur.
- `unmount()` slitnar við stærðarvöktuninni, loka sprettiglugganum og fjarlægir hnappana.
