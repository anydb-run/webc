# VirtualList Liosta Fhìor-riochdachaidh

Cleachd còmhla ri `Scroll` gus liosta fhada a thaisbeanadh a rèir na h-earrainn a tha ri fhaicinn; tha e a’ toirt taic do chuiridhean loidhne agus do shreathan grìd aig an aon àirde. Tha an taisbeanadh a’ gabhail a-steach deich mìle clàr.

`VirtualList(view, list, estimate, render, grid = false)` a’ tilleadh `{ init, reveal, unmount }`.

- `view` a’ gabhail `scrollView(inner)`; `list` ’s e an eileamaid a ghlèidheidh na roghainnean, agus mar as trice ’s e `inner` fhèin a th’ ann.
- `estimate` ’s e àirde ro-innseach gach loidhne, ann am piogsail, gun an spàs eadar-loidhne grìd a ghabhail a-steach. Airson grìd ioma-cholbh, cuir a-steach `grid = true`.
- `render(start, end)` a’ ùrachadh nan eileamaidean-fo-sgìre dìreach gu co-leanailteach; tha an raon a’ gabhail a-steach an t-suidheachaidh-tòiseachaidh ach chan e an t-suidheachaidh-crìochnachaidh. Nuair a bhios briogadh a’ tachairt, feumar `start` a chur ris an t-àireamh shuidheachaidh ionadail.
- `init(count)` a’ ath-shuidheachadh an t-suidheachaidh às dèidh don dàta atharrachadh. Ma tha 32 nì no nas lugha ann, thèid uile a thaisbeanadh sa bhad.
- `reveal(index, block)` a’ gluasad chun an nì shònraichte; mar bhun-roghainn cha tèil ach an astar a dh’fheumar a sgroladh, ach faodar `'center'` a chur a-steach gus a chur sa mheadhan.
- `unmount()` a’ toirt air falbh nan sealladair agus a’ tilleadh stoidhlichean nan àite-glèidhidh; ’s e an neach-cuir a bhios a’ dèiligeadh ri eileamaidean-fo-sgìre an liosta.
