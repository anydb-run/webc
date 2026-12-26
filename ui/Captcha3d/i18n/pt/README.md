---
publish: false
---

# Disco Voador de Cristal e Caça de Trilho Curvo

O jogo independente exibe cinco discos voadores. Arraste o caça para mirar e mantenha pressionado para atirar. Cada acerto subtrai uma barra de energia, e o disco voador se esquiva lateralmente.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` é um dado de 5761 bytes gerado pelo lado do desafio, contendo a fase inicial do movimento e o brilho do padrão armazenado de forma entrelaçada. O componente não acessa a resposta correta, a legenda nem a rede.
- `onBreak(commands, input, x, y)` recebe o registro de operações, o tipo de entrada e a posição do acerto. O sistema de coordenadas é 1000 × 1200. O tempo limite aciona `onExpire()`. Apenas um dos dois resultados é disparado.
- `setActive(false)` libera as teclas e interrompe a renderização, mas o tempo continua a passar. Para desinstalar, use `drop()`.
- O WebGPU é responsável pela nebulosa, pelos reflexos dos cristais e pela carcaça do disco voador. Em caso de redução dos efeitos dinâmicos, perda do dispositivo ou ausência de WebGPU, são mantidos o disco voador plano, o padrão e as mesmas operações.
- O texto é fornecido pelo dicionário do componente. O trilho deslizante e as instruções compartilham o ponto médio horizontal; ao mudar de idioma, o texto, o nome de acessibilidade e os números da contagem regressiva são atualizados no local.
