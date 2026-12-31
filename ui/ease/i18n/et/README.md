# Animatsiooni progress ja aeglustamine

Arvuta glüüfe, asukohta ja läbipaistvust ühel ja samal ajateljel. Importeeri funktsioone vajadusel – kanvas ega graafikaseadet pole vaja.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` piirab väärtuse vahemikku 0–1. `smooth(x)` rakendatuna selle vahemiku väärtustele aeglustab muutust mõlemas otstes.
- `progress(x, start, end)` tagastab lineaarse progressi vahemikus 0–1. `ramp` võtab samad parameetrid ja tagastab sileda progressi. Alus- ja lõppväärtuste vahetamine pöörab esitluse tagasi. Kui nad on võrdsed, hüppab progress sel hetkel 0-st otse 1-ks.
- `press(x, start, end, power = 2.2)` tagastab astendusega kiireneva kokkusurumise edenemise, alguses pehme käivitumine, lõpus kiirenev asetamine. Mida suurem on `power`, seda otsesem on lähenemine enne kokkupuudet.
- `settle(t, damping = 18, freq = 34)` tagastab kokkupuutemomendi järgse dampeeritud siinuskujulise põrkepulsi. Kui `t <= 0`, tagastatakse 0. Sobib kihtida kerge asetamise alandumise või tagasilaske.
- `mix(a, b, u)` interpolerib vastavalt suhtele. Kui suhe on vahemikust 0–1 väljas, ulatub väärtus algse suunaga edasi.
- `follow(from, to, rate, dt, eps = 0)` läheneb sihtmärgile eksponentsiaalselt, sõltuvalt möödunud sekunditest `dt`. Mida suurem on positiivne `rate`, seda kiiremini toimub järgimine. Positiivse `eps` lisamisel tagastatakse otse sihtmärk, kui jäänud vahemaa on väiksem kui see väärtus – hõlbustab uuendamise peatamist.
- `TURN` tähistab täiskeringe radiaane.

Funktsioonid ei salvesta esitlus olekut, ei loe taimereid ega vaja puhastust.
