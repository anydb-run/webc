# Progreso y suavizado de la animación

Calcula la forma de los glifos, la posición y la opacidad en la misma línea de tiempo. Importa solo las funciones que necesites; no se requiere lienzo ni dispositivo gráfico.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` limita el valor entre 0 y 1. Al llamar a `smooth(x)` con un valor dentro de este rango, el cambio se ralentiza en ambos extremos.
- `progress(x, start, end)` devuelve un progreso lineal limitado entre 0 y 1. El parámetro `ramp` funciona de la misma manera, pero devuelve un progreso suavizado. Intercambia los valores de inicio y fin para reproducirlo en sentido inverso. Cuando ambos son iguales, el progreso pasa directamente de 0 a 1 en ese instante.
- `press(x, start, end, power = 2.2)` devuelve el progreso de prensado con aceleración potencida: arranque suave en la fase inicial y aceleración en la fase final hasta el asentamiento. Cuanto mayor sea `power`, más nítido será el impacto previo al asentamiento.
- `settle(t, damping = 18, freq = 34)` devuelve un pulso de impacto sinusoidal amortiguado tras el instante de contacto. Si `t <= 0`, devuelve 0; es idóneo para superponer un hundimiento sutil al asentarse o un rebote.
- `mix(a, b, u)` realiza una interpolación proporcional. Si la proporción excede el rango de 0 a 1, se extiende en la misma dirección.
- `follow(from, to, rate, dt, eps = 0)` se aproxima exponencialmente al objetivo según los segundos transcurridos `dt`. Cuanto mayor sea el valor positivo de `rate`, más rápido será el seguimiento. Si se pasa un valor positivo `eps`, cuando la distancia restante sea menor que este, se devuelve directamente el objetivo, lo que permite detener las actualizaciones.
- `TURN` representa una vuelta completa en radianes.

Las funciones no guardan el estado de reproducción ni crean temporizadores, por lo que no es necesario desinstalarlas.
