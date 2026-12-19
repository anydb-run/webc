# Bun-mhatairial gloine leachtach agus tokenan dealbhaidh

Solàraiche teirmean caochladairean lèirsinneach is rèiteachaidh `:root` CSS aonaichte airson an làraich gu lèir, a bharrachd air an clas uachdar gloine leachtach leth-shoilleir `.Lg`, a’ toirt taic do chur an àite caochladairean leis an t-òst airson cuspair is leud na duilleige a ghnàthachadh le aon bhriogadh.

## Prìomh phuingean ceangail

Ann am prìomh phàirt a' cho-phàirt a chleachdas glainne, cuir a-steach `./ui/Lg/_.js`. Cuir an clas `Lg` dìreach air a' chonaltraidh, no iomraich na caochladairean a leanas ann an stoidhlichean a' cho-phàirt. Bu chòir còmhdach a' chuspair a chur air a' chonaltraidh iomchaidh; chan eil feum air clàradh airson cùl-taic JavaScript.

## Eisimpleir cleachdaidh

```js
const panel = $div('Lg')
```

## Comharran coitcheann

Cleachd `mask-image` gus `--ico-chevron` (saighead lùbte), `--ico-check` (comharra-dearbhaidh) no `--ico-clear` (comharra-sguabadh cruinn) a iomradh, le `currentColor` gus dath an teacsa a leantainn. Tha an t-saighead lùbte ag amas air deas mar dhìon. Cuir `scale var(--ico-forward-x) 1` a' ciallachadh air adhart, agus `scale var(--ico-back-x) 1` a' ciallachadh tilleadh. Bidh an taobh a' leantainn a' chonaltraidh as fhaisge aig a bheil `dir="rtl"` no `dir="ltr"`.

## Caochladairean agus stoidhlichean togte

- Teirmean dath: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Crìochnachadh caisead uachdarach agus teacsa nan tiotalan: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, agus na caiseadan ath-chleachdte a chaidh a mhìneachadh gu coitcheann `--bg-ctl` (uachdar gloinne putanan/roghnachairean), `--bg-err` (dearg rabhaidh), `--bg-hint` (dath aotrom a' chuspair), `--bg-lift`/`--bg-lift-hot` (uachdar aotrom àrdaichte agus suidheachadh suathaidh), `--bg-code` (cùl-raon còd); bidh na co-phàirtean gan toirt a-steach gu dìreach le `var(--bg-*)`, gun caiseadan-taice a sgrìobhadh airson gach fear fa leth tuilleadh
- Tiodhlacan rèiteachaidh agus ruitheam: `--w-max` (leud as motha a' chumaidh gu h-iarraidh, `1360px` mar bhun-roghainn), `--pad-x` (deasg `24px` / gluasad `16px`), `--sp-sec` (falamhachd os cionn tiotalan caibideil `16px` / gluasad `14px`), `--nav-top` (gluasad gu h-àrd airson an taobh-bhàr stèidhichte `68px`, staid ghlacadh `:root.NavHide` ag atharrachadh gu fèin-obrachail gu `16px`)
- `.Lg` a' toirt seachad cùl-raon glainne fhuar leth-fhollaingeach, oirrean tana agus soilleireachadh aig a' mhullach.
- `.LgPanel` a' toirt seachad oirrean, sgàil agus crìochan meud na h-ùrlair airson pasgan tuiteamach. Cleachdas `.LgOption` Flex gus ainm an roghainn agus an teacsa cuideachaidh a chur ann an colbhan fa leth agus an co-thaobhadh.
- `.LgEllipsis` a' sealltainn teacsa loidhne aon-sreath a tha nas fhaide na an leud rim faighinn mar phuingean-leantainn. Nuair a chuirear e taobh a-staigh conaltraidh Flex nestichte, cuir `min-width: 0` air a' phàrant a dh'fheumas crìonadh.
