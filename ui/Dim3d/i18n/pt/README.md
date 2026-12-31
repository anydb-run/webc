# Camada de anotação de dimensões em desenho técnico

Camada vetorial de anotações numéricas em tempo real, integrada ao plano de desenho WebGPU. Mantém nitidez em telas de alta densidade, sem sobrecarga adicional de memória de texturas ou shaders; descarta os nós automaticamente após a recolha das réguas.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` é o contêiner que hospeda a camada; `spec_li` é um array de tuplas de anotação `[x, y, value_units, align, prefix]`, em que `align` assume `0` (alinhamento à esquerda), `1` (centrado) ou `2` (alinhamento à direita); `prefix` é opcional (ex.: símbolo de diâmetro `Ø `).
- Opções `opt`: `span` (comprimento do lado da viewport, padrão `128`), `font_size` (tamanho da fonte em unidades de usuário SVG, padrão `3.25`), `ink` (array normalizado RGB), `flip_y` (inverter o eixo Y para corresponder ao WebGPU com Y positivo para cima, padrão `true`), `count` (contagem rolante conforme o progresso, padrão `true`), `slide` (deslocamento de entrada, padrão `1.6`), `decimals` (número de casas decimais, padrão `2`).
- `update(prog_li, unit?, alpha?)`: atualiza os valores numéricos e as posições com base no progresso `0..1` de cada item e no fator de escala em tempo real; quando o progresso se aproxima de `1`, faz snap automático ao valor final exato; sem alterações, a gravação no DOM é ignorada; retorna se houve atualização neste frame.
- Condições de fronteira: sufixo de unidade não é exibido; dígitos monoespaçados são usados para evitar oscilação na contagem; quando a opacidade de todas as anotações é ≤ `0.002`, o nó `<svg>` é removido automaticamente; `unmount()` pode ser chamado de forma idempotente.
