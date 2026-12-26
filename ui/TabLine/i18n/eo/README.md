# Mallonga substreka langetbreto

Rulu `webc add TabLine`. Taŭgas por ŝalti inter pluraj vidoj en la sama areo, ekzemple «Lastaj legaĵoj» kaj «Miaj favoritoj». La aktuala langeto estas markita per malhela teksto kaj mallonga substreko. Se vi bezonas enkonstruitan enhavpanelon aŭ konservi la elekton, uzu [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Legada historio', ['Lastaj legaĵoj', 'Miaj favoritoj'])
```

- `TabLine(dom, value_li, active_val, onChange)` muntas langetojn laŭ ordo; la valoroj povas esti nombroj aŭ signoĉenoj. La paĝo mem bildigas la komencan enhavon.
- `init(title, label_li)` unufoje agordas la alireblan nomon de la langetbreto kaj la tekstojn de ĉiuj eroj. Ŝanĝante lingvon, voku ĝin denove, konservante la elektitan eron kaj fokuson.
- Klaki aŭ premi la maldekstran/dekstran sagon ŝanĝas langeton; `Home` kaj `End` movas al la komenco/fino. Kiam la elektita valoro ŝanĝiĝas, voku `onChange(value, keyboard)`; redona valoro ne necesas. `keyboard` indikas ŝanĝon per sagoj aŭ la komenca/fina klavo, taŭga por restarigi fokuson post rekonstruo de la formularo.
- `setVal('saved')` aktive ŝanĝas; `setVal('saved', false)` nur sinkronigas la elektitan staton. Forlasante la paĝon, voku `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) kombinas ĉi tiun komponanton kun [DropChoice](https://webc.site/zh/ui/DropChoice). Telefona pasvorto kaj SMS-ensaluto kunhavas unu langeton; la falmenuo markas la nunan metodon.
