# Clàr ceanglaichean a-muigh sa bharr cheann

Cuir platforms còd, cunntasan sòisealta no ceanglaichean a-muigh eile san aon bhonn. Tha gach ceangal fosgla ann an tab ùr; faodar seòladh a chopaigeadh tro chlàr deas-chuimseachaidh a' bhrabhsair cuideachd.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` a' taisbeanadh nan ceanglaichean anns an t-òrdugh a chaidh a phasgadh. Tha gach nì `[ainm_iuchair, seòladh]`; cuir seòlaidhean earbsach HTTP no HTTPS ann.
- Cha tèid an t-puta a thaisbeanadh airson liosta fhalamh. Nuair a tha aon nì ann a-mhàin, brùth an ìomhaigh gus an ceangal a fhosgladh gu dìreach. Nuair a tha iomadh nì ann, brùth an t-puta no brùth nan putanan comas suas-sìos gus am clàr leudach, tagh le putanan comas, agus brùth a-steach gus a fhosgladh. Brùth Esc gus a dhùnadh agus an fòcas a ghluasad air ais chun a' bhuinne.
- Tha ìomhaig is ainm platform air an cur an sàs ann an `github` is `atomgit`. Taisbean na h-iuchraichean eile ìomhaigh eugan is ainm iuchair gu dìreach. Is e ainm iuchair ainm clas CSS aig a' cheangail cuideachd; is gabh `--link-icon: url('./svg/bsky.svg')` a shuidheachadh le `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- Faodar `init(ainm_clàir, liosta_ainmean_cheanglaichean)` a ghairm ann an teachdaireachd-ais `$i18n`, gus na h-ainmean a ùrachadh anns an t-òrdugh tùsail agus an fòcas a chumail. Nuair a chaidh an liosta ainmean a dhìteadh, cleachdaidh e na h-ainmean àbhaisteach. Airson ceangal singilte, cleachdaidh e a' chiad nì san liosta mar ainm a' bhuinne.
- `unmount()` a' dúnadh a' chlàir, a' toirt air falbh na nodan is na luchasan, faodaidh a ghairm a-rithist.
