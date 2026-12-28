# Leugh Markdown ann am pasgan pop-up

Run `webc add BoxMd` gus cùmhnantan luchd-cleachdaidh, sgrìobhainnean cuideachaidh is duilleagan mìneachaidh a thaisbeanadh。Nuair a ghairmear e, cuir seòladh an fhaidhle Markdown a-steach。

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` a' re-cleachdadh [Box](https://webc.site/zh/ui/Box) is [Md](https://webc.site/zh/ui/Md)。Mar bhun-roghainn, thèid e a cheangal ri nòd fhrìomh a' phrìomh dhuilleig; nuair a thèid a dhùnadh, thèil am fòcas tùsail a thilleadh; bheir `await BoxMd(url)` `false` air ais。Tha am pasgan pop-up airson leughaidh a-mhàin – cha tèid clàr-aithris ceadachaidh a chur a-steach nuair a thèid a dhùnadh。

- Bidh am co-phàirt a' cur iarrtas `GET` air seòladh na sgrìobhainn; nuair a bheir am frithealaiche a-mach gu soirbheachail, tillear teacsa Markdown gu dìreach。Bidh am co-phàirt a' leughadh a' phrìomh chuspair tro `Response.text()`; ma bhios mearachd lìonraidh ann no freagairt nach e 2xx, taisbeanar putan ath-dhèanaimh。
- Thèid `$LANG` anns an t-seòladh a chur an àite leis a' chànan làithreach, mar eisimpleir `/legal/zh/terms.md`。Nuair a thèid cànan atharrachadh taobh a-staigh a' phasgain pop-up, thèid a luchdadh a-rithist agus thèil an t-iarrtas seo-romhainn a chur às。
- Thèil tiotal ìre a' chiad loidhne den sgrìobhainn a thaisbeanadh os cionn a' phrìomh chuspair。Bidh ceanglaichean coimeasach is dealbhan stèidhichte air an eadar-lìon far a bheil an sgrìobhainn。
- Cha ghabh am pasgan pop-up a bharrachd air 76% de dh'àirde na h-uinneige; cha ghabh an raon-sgrolaidh airson a' phrìomh chuspair a bharrachd air 68%。Airson sgrìobhainnean goirid, sgìlidh e rè an susbaint; airson sgrìobhainnean fada, thèil an sgroladh tro shlat-sgrolaidh bhioruail [Scroll](https://webc.site/zh/ui/Scroll), a' toirt taic do shlaodadh, cuibhle-sgrolaidh is suathadh。
- Nuair a thèid am pasgan pop-up fhosgladh, taisbeanar [Load](https://webc.site/zh/ui/Load) sa bhad, fhad 's a thathar a' cur an iarrtais airson na sgrìobhainn agus a' luchdachadh co-phàirtean taisbeanaidh is sgrolaidh mar a dh'fheumar。Ma dh'fhàilligheas an luchdachadh, faodar feuchainn a-rithist。Ma bhrùthar `Esc`, chan eil ach am pasgan pop-up as àirde air a dhùnadh。Ma tha dhùnadh le làimh riatanach, cleachd an às-mhalairt ainmichte `mdDialog(url, dom?)`, a thilleas `[result, close]`。Gairm `close()` gus am pasgan pop-up a dhùnadh, agus `await result` gus feitheamh ri crìoch a' phasgain pop-up。
