# Meni llynciadau allanol y bar uchaf

Rhowch blatfformau storio cod, cyfrifon cyfryngau cymdeithasol neu lynciadau allanol eraill o fewn un botwm. Agorir pob dolen mewn tab newydd, a gellir hefyd gopïo’r cyfeiriad drwy ddewislen dechrau’r llygoden yn y porwr.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- Mae `LinkMenu(dom, link_li)` yn arddangos y dolenni yn y drefn a drosglwyddir. Mae pob cofnod ar ffurf `[enw allwedd, cyfeiriad]`; rhowch gyfeiriadau HTTP neu HTTPS dibynadwy.
- Nid yw rhestr wag yn dangos botwm. Pan fo dim ond un cofnod, mae clicio’r eicon yn agor y ddolen yn syth. Pan fo mwy nag un cofnod, cliciwch y botwm neu pwyswch y bysellau saeth i fyny ac i lawr i ehangu’r meni, yna dewiswch gyda’r bysellau saeth a phwyswch Enter i agor. Pwyswch Esc i gau’r meni a symud y ffocws yn ôl i’r botwm.
- Mae `github` ac `atomgit` yn dod ag eiconau ac enwau’r platfformau ynghyd â nhw. Ar gyfer allweddi eraill, dangosir eicon cadwyn a’r enw allwedd yn ddiofyn. Mae enw’r allwedd hefyd yn enw dosbarth CSS y ddolen, a gellir gosod `--link-icon: url('./svg/bsky.svg')` drwy `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- Gellir galw `init(enw’r meni, rhestr enwau’r dolenni)` y tu mewn i’r alwad ôl `$i18n` i ddiweddaru’r enwau yn yr un drefn a chadw’r ffocws. Os hepgorir y rhestr enwau, defnyddir yr enwau diofyn. Pan fo un ddolen yn unig, defnyddir y cofnod cyntaf yn y rhestr fel enw’r botwm.
- Mae `unmount()` yn cau’r meni, yn tynnu’r nodau a’r gwrandawyr, a gellir ei alw fwy nag unwaith.
