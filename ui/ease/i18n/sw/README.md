# Maendeleo na Kasi Laini ya Mchoro

Hesabu glichi, nafasi, na uwepu kwenye mstari mmoja wa wakati. Ingiza kazi unavyohitaji peke yake; hakuna haja ya kanvas au kifaa cha michoro.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` inakiya thamani kati ya 0 na 1. Ukikita `smooth(x)` kwa thamani ndani ya kipindi hicho, mabadiliko yatapungua kasi pande zote mbili.
- `progress(x, start, end)` inarudisha maendeleo ya mstari yaliyofafanuliwa kati ya 0 na 1. `ramp` ina vigezo hivyo, inarudisha maendeleo yaliyoeleweka. Badilisha thamani ya mwanzo na ya mwisho ili kucheza kinyume. Zikisingana, maendeleo hutoka 0 hadi 1 kwa pacha kwa wakati huo.
- `press(x, start, end, power = 2.2)` inarudisha maendeleo ya kukandamiza yanayoharakishwa kwa nguvu ya kipeo; awamu ya mwanzo huanza taratibu, na awamu ya mwisho huharakisha hadi kukaa kwenye nafasi. `power` ikizidi kuwa kubwa, mgongano kabla ya kugusa na kushikamana unakuwa wa kasi na wa uhakika zaidi.
- `settle(t, damping = 18, freq = 34)` inarudisha pigo la athari la sinusoidal lililozimishwa baada ya muda wa mguso. Wakati `t <= 0` inarudisha 0, inafaa kuongezwa kwa kuzama kidogo au kurudi nyuma wakati wa kukaa kwenye nafasi.
- `mix(a, b, u)` inachanganya kwa uwiano. Uwiano ukizidi 0 hadi 1, inakabili mwelekeo asilia.
- `follow(from, to, rate, dt, eps = 0)` inakaribia lengo kwa kiutofu kulingana na sekunde `dt` zilizopita. Kwa `rate` chanya kubwa, kufuata kunakuwa haraka. Ukileta `eps` chanya, wakati umbali ushaji ukiwa chini ya thamani hiyo, lengo linarudishwa moja kwa moja, rahisi kusasisha.
- `TURN` inawakilisha duara kamili kwa radeiani.

Kazi hazihifadhi hali ya kucheza, hazitengenezi sahati, na hazihitaji kutengwa.
