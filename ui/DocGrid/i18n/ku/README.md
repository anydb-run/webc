# Skeleta sêwirana belgeyê û rûpelê ya bi awayê bersûndar

Sîstema grîda bersûndar a bi tenê şêwe, tokenên sêwiranê yên `Lg` ji nû ve bikar tîne da ku çarçova derve ya rastkirina bi firehiya herî zêde ya `.PageW`, rêzkirina belgeya sê-stûnî (`.DocGrid`) û nîşandina du-stûnî (`.Col2`) peyda bike.

## Xalên girêdanê

Li destpêka rûpelê şêwazê import bikin û li gorî rêza stûna çepê, naveroka sereke û naverokê wan li nodeyên heyî de bi cih bikin. Dema naverok tune be, li konteynerê `NoToc` zêde bikin; dema stûna kêlekê tune be, `NoSide` zêde bikin. Guherandina di navbera breakpointan de ji aliyê CSS ve tê rêvebirin û rûpel ne hewce ye guhêrbûna pîvana pencereyê bişopîne.

## Mînakên bikaranînê

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Şîroveya polên şêweyê

- `.PageW`：`--w-max` (bixweber `1360px`) û `--pad-x` ji nû ve bi kar bîne, bi `.Nav` re ji aliyê çep û rast ve bi awayekî pikselî hevrêz bimîne (ji bo naverokên wekî stûna kêlekê êdî pêdivî bi telafiya marginê ya neyînî tune ye)
- `.DocGrid` dihêle naveroka sereke firehiya mayî ya di navbera her du stûnên kêlekê de bigire. Firehiya herî zêde ya stûna kêlekê `236px` e û ya naverokê `216px`; her yek jî bi rêzê di nav sînorê `34%` û `24%` a firehiya konteynerê de tê parastin. Dema firehiya viewportê ji `1100px` zêdetir nebe, `.Toc` ya rastê veşêre; dema ji `760px` zêdetir nebe, ew bide yek stûn.
- ``.DocGrid.NoSide``: Rêzkirina du-stûnî dema navbanga aliyê çepê tune be
- `.DocGrid.NoToc`: Dema ku fihrista aliyê rastê tune be, stûna rastber vala dike û dihêle ku herêma naveroka sereke firehiya mayî bi kar bîne (bi `.WideSide` û `.NoSide` ve hevbendî heye)
- `.DocGrid.WideSide` firehiya herî zêde ya stûna kêlekê heta `252px` bilind dike û ji bo kartên xeta demê guncaw e. Dema firehiya viewportê ji `1180px` zêdetir nebe, naverokê veşêre; dema ji `860px` zêdetir nebe, ew bide yek stûn.
- `.Col2` bi Flexê dihêle her du bin-stûnên `.Col` bi firehiyek wekhev bin. Dema firehiya viewportê ji `900px` zêdetir nebe, her du stûn li ser hev tên rêzkirin.
