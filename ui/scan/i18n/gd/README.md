# scan sganaich caractaran agus iad a chur an cèill

Uirlis JS fìor-ghlan a tha air a roinn eadar an dàiliche Markdown agus an dàiliche foirmlean matamataigeach. Thoir a-steach a rèir feuma; cha tèid an dàiliche, na stoidhlichean no na cruthan-clò a luchdadh.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Thèid fo-thomhaisean obrachadh a rèir bhuidhnean UTF-16 sreang JavaScript, agus faodar an cur gu dìreach gu `slice`.

- Tha `scanWhile(src, i, match)` a’ tòiseachadh bho `i` agus a’ tilleadh a’ chiad shuidheachaidh far nach eil `match(còd-charactair)` air a choileanadh; ma ruigeas e deireadh na sreanga, tilleidh e fad na sreanga.
- Tha `skipWs(src, i)` a’ leigeil seachad spàsan agus tabaichean. Tha `runEnd(src, i, cc)` a’ tòiseachadh bho charactar a chaidh a choileanadh mar-thà agus a’ tilleadh suidheachadh deireadh nan caractaran co-ionann a tha ri taobh a chèile.
- Tha `pairEnd(src, start, left, right, skip, stop)` a’ tòiseachadh aon shuidheachadh às dèidh na h-àirneis chlì agus a’ tilleadh suidheachadh na h-àirneis dheise co-fhreagarrach. Tha e a’ toirt taic do shreathachadh agus caractaran air an cur an cèill le slàn-chas; ma tha àirneas dheise a dhìth, tilleidh e `-1`. Leigidh an roghainn `skip(src, i, cc)` leis an t-ìre mu dheireadh a thèid a leigeil seachad a thilleadh; leigidh `stop(cc)` le crìoch tràth aig an ìre as àirde, ach ma thèid a ghairm taobh a-staigh sreathachaidh, tilleidh e `-1`.
- Tha `escHtml(text)` a’ cur caractaran sònraichte ann an teacsa HTML an cèill.
