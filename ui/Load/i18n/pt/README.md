# Animação de carregamento puramente em CSS

Componente leve de animação de carregamento circular, feito apenas com estilos, implementado com base nos tokens de design `Lg`. Por padrão, usa uma paleta de tons de cinza neutra e discreta (substituível via `--c-load`), adapta-se automaticamente a configurações de animação com movimento reduzido e não exporta nenhum runtime de JS.

## Exemplos de uso

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Descrição das classes de estilo

- `.Load`: indicador de carregamento circular padrão de `24x24px`
- `.Load.Sm`: indicador compacto de `16x16px` para uso inline ou em botões
- `.Load.Big`: indicador de carregamento em destaque de `36x36px`
- `.LoadBox`: contêiner de espaço reservado centralizado (altura mínima padrão de `120px`), geralmente usado para reservar espaço antes da montagem de conteúdo assíncrono
