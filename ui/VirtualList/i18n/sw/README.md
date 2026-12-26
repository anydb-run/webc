# VirtualList Orodha ya Kibinafsi

Inafungamana na `Scroll` ili kuonyesha orodha ndefu kulingana na eneo linaloonekana, ikiruhusu kupinda mistari na safu za gridi zenye urefu sawa. Onyesho lina rekodi elfu kumi.

`VirtualList(view, list, estimate, render, grid = false)` inarudisha `{ init, reveal, unmount }`.

- `view` inapokea `scrollView(inner)`, na `list` ni elementi inayohifadhi chaguo, kwa kawaida ni `inner` yenyewe.
- `estimate` ni urefu wa makadirio wa kila safu, katika pikseli, bila kujumuisha nafasi kati ya gridi. Kwa gridi zenye safa nyingi, pitisha `grid = true`.
- `render(start, end)` husasisha watoto wa moja kwa moja kwa wakati mmoja; kiwango kinajumuisha kiuanzi na kisijumuishi mwisho. Wakati wa kubofya, ongeza `start` kwenye namba ya ndani.
- `init(count)` hurejesha nafasi baada ya data kubadilika. Ikiwa kuna vipengele 32 au chini, vyote huonyeshwa moja kwa moja.
- `reveal(index, block)` huleta kwenye kipengele kilichotajwa; kwa chaguo-msingi hupindua umbali unaohitajika tu, lakini unaweza pia kupitisha `'center'` ili kikiweka katikati.
- `unmount()` hutoa usikilizaji na kurejesha mtindo wa nafasi-hifadhi; watoto wa orodha hutendewa na mtanda.
