# Tionndaidh aon roghainn

Briog air an teacsa, briog air an tionndadh, no cuir fòcas air agus briog air an space gus tionndadh. Bidh an tionndadh a' cleachdadh bogsa-seic tùsail, a' toirt taic do chur a-steach foirm, ath-shuidheachadh agus obrachadh meur-chlàir.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('avatar làthaireach')
```

- `Switch(dom, checked, onChange)` tha dùinte gu dìreach. Nuair a dh'atharraicheas an neach-cleachdaidh e, gheibhear an `onChange(checked)` roghnach a' cur luach booleach a-steach.
- `init(text)` a' cur an leubail a tha ri fhaicinn agus ainm an leughadair-sgrìn. Faodar a ghairm a-rithist nuair a thèid cànan atharrachadh, agus cha atharraich staid an suidse.
- Cleachd `input.checked` gus an staid a leughadh no a shuidheachadh. Cha dùisg suidheachadh ann an còd an call-a-steach. Gus an suidse a chur à comas gu sealach, suidhich `input.disabled = true`.
- Gairm `unmount()` gus an nód agus na cluaiseachan-tachartais a thoirt air falbh.
