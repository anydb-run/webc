# Legi Markdown en ŝprucfenestro

Rulu `webc add BoxMd` por montri uzipaktojn, helppaperojn kaj klarigajn paĝojn. Ĉe la voko transdonu la adreson de la Markdown-dosiero.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` reuzas [Box](https://webc.site/zh/ui/Box) kaj [Md](https://webc.site/zh/ui/Md). Defaŭlte ĝi estas alkroĉita al la radnodo de la paĝo; ĉe fermo la origina fokuso estas restarigita kaj `await BoxMd(url)` donas `false`. La ŝprucfenestro servas nur por legado; ĝia fermiĝo ne registras konsenton.

- La komponanto petas la dokumentan adreson per `GET`; kiam la servilo sukcesas, ĝi rekte redonas la Markdown-tekston. La komponanto legas la ĉefenhavon per `Response.text()`; ĉe reta eraro aŭ ne-2xx-respondo montriĝas butono por repeto.
- En la adreso `$LANG` estas anstataŭigata per la nuna lingvo, ekz. `/legal/zh/terms.md`. Kiam oni ŝanĝas la lingvon en la ŝprucfenestro, la dokumento reŝarĝiĝas kaj la malnova peto estas abortita.
- La unua nivela titolo de la dokumento montriĝas super la ĉefenhavo. Relativaj ligiloj kaj bildoj estas bazitaj sur la katalogo de la dokumento.
- La ŝprucfenestro okupas maksimume 76 % de la alto de la vidkampo; la rulsekcio de la enhavo maksimume 68 %. Mallongaj dokumentoj kunpremiĝas laŭ sia enhavo; longaj dokumentoj ruliĝas per la virtuala rullisto de [Scroll](https://webc.site/zh/ui/Scroll), kiu subtenas trenadon, rulkurilon kaj tuŝadon.
- Ĉe malfermo de la ŝprucfenestro [Load](https://webc.site/zh/ui/Load) tuj montriĝas, dum samtempe oni petas la dokumenton kaj laŭbezone ŝarĝas la rendigajn kaj rulangajn komponantojn. Se la ŝarĝado malsukcesas, oni povas repeti. Premante `Esc`, fermiĝas nur la plej supra ŝprucfenestro. Por manua fermo uzu la nomitan eksporton `mdDialog(url, dom?)`, kiu redonas `[result, close]`. Voku `close()` por fermi la ŝprucfenestron; `await result` atendas ĝian finon.
