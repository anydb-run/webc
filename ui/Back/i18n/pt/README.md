# Botão de voltar circular com efeito de vidro fosco

Botão de voltar circular com efeito de vidro fosco, com especificações idênticas às dos botões de ferramentas globais, que suporta redirecionamento por link e callbacks de clique personalizados.

## Exemplo de uso

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parâmetros e valores de retorno

- `dom`: nó hospedeiro para montagem
- `href`: endereço do link de redirecionamento, padrão `'/'`; quando uma string vazia é passada, é renderizado como um botão clicável
- `onTap(e)`: callback de clique opcional
- Valor de retorno: `unmount()`, função de limpeza que remove o nó e libera as assinaturas de eventos e de idioma
