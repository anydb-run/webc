# Treocht Ghluaiseachta agus Éaseáil

Ríomhtar glófaigh, suíomh agus trédhearcacht ar an amlíne chéanna. Iompórtáil na feidhmeanna de réir a gcaighde, gan gá le cainbhás nó uirligh grafacha.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- Teipíonn `clamp(x)` luach idir 0 agus 1. Má ghlaochtar `smooth(x)` ar luach sa raon sin, mallóidh an t-athrú ag an dá chroch.
- Tugann `progress(x, start, end)` treocht líneach idir 0 agus 1. Gabhann `ramp` na paraiméidí chéanna agus tugann sé treocht éascaithe. Malraigh na luachonscaite chun an gluaisce a athrá. Nuair a bhíonn siad cothrom, athraíonn an t-treocht ó 0 go 1 ag an nóiméad sin.
- `press(x, start, end, power = 2.2)` Filleann sé prógras leathnaithe éabhlóideach de réir chumhachta; toscaíonn sé go mall sa chéad ghabhail agus luasóidh sé chun suíomh a bhaint amach sa chuid dheireanach. De réir mar a mhéadaíonn `power`, is fearr an buille ghearr sular leagtar go dlúth.
- `settle(t, damping = 18, freq = 34)` Filleann sé pléasc shionásúide damaithe tar éis an mheainín teagmhála. Nuair atá `t <= 0`, filleann sé 0; oiriúnach le díomáil bheag a leathnú nó bualadh ar fheabhsú a shuí le chéile ag an suíomh.
- Idirlúchann `mix(a, b, u)` de réir comhréimhreacha. Nuair a sháraíonn an comhréimheach an raon 0 go 1, leanfaidh sé i dtreo bunaidh.
- Éiríonn `follow(from, to, rate, dt, eps = 0)` níos gaire go h-easponantúil don sprioc de réir na soicind `dt` atá caithte. Má tá an `rate` dearfach mór, is tapaile a leanfaidh. Nuair a chuirtear `eps` dearfach isteach, má bhíonn an fad atá fágtha níos lú ná an luach sin, tugtar an sprioc go díreach, chun an nuashonrú a stopadh go héasca.
- Léiríonn `TURN` ráidiaí an chigire iomláin.

Ní choinníonn na feidhmeacha stáda taise, ní chruthaíonn siad uanóirí, agus níl gá le dífhreagairt.
