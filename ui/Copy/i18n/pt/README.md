# Componente de botão de ícone para copiar com um clique (com dica de balão e redefinição automática)

Controle compacto de cópia por ícone que, ao passar o mouse ou clicar, mostra o status em um balão flutuante e é redefinido automaticamente após dois segundos.

## Exemplo de uso

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Descrição dos parâmetros

- `dom`: nó de destino para montagem
- `textGet()`：função que lê o texto a ser copiado a cada clique, obrigatoriamente retornando uma string
- Valor de retorno: função de limpeza `unmount()`, que destrói eventos, temporizadores e assinaturas de idioma
