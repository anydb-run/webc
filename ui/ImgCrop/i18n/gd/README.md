# Tagh raon gearraidh air an ìomhaigh thùsail

Brùth air na dealbhan-beaga gu h-àrd gus ìomhaighean thùsail ann an còig co-mheasan eadar-dhealaichte a ghearradh. Nuair a thionndaidheas tu eadar na h-eisimpleirean, tilleas am bogsa gearraidh gu meadhan na h-ìomhaigh. Faodar ìomhaigh ionadail a thaghadh leis an ìomhaigheadh uachdachaidh gu h-ìosal.

Thèid an ìomhaigh thùsail a sgaoileadh a rèir a co-mheas gus leud an raoin gearraidh a lìonadh. Ma tha àirde na h-ìomhaigh nas àirde na 40% de dh'àirde an raoin-seallaidh, faodar a sgròladh gus a choimhead; air fòn-làimhe, faodar sleamhnachadh suas no sìos taobh a-muigh a' bhogsa gearraidh. Bidh na putanan ro-sheallaidh is uachdachaidh an-còmhnaidh fodha an raoin gearraidh.

Tarraing am bogsa gearraidh gus a shuidheachadh atharrachadh, no tarraing oir sam bith no cleachd dà mhuc gus a mheud atharrachadh. Brùth taobh a-muigh a' bhogsa gus a ghluasad chun an t-àite sin. Thèid ro-shealladh beotha a' chunntais chearcallach a shealltainn gu h-ìosal; nuair a thèid a leasachadh, cumaidh e ceithir oiseanan a' cheàirnig.

## Meud gearraidh as lugha

Tha an ceathramh paramadair de `ImgCrop(dom, url, onReady?, min_size?)` a' ciallachd an fhad oir as lugha aig a' bhogsa gearraidh air an ìomhaigh thùsail, ann am pìogsail, agus feumar slàn-àireamh dheimhinneach a chur a-steach. San dòigh àbhaisteach, thathar a' tomhas a rèir cunntas 128px air sgrìn le dùblachadh, agus mar sin 's e 256 pìogsail an fhad oir as lugha. Cleachdar an aon inbhe air innealan eadar-dhealaichte, agus thèid an luach a chur a-steach a chur an gnìomh gu dìreach.

Mar eisimpleir, tha `ImgCrop(dom, url, undefined, 320)` ag iarraidh gum bi am bogsa gearraidh co-dhiù 320 × 320 pìogsail. Ma tha taobh sam bith den ìomhaigh thùsail nas giorra na 320 pìogsail, cuiridh an eadar-aghaidh fios gum feumar ìomhaigh eile a thaghadh. Gus dèanamh cinnteach nach tèid an ìomhaigh 512 × 512 a leasachadh a mheudachadh bho thùs, cuir a-steach `512`.

## Sàbhail an ìomhaigh

Chuirear am putan sàbhail anns an fhoirm a-muigh. Nuair a bhruicheas an neach-cleachdaidh air a sàbhaladh, faodaidh an neach-gairm toradh a' ghearraidh a thoirt a-mach tro `file()`.

An dèidh fòcas a chur air an ìomhaigh thùsail, cleachd na putanan stiùiridh gus am bogsa gearraidh a ghluasad; cum Shift gus a ghluasad pìogsail air phìogsail. Cleachd a' phutan + gus am bogsa gearraidh a leudachadh agus a' phutan - gus a lùghdachadh.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- Faodaidh `url` a bhith na sheòladh a' chunntais làithrich, no na sheòladh sealach airson faill ionadail. Feumaidh seirbheis nan ìomhaighean leigeil leis an duilleag làithreach ìomhaighean thar-chrios a leughadh tro CORS. Brùth air an ìomhaigheadh uachdachaidh air taobh deas an ro-sheallaidh gus ìomhaigh JPG, PNG no WebP a chur air ais.
- Tha `onReady(ready)` roghnach. Nuair a thòisicheas luchdachadh no atharrachadh ìomhaigh, cuir a-steach `false`. Rè de-chòdachadh na h-ìomhaigh, thèid [Load](https://webc.site/zh/ui/Load) a shealltainn; chan eil `true` a' cunntadh gus am bi an tomhas ceart agus an ro-shealladh air a tharraing.
- Tha `stage` a' sealltainn an ìomhaigh thùsail is am bogsa gearraidh, agus gabhaidh e fòcas na meur-chlàir. Tha `canvas` a' sealltainn ro-shealladh a' ghearraidh.
- `file()` a' tilleadh gu h-àsioncronach faill PNG 512 × 512. Ma chan eil an ìomhaigh deiseil fhathast, tilleas i `null`. Chan eil an co-phàirt ach an urra ri gearradh; 's e an neach-gairm a nì an t-uachdachadh.
- `unmount()` a' toirt air falbh a' cho-phàirt is a' sgaoileadh nan seòlaidhean sealach a chruthaich atharrachadh ìomhaigh taobh a-staigh. 'S e an neach-gairm a sgaoileas na seòlaidhean sealach a chaidh a chur a-steach às deidh a' cho-phàirt a thoirt air falbh.
