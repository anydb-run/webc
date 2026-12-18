# Barra de mensagem leve empilhada（suporte a estados normal e de erro）

Exibe barras de mensagens flutuantes empilhadas no canto superior direito da tela, que podem ser fechadas manualmente ou desaparecer automaticamente.

## Exemplo de uso

```js
toast('Alterações salvas', 3)
toastRender((body, close) => {
  body.textContent = 'Conteúdo personalizado'
  close()
})
toastErr('Falha na requisição de rede')
```

## Parâmetros e exportações

- `toast(msg, timeout_s = 5, dom = null)`: exibe uma barra de notificação de texto simples e retorna a função `close()` para fechá-la; quando `timeout_s = 0`, ela não se fecha automaticamente
- `toastRender(render, timeout_s = 5, dom = null)`: `render(body, close)` personaliza o conteúdo e retorna a função de limpeza
- `toastErr(msg, timeout_s = 5, dom = null)`: compartilha a implementação subjacente e exibe uma barra de notificação de texto com estilo de erro em vermelho
- A exportação padrão é a mesma de `toast`
