# Leas a' Ghlusaid is Cuibheasachd

Tha e a' cunntas glùfai, suidheachadh is tras-phearsachd air an aon linn-tìme. Import na function air feum, chan eil cainbheal no uidheam grafaig aig feum.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- Crìochnaich `clamp(x)` luach eadar 0 is 1. Nuair a ghairmeas tu `smooth(x)` air luach sa raon sin, slaodaichidh e an t-atharrachadh aig gach ceàrn.
- Thilleas `progress(x, start, end)` leas loidhneach eadar 0 is 1. Aig a bheil na h-argamaidean aig `ramp` a' faighinn an aon luach, thilleas leas rèidh. Ionadaich an t-òrdaigh toisich is crìochnaich gus cluich air ais. Ma tha iad co-ionann, atharraichidh an leas bho 0 gu 1 aig a' mhionaid sin.
- `press(x, start, end, power = 2.2)` a' tilleadh prògrais phròis-lùbadh le luasachadh cumhachd; a' tòiseachadh gu mall, a' luathachadh gu suidheadh aig an deireadh. 'S nas motha an `power`, 's nas geur an t-urr mus tèid còmhdach.
- `settle(t, damping = 18, freq = 34)` a' tilleadh pùls bhuing shìn-eòsach le dùmhapadh an dèidh an còmhdaich. Nuair a tha `t <= 0`, a' tilleadh 0 — freagarrach airson a chur ri suidheadh no frèamhaidh bheag.
- Interpolaich `mix(a, b, u)` a-rèir a' phroportain. Ma dh'fhalbh an t-eadar-dhealaich bhon raon 0 gu 1, leudaichidh e sa cheum tùsail.
- Gluis `follow(from, to, rate, dt, eps = 0)` gu spùrs ann an dòigh easponantail a-rèir nan dìogan `dt` a chaidh seachad. Ma tha `rate` dearbhach nas motha, bheir e leantainn nas luaithe. Aig `eps` dearbhach, ma tha an t-astar a dh'fhalbh nas lugha na an luach sin, thilleas an spùrs gu dìreach – gus ùrachadh a stadhadh.
- Seo `TURN` a' ciallachd raidian troimhaidh slàn.

Chan sàbhail na function staid chluiche, chan dèan iad cunntaire, chan eil feum air dhì-cheangal.
