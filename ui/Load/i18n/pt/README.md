# Animação de carregamento puramente em CSS

Basta importar o `Load` individualmente para exibir a animação de carregamento circular. Se a página já importar o `Lg`, ele usará a mesma paleta de cores e o fundo de vidro; também é possível definir a cor do anel com `--c-load`. O componente se adapta automaticamente às configurações do sistema que reduzem efeitos dinâmicos e é exportado sem dependência de JS em tempo de execução.

## Pontos principais de integração

Coloque o nó `Load` na área que aguarda. Ao iniciar a requisição, defina `aria-busy` no contêiner; ao concluir, remova o indicador e restaure esse estado. Dentro de botões, use o `Load Sm` e defina também o atributo nativo `disabled`, deixando que o chamador controle quando desativá-lo.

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
- O `.LoadBox` exibe a animação de carregamento centralizada dentro da área de conteúdo, com altura mínima padrão de `120px`.
- O `.LoadBox.LoadFloat` exibe a animação de carregamento no centro da viewport, ideal para o estágio em que o código do modal ainda não foi baixado e ainda não há um contêiner para ele na página. Ele não bloqueia cliques.
