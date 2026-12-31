# Bàr-taobh glèidhte a dh'atharraicheas suidheachadh is àirde a rèir an t-slighe-mhodhail shuas

Cuir `.DocRail` ris a' bhàr-taobh agus cùm e ri taobh a' phrìomh chunntais. Nuair a ghluaiseas an duilleag, fuirichidh am bàr-taobh fon t-slighe-mhodhail, agus ma bhios cus susbaint ann, faodar a sgroladh air leth.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Tha seòladh sgrìn, susbaint an artaigil agus loidhne-ama bloga a’ cleachdadh liosta sgrolaidh [Scroll](https://webc.site/zh/ui/Scroll), agus bidh an tiotal agus an t-sreath-sgaoilidh a’ fuireach aig a’ mhullach. Nuair a bhios an liosta nas fhaide na an àrd-ùrlar a tha rim faighinn, faodar an sreath-sgrolaidh fhaicinn le bhith a’ sgroladh no a’ gluasad an luchag gu raon an t-sleamhainn. Nuair a thèid eadar-ghluasad eadar artaigilean, sgrolaidh an nì làithreach a-steach don raon a chìthear.
- Tha `--nav-top` a' stiùireadh suidheachadh a' ghleidh; 's e 82px an luach àbhaisteach.
- Tha `--rail-gap` a' stiùireadh an fhala aig a' bhonn; 's e 20px an luach àbhaisteach. Thèid an dà shamhla seo a thoirt air falbh bho `100dvh` gus an àirde as àirde a dhearbhadh.
- Mar-thà, tha stoidhle bàr-taobh ann an [Menu](https://webc.site/zh/ui/Menu) agus [Timeline](https://webc.site/zh/ui/Timeline). Faodar [DocGrid](https://webc.site/zh/ui/DocGrid) a chleachdadh còmhla ri cruth ioma-colbhan.
