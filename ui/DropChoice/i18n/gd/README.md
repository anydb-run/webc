# Menù-sìos le roghainn aon-ghnìomhach agus saighead

Runnaidh `webc add DropChoice`. Tha e freagarrach airson aon mhodh a thionndadh ri taobh tiotal stèidhichte. Cleachdas an nì làithreach teacsa gorm agus saighead SVG air an taobh chlì; nuair a thèid a fhosgladh a-rithist, thèid an fòcas a chur air an nì làithreach.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Logadh a-steach le fòn', ['Logadh a-steach le facal-faire', 'Logadh a-steach le SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` gabhaidh e ais-roghainnean nan roghainnean ann an òrdugh; 's e `BtnIco` stoidhle bhunaiteach a' phutain nuair a thèid a ghnìomhachadh.
- `init(title, label_li, index?)` suidhicheas ainm an leughadair-sgrìn, teacsa nan roghainnean, agus an t-ìre-suidheachaidh a thòisicheas bho neoni. Anns a' chiad turas, thèid a' chiad roghainn a thaghadh gu bunaiteach. Nuair a thèid cànan atharrachadh, faodar an taghadh a chumail le bhith a' leigeil seachad an ìre-suidheachaidh.
- An dèidh taghadh, dùinidh am menù agus thèid an t-ais-roghainn cho-fhreagarrach a ghairm. Cleachd iuchraichean suas is sìos gus an fòcas a ghluasad, agus Esc airson a chur dheth. `unmount()` toir air falbh am putan, am pannal agus na claisneachdan.
- Airson gnìomh aon-ùine, cleachd [DropMenu](https://webc.site/zh/ui/DropMenu); airson grìogag de dh'ìomhaighean-suaicheantais, cleachd [DropGrid](https://webc.site/zh/ui/DropGrid).
