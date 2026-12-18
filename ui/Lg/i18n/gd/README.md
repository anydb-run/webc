# Bun-mhatairial gloine leachtach agus tokenan dealbhaidh

Solàraiche teirmean caochladairean lèirsinneach is rèiteachaidh `:root` CSS aonaichte airson an làraich gu lèir, a bharrachd air an clas uachdar gloine leachtach leth-shoilleir `.Lg`, a’ toirt taic do chur an àite caochladairean leis an t-òst airson cuspair is leud na duilleige a ghnàthachadh le aon bhriogadh.

## Eisimpleir cleachdaidh

```js
const panel = $div('Lg')
```

## Caochladairean agus stoidhlichean togte

- Teirmean dath: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Crìochnachadh caisead uachdarach agus teacsa nan tiotalan: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, agus na caiseadan ath-chleachdte a chaidh a mhìneachadh gu coitcheann `--bg-ctl` (uachdar gloinne putanan/roghnachairean), `--bg-err` (dearg rabhaidh), `--bg-hint` (dath aotrom a' chuspair), `--bg-lift`/`--bg-lift-hot` (uachdar aotrom àrdaichte agus suidheachadh suathaidh), `--bg-code` (cùl-raon còd); bidh na co-phàirtean gan toirt a-steach gu dìreach le `var(--bg-*)`, gun caiseadan-taice a sgrìobhadh airson gach fear fa leth tuilleadh
- Tiodhlacan rèiteachaidh agus ruitheam: `--w-max` (leud as motha a' chumaidh gu h-iarraidh, `1360px` mar bhun-roghainn), `--pad-x` (deasg `24px` / gluasad `16px`), `--sp-sec` (falamhachd os cionn tiotalan caibideil `16px` / gluasad `14px`), `--nav-top` (gluasad gu h-àrd airson an taobh-bhàr stèidhichte `68px`, staid ghlacadh `:root.NavHide` ag atharrachadh gu fèin-obrachail gu `16px`)
- Clas stoidhle `.Lg`: cùl-raon gloine reòite leth-shoilleir, oir mhìn agus soilleireachadh a-staigh aig a’ mhullach
