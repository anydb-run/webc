# Progresso de animação e easing

Calcule glifos, posição e opacidade no mesmo eixo temporal. Basta importar as funções sob demanda, sem necessidade de canvas nem dispositivo gráfico.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` restringe um valor ao intervalo de 0 a 1. Chamar `smooth(x)` com valores nesse intervalo faz a transição desacelerar nas duas extremidades.
- `progress(x, start, end)` retorna um progresso linear limitado a 0 e 1. `ramp` aceita os mesmos parâmetros e retorna progresso suavizado. Basta inverter os valores inicial e final para reproduzir em reverso. Quando são iguais, o progresso salta de 0 para 1 nesse instante.
- `press(x, start, end, power = 2.2)` retorna o progresso de compressão com aceleração em potência: a fase inicial tem arranque suave e a fase final acelera até assentar. Quanto maior o `power`, mais seco é o impacto antes do encaixe.
- `settle(t, damping = 18, freq = 34)` retorna um pulso de choque senoidal amortecido após o instante de contato. Para `t <= 0`, retorna 0; é adequado para sobrepor um leve afundamento no assento ou um rebote.
- `mix(a, b, u)` interpola por proporção. Se a proporção ultrapassar 0 a 1, o resultado extrapola na mesma direção.
- `follow(from, to, rate, dt, eps = 0)` se aproxima do alvo exponencialmente em função dos segundos transcorridos `dt`. Quanto maior o `rate` positivo, mais rápida a convergência. Com `eps` positivo, quando a distância restante for menor que esse valor, o alvo é retornado diretamente, facilitando interromper a atualização.
- `TURN` representa os radianos de uma rotação completa.

As funções não mantêm estado de reprodução, não criam temporizadores e não exigem limpeza.
