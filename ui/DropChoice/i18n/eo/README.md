# Sagformata unu-opcia falmenuo

Rulu `webc add DropChoice`. Ĝi taŭgas por ŝanĝi unu reĝimon apud fiksa titolo. La nuna elemento estas montrata per blua teksto kaj maldekstra SVG-sago; kiam la menuo denove malfermiĝas, la fokuso troviĝas ĉe la nuna elemento.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Ensaluto per poŝtelefono', ['Ensaluto per pasvorto', 'Ensaluto per SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` akceptas la opciojn kaj revenvokon poŝive; la defaŭlta stilo de la aktiviga butono estas `BtnIco`.
- `init(title, label_li, index?)` agordas la nomon por ekrana legilo, la tekston de la opcioj kaj la elektitan indekson komencante de nulo. Unuavice la unua opcio estas elektita defaŭlte. Kiam la lingvo ŝanĝiĝas, omisio de la indekso povas konservi la elekton.
- Post elekto la menuo fermiĝas kaj la koncerna revenvoko estas plenumita. La supraj kaj malsupraj sagklavoj movas la fokuson, kaj Esc nuligas. `unmount()` forigas la butonon, la panelon kaj la aŭskultantojn.
- Por unufoja operacio uzu [DropMenu](https://webc.site/zh/ui/DropMenu); por ikona kradaro uzu [DropGrid](https://webc.site/zh/ui/DropGrid).
