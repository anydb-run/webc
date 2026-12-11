# Bun-mhatairial gloine leachtach agus tokenan dealbhaidh

Solàraiche teirmean caochladairean lèirsinneach is rèiteachaidh `:root` CSS aonaichte airson an làraich gu lèir, a bharrachd air an clas uachdar gloine leachtach leth-shoilleir `.Lg`, a’ toirt taic do chur an àite caochladairean leis an t-òst airson cuspair is leud na duilleige a ghnàthachadh le aon bhriogadh.

## Eisimpleir cleachdaidh

```js
const panel = $div('Lg')
```

## Caochladairean agus stoidhlichean togte

- Teirmean dath: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gradan uachdair is teacs theidil: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Teirmean rèiteachaidh is ruitheim: `--w-max` (leud as motha an ghnìomhaire gu h-àbhaisteach, `1360px` mar bhun-roghainn), `--inset-x` (cothromachadh fo-chòmhdaich optigeach airson capsulean is bàraichean-taobh, `21px`), `--pad-x` (`24px` air deasg / `16px` air gluasad), `--sp-sec` (falamhachd os cionn teidil chuidichean, `16px` / `14px` air gluasad), `--nav-top` (gluasad gu h-àrd a’ bhàr-taobh a ghlacas gu h-àrd, `68px`; le `:root.NavHide` ann an staid thasgaidh, atharraichidh e gu fèin-obrachail gu `16px`)
- Clas stoidhle `.Lg`: cùl-raon gloine reòite leth-shoilleir, oir mhìn agus soilleireachadh a-staigh aig a’ mhullach
