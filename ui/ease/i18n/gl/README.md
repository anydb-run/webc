# Progreso de animación e easing

Calcula o glifo, a posición e a opacidade nun mesmo eixe temporal. Basta con importar as funcións que se precisen; non se require ningún canvas nin dispositivo gráfico.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` limita un valor entre 0 e 1. Chamando a `smooth(x)` con valores dese intervalo, a variación raléntase nos extremos.
- `progress(x, start, end)` devolve un progreso lineal limitado entre 0 e 1. `ramp` ten os mesmos parámetros e devolve un progreso suave. Invertendo os valores inicial e final obtense a reprodución inversa. Cando son iguais, o progreso pasa directamente de 0 a 1 nese instante.
- `press(x, start, end, power = 2.2)` devolve o progreso de compresión cunha aceleración potenciar, cun arranque suave no tramo inicial e unha aceleración cara ao posicionamento no tramo final. Canto maior sexa `power`, máis nítido será o momento previo ao contacto por impacto.
- `settle(t, damping = 18, freq = 34)` devolve un pulso de impacto sinusoidal amortecido despois do instante de contacto. Devolve 0 cando `t <= 0`; é adecuado para superpoñer un lixeiro asentamento ou un rebote na posición.
- `mix(a, b, u)` interpola proporcionalmente. Cando a proporción sae de 0 a 1, extrapólase na dirección orixinal.
- `follow(from, to, rate, dt, eps = 0)` achégase exponencialmente ao obxectivo en función dos segundos transcorridos `dt`. Canto maior sexa un `rate` positivo, máis rápido segue. Se se especifica un `eps` positivo, cando a distancia restante sexa inferior a ese valor devólvese directamente o obxectivo, o que permite dete-lo refresco.
- `TURN` representa os radianos dunha volta completa.

As funcións non conservan estado de reprodución, non crean temporizadores e non requiren desinstalación.
