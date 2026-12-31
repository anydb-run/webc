# Jednovýberová rozbaľovacia ponuka so šípkou

Spustite `webc add DropChoice`. Vhodné na prepínanie režimu vedľa pevne daného názvu. Aktuálna položka sa zobrazuje modrým textom a so šípkou SVG vľavo; pri opätovnom rozbalení sa zameranie presunie na aktuálnu položku.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Prihlásenie mobilom', ['Prihlásenie heslom', 'Prihlásenie SMS-kou'], 0)
```

- `DropChoice(dom, pick_li, cls?)` postupne prijíma spätné volania pre jednotlivé možnosti; predvolený štýl spúšťacieho tlačidla je `BtnIco`.
- `init(title, label_li, index?)` nastavuje názov pre čítačku obrazovky, text možností a index vyberu začínajúci nulou. Pri prvom spustení sa predvolene vyberie prvá položka. Pri zmene jazyka možno index vynechať, aby sa zachovala aktuálna voľba.
- Po výbere sa ponuka zbalí a spustí sa príslušné spätné volanie. Šipky hore a dole presúvajú zameranie; stlačením Esc sa výber zruší. `unmount()` odstráni tlačidlo, panel aj odberateľov udalostí.
- Na jednorazovú operáciu použite [DropMenu](https://webc.site/zh/ui/DropMenu), na mriežku ikon [DropGrid](https://webc.site/zh/ui/DropGrid).
