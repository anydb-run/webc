# Estilos para emblemas de contagem e pílulas de status

Emblema em pílula minimalista com estilo puro (`.Badge`), com numeração tabular de largura fixa por padrão, e variantes semânticas integradas para normal, principal, sucesso e alerta.

## Exemplos de uso

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descrição das classes de estilo

- `.Badge`: Pílula de contagem básica, cinza e com cantos arredondados, com numeração tabular de largura fixa ativada via `tabular-nums`
- `.Badge.Main`: Rótulo de status leve e translúcido em azul principal
- `.Badge.Ok`: Rótulo positivo leve e translúcido em verde
- `.Badge.Err`: Rótulo de alerta leve e translúcido em vermelho
