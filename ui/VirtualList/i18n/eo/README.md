# VirtualList Virtuala listo

Kun `Scroll`, ĝi rendigas longajn listojn laŭ la videbla areo, subtenante linioŝanĝojn kaj egale altajn kradajn liniojn. La demonstraĵo enhavas dek mil registrojn.

`VirtualList(view, list, estimate, render, grid = false)` returnas `{ init, reveal, unmount }`.

- `view` ricevas `scrollView(inner)`; `list` estas la elemento enhavanta la opciojn, kutime simple `inner`.
- `estimate` estas la taksita alteco de ĉiu linio en pikseloj, ne inkluzive de kradaj spacoj. Por plurkoluma krado, transdonu `grid = true`.
- `render(start, end)` sinkrone ĝisdatigas la rektajn subelementojn; la intervalo inkluzivas la komencon sed ne la finon. Por klako, aldonu `start` al la loka sekvonumero.
- `init(count)` restarigas la pozicion post datumŝanĝo. Se estas plej multe 32 elementoj, ĉiuj estas rekte rendiritaj.
- `reveal(index, block)` poziciigas al la indikita elemento; defaŭlte ĝi ruligas nur la necesan distancon, sed oni povas ankaŭ transdoni `'center'` por centrigi.
- `unmount()` nuligas la aŭskultadon kaj restarigas la rezervan stilon; la subelementojn de la listo administras la vokanto.
