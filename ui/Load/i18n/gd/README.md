# Beò-ghluasad luchdachaidh le CSS a-mhàin

Co-phàirt bheò-ghluasaid luchdachaidh fhàinne aotrom, de stoidhle fhìor-ghlan, air a cur an gnìomh tro theirmean dealbhaidh `Lg`; a' cleachdadh tònaichean liath neodrach cuibhrichte mar àbhaist (faodar an sgrìobhadh thairis le `--c-load`), a' freagairt gu fèin-obrachail do shuidheachaidhean beò-ghluasaid lùghdaichte, gun às-mhalairt JS sam bith aig àm ruith.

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
- `.LoadBox`: soitheach àite sa mheadhan (àirde as lugha `120px` mar àbhaist), air a chleachdadh gu tric mar àite-glèidhidh mus tèid susbaint async a chur a-steach
