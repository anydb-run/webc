# Beò-ghluasad luchdachaidh le CSS a-mhàin

Tha `Load` a thoirt a-steach le fèin gu leòr gus beò-ghlacadh lùbte a shealltainn. Ma tha `Lg` air a thoirt a-steach san duilleag mar-thà, leanaidh e a churaidhean-datha agus a chùl-raon gloine; faodar `--c-load` a chleachdadh cuideachd gus dath na lùibe a shuidheachadh. Tha am pàirt-obrach a' gabhail ri suidheachaidhean gluaisaid lùghdaichte an t-siostaim gu fèin-obrachail, gun JS aig an rèith.

## Prìomh phuingean ceangail

Cuir nód `Load` anns an raon a tha a' feitheamh; nuair a thòisicheas iarrtas, suidhich `aria-busy` air a' mheasgair, agus nuair a bhios e deiseil, thoir air falbh an comharra agus till an staid. Cleachd `Load Sm` ann an putanan, agus suidhich `disabled` tùsail aig an an àm; bidh an neach-gairm a' smachdachadh cuin a thèid a chur air ais.

## Eisimpleir cleachdaidh

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Mìneachadh air clasaichean stoidhle

- `.Load`: comharraichear luchdachaidh fàinne `24x24px` mar àbhaist
- `.Load.Sm`: comharraichear dlùth `16x16px` airson meud teacsa no putain
- `.Load.Big`: comharraichear luchdachaidh follaiseach `36x36px`
- Tha `.LoadBox` a' sealltainn beò-ghlacadh ann am meadhan an raoin-innse, le àirde as lugha àbhaisteach de `120px`.
- Tha `.LoadBox.LoadFloat` a' sealltainn beò-ghlacadh ann am meadhan na h-uinneige-sgrìn, rud a tha freagarrach don ìre far nach eil còd na h-uinneige-pop-up air a luchdadh fhathast agus nach eil measgair pop-up ann an duilleag fhathast. Chan eil e a' bacadh briogaidhean.
