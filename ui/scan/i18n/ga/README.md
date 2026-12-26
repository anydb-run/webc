# scan: scan carachtar agus sceitheadh

Uirlisí JS íon a roinntear idir an t-analaitheoir Markdown agus an t-analaitheoir foirmle matamaitice. Iompórtáil de réir mar is gá; ní luchtófar anailítí, stíleanna ná clónna.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Ríomhtar na híosscríbhinní de réir aonaid chód UTF-16 shreang JavaScript, agus féadfar iad a sheoladh go díreach chuig `slice`.

- `scanWhile(src, i, match)` tosóidh ag `i` agus tabharfaidh sé an chéad suíomh nach gcomhlíonann `match(cód carachtair)`; nuair a shroichtear deireadh na sreinge, tabharfar fad na sreinge ar ais.
- `skipWs(src, i)` léimeann thar spásanna agus comharthaí tablaí. `runEnd(src, i, cc)` tosóidh ag an gcarachtar a mhothaítear cheana agus tabharfaidh sé suíomh deireadh na gcarachtar comhionanna as a chéile.
- `pairEnd(src, start, left, right, skip, stop)` tosóidh ag an suíomh atá an cheann tar éis na cluaisce ar chlé agus tabharfaidh sé suíomh na cluaisce ar dheis chomhfhreagrach. Tacaíonn sé le neadú agus le sceitheadh le heascain; má mhaileann an cluaisce ar dheis, tabharfar `-1`. I gcás an roghanna `skip(src, i, cc)`, tabharfar an t-íosscríbhinn dheireanach le léim thar; ceadaíonn `stop(cc)` deireadh luaithe ag an leibhéal is airde, ach má tharlaíonn sé i neadú, tabharfar `-1`.
- `escHtml(text)` athraíonn carachtair speisialta i dteacs HTML go haighnéisí.
