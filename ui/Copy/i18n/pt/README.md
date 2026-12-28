# Componente de botão de ícone para copiar com um clique (com dica de balão e redefinição automática)

Ao passar o mouse, exibe "Copiar". Após gravar na área de transferência, exibe "Copiado". Se o navegador recusar a gravação, exibe "Falha na cópia". A mensagem é redefinida automaticamente após dois segundos.

## Pontos-chave de integração

Passe a função de obtenção do texto para `Copy(dom, textGet)`. Por exemplo, para copiar o conteúdo de um campo de entrada, use `Copy(dom, () => input.value)`, que lê o valor atual apenas no clique. Não é necessário remontar quando o texto muda. Ao sair da página, chame a função de desmontagem retornada.

## Exemplo de uso

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Descrição dos parâmetros

- `dom`: nó de destino para montagem
- `textGet()`：função que lê o texto a ser copiado a cada clique, obrigatoriamente retornando uma string
- Valor de retorno: função de limpeza `unmount()`, que destrói eventos, temporizadores e assinaturas de idioma
