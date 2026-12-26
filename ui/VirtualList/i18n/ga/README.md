# VirtualList Liosta Fíorúil

Úsáidtear in éineacht le `Scroll` chun liosta fada a rindreáil de réir an raoin infheicthe; tacaíonn sé le rúilí agus le hailt gríde ar aon airde. Cuimsíonn an táscaire deich míle taifead.

`VirtualList(view, list, estimate, render, grid = false)` ar ais `{ init, reveal, unmount }`.

- `view` a sheolann `scrollView(inner)` isteach; is é `list` an t-eilimint ina bhfuil na roghanna, agus de ghnáth is é `inner` é.
- `estimate` ná meastachán ar airde gach línte, i bpicsil, gan spásáil an ghríde san áireamh. I gcás gríde ilcholúin, seol `grid = true` isteach.
- `render(start, end)` nuashonraíonn sé go comhuaineach na fo-eilimintí díreacha; cuimsíonn an raon an pointe tosaigh ach ní chuimsíonn sé an pointe deiridh. Nuair a chliceáiltear, caithfear `start` a chur leis an innéacs áitiúil.
- `init(count)` athshocraíonn sé an suíomh tar éis don sonraí athrú. Má tá níos lú ná 32 eilimint ann, rindreálfar iad go léir go díreach.
- `reveal(index, block)` suímhíonn sé go dtí an t-eilimint shonraithe; den ghnáth scrollaíonn sé an t-éagán riachtanach amháin, ach féadfar `'center'` a sheoladh isteach chun é a lárnú.
- `unmount()` bhrisfidh sé na héisteoirí agus cuireann sé stíl an áitfhásta ar ais; is é an t-úsáideoir a bhíonn i gceannas ar fho-eilimintí an liosta.
