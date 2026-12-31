# Estilos para emblemas de contagem e pílulas de status

Badge de pílula microscópica em vidro semitransparente, apenas com estilo (`.Badge`), que combina fundo com tom suave, contorno fino e leve brilho no topo. Por padrão, utiliza tipografia de números tabulares em `11px`, com cinco variantes semânticas integradas: padrão, cor primária, sucesso, alerta e erro.

## Pontos-chave de integração

Após importar o estilo, basta adicionar o `Badge` ao nó de contagem. Para atualizar a quantidade, modifique diretamente o texto; para alternar o estado, troque as classes como `Ok`, `Err`, etc., sem necessidade de inicialização ou assinatura. Ao usar cores para indicar o estado, mantenha também a descrição textual.

## Exemplos de uso

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descrição das classes de estilo

- `.Badge`: pílula de contagem em vidro base (altura `20px`, tamanho de fonte `11px`), com `tabular-nums` habilitado
- `.Badge.Main`: rótulo com fundo e contorno em tom suave da cor primária
- `.Badge.Ok`: rótulo com fundo e contorno em tom suave de verde
- `.Badge.Warn`: rótulo com fundo e contorno em tom suave de âmbar
- `.Badge.Err`: rótulo com fundo e contorno em tom suave de vermelho
