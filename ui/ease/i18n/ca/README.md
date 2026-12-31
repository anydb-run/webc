# Progrés i suavitat de les animacions

Calcuu les glifs, posicions i opacitats en la mateixa línia de temps. Només cal importar les funcions que necessiteu; no cal cap llenç ni dispositiu gràfic.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` limita un valor entre 0 i 1. Si s'aplica `smooth(x)` a valors d'aquest interval, el canvi es frena a cada extrem.
- `progress(x, start, end)` retorna el progrés lineal acotat entre 0 i 1. `ramp` té els mateixos paràmetres i retorna el progrés suau. Per reproduir enrere, només cal intercanviar els valors inicial i final. Quan són iguals, el progrés passa directament de 0 a 1 en aquell instant.
- `press(x, start, end, power = 2.2)` retorna el progrés de compressió amb acceleració per potència; l'inici és suau i el final, accelerat, per arribar a la posició. Quant més gran sigui `power`, més net serà l'impacte abans d'assegurar el contacte.
- `settle(t, damping = 18, freq = 34)` retorna un impuls sinusoidal amortigit d'impacte després del moment de contacte. Quan `t <= 0`, retorna 0; és idoni per superposar un lleuger assentament o rebot en la fixació.
- `mix(a, b, u)` interpola segons la proporció. Quan la proporció supera l'interval de 0 a 1, s'extrapola en la mateixa direcció.
- `follow(from, to, rate, dt, eps = 0)` s'acosta de manera exponencial a la meta en funció dels segons transcorreguts `dt`. Com més gran sigui el valor positiu de `rate`, més ràpid és el seguiment. En passar un valor positiu d'`eps`, quan la distància restant és inferior a aquest valor, es retorna directament la meta, el que facilita aturar la actualització.
- `TURN` representa els radians d'una volta completa.

Les funcions no conserven cap estat de reproducció, no creen temporitzadors i no cal fer-ne neteja.
